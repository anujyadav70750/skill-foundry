import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import worker, {
  RateLimitDO,
  assertPublicDnsResolution,
  fetchPublicUrl,
  isDisallowedExternalHostname,
  isPrivateOrReservedIp,
  recordResourceView,
  resetDailyTableReadyForTests,
  safePublicHttpUrl,
  sendContactMessage,
} from '../src/worker.js';
import {
  REGISTERED_AUTHOR_IDS,
  sanitizeControlChars,
  sanitizeEmbedSrc,
  sanitizeHrefUrl,
  sanitizeMediaSrc,
  validateIconImageBytes,
  validatePublishedResourceMarkdown,
  validateUploadedImageBytes,
} from '../src/lib/security-validation.js';
import { PUBLISHED_RESOURCE_SLUGS } from '../src/lib/published-slugs.js';

if (typeof globalThis.HTMLRewriter === 'undefined') {
  globalThis.HTMLRewriter = class {
    constructor() {
      this.handlers = [];
    }
    on(selector, handler) {
      this.handlers.push({ selector, handler });
      return this;
    }
    transform(response) {
      const injected = [];
      for (const { selector, handler } of this.handlers) {
        if (typeof handler?.element === 'function' && (selector === 'head' || selector === 'body')) {
          handler.element({
            append(html) {
              injected.push(html);
            },
          });
        }
      }
      const stream = new ReadableStream({
        async start(controller) {
          const body = await response.text();
          const out = injected.length ? `${body}\n${injected.join('\n')}` : body;
          controller.enqueue(new TextEncoder().encode(out));
          controller.close();
        },
      });
      return new Response(stream, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }
  };
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function createMockDurableObjects() {
  const instances = new Map();
  return {
    idFromName(name) {
      return String(name);
    },
    get(id) {
      let state = instances.get(id);
      if (!state) {
        const store = new Map();
        const storage = {
          async get(key) {
            return store.get(key);
          },
          async put(key, val) {
            store.set(key, val);
          },
          async delete(key) {
            return store.delete(key);
          },
          async list({ prefix = '', limit = 1000 } = {}) {
            const out = new Map();
            for (const [k, v] of store.entries()) {
              if (k.startsWith(prefix)) {
                out.set(k, v);
                if (out.size >= limit) break;
              }
            }
            return out;
          },
          async transaction(fn) {
            return fn(storage);
          },
        };
        state = new RateLimitDO({ storage }, {});
        instances.set(id, state);
      }
      return {
        fetch: (input, init) => state.fetch(new Request(input, init)),
      };
    },
  };
}

function createMockDb() {
  const totals = new Map();
  const daily = new Map();
  return {
    prepare(sql) {
      return {
        args: [],
        bind(...args) {
          this.args = args;
          return this;
        },
        async all() {
          return { results: [] };
        },
        runSql: sql,
      };
    },
    async batch(stmts) {
      for (const s of stmts) {
        if (s.runSql.includes('INTO resource_views')) {
          const slug = s.args[0];
          totals.set(slug, (totals.get(slug) || 0) + 1);
        } else if (s.runSql.includes('INTO resource_view_daily')) {
          const [slug, viewDate] = s.args;
          const k = `${slug}:${viewDate}`;
          daily.set(k, (daily.get(k) || 0) + 1);
        }
      }
      return [];
    },
    _totals: totals,
    _daily: daily,
  };
}

function makeEnv(overrides = {}) {
  return {
    ADMIN_PASSWORD: 'test-strong-password-987654321',
    ADMIN_SESSION_SECRET: 'test-session-secret-abcdef123456',
    RATE_LIMITER: createMockDurableObjects(),
    DB: createMockDb(),
    ASSETS: {
      async fetch(req) {
        const u = new URL(req.url);
        return new Response(`<html><head><title>Admin</title></head><body>OK ${u.pathname}</body></html>`, {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      },
    },
    ...overrides,
  };
}

function buildMinimalPng() {
  // Signature (8) + IHDR chunk (25: len 13, "IHDR", 10x10 RGBA, crc) + IEND chunk (12)
  const out = new Uint8Array(8 + 25 + 12);
  out.set([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], 0);
  out.set([0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52], 8);
  out.set([0x00, 0x00, 0x00, 0x0A, 0x00, 0x00, 0x00, 0x0A, 0x08, 0x06, 0x00, 0x00, 0x00], 16);
  out.set([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82], 33);
  return out;
}

function buildMinimalJpeg() {
  // SOI + SOF0(10x10) + SOS + EOI
  return new Uint8Array([
    0xFF, 0xD8,
    0xFF, 0xC0, 0x00, 0x0B, 0x08, 0x00, 0x0A, 0x00, 0x0A, 0x01, 0x01, 0x11, 0x00,
    0xFF, 0xDA, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3F, 0x00,
    0xAA, 0xBB,
    0xFF, 0xD9,
  ]);
}

async function runTests() {
  // 1. Admin Auth & Rate-Limit Ordering
  {
    const env = makeEnv();
    const unauthAdmin = await worker.fetch(new Request('https://hub.skillfoundry-web.workers.dev/admin/'), env, {});
    assert.equal(unauthAdmin.status, 401);
    assert.equal(unauthAdmin.headers.get('Cache-Control'), 'no-store, private');
    assert.equal(unauthAdmin.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
    assert.match(unauthAdmin.headers.get('Content-Security-Policy') || '', /script-src 'none'/);
    const loginHtml = await unauthAdmin.text();
    assert.ok(loginHtml.includes('action="/api/admin-login"'));

    // Spoofed headers attempting unauthenticated brute-force against /api/publish-resource must hit 429 after 10 failures
    for (let i = 0; i < 10; i++) {
      const res = await worker.fetch(
        new Request('https://hub.skillfoundry-web.workers.dev/api/publish-resource', {
          method: 'POST',
          headers: {
            'CF-Connecting-IP': '198.51.100.10',
            Origin: 'https://hub.skillfoundry-web.workers.dev',
            Referer: 'https://hub.skillfoundry-web.workers.dev/admin/',
            'Sec-Fetch-Site': 'same-origin',
            'Sec-Fetch-Mode': 'cors',
            Authorization: `Basic ${btoa(`admin:guess-${i}`)}`,
          },
          body: '{}',
        }),
        env,
        {}
      );
      assert.equal(res.status, 401);
    }
    const throttled = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/publish-resource', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.10',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          Referer: 'https://hub.skillfoundry-web.workers.dev/admin/',
        },
        body: '{}',
      }),
      env,
      {}
    );
    assert.equal(throttled.status, 429);

    // GET /api/tool-logo must reject GET (CSRF/SSRF hardening)
    const getLogoRes = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/tool-logo?url=https://example.com', {
        headers: { 'CF-Connecting-IP': '198.51.100.11' },
      }),
      env,
      {}
    );
    assert.equal(getLogoRes.status, 405);
  }

  // 2. Signed Session Cookie, CSRF Enforcement & Logout Revocation
  {
    const env = makeEnv();
    for (let i = 0; i < 10; i++) {
      const badLogin = await worker.fetch(
        new Request('https://hub.skillfoundry-web.workers.dev/api/admin-login', {
          method: 'POST',
          headers: {
            'CF-Connecting-IP': '198.51.100.20',
            'Content-Type': 'application/json',
            Origin: 'https://hub.skillfoundry-web.workers.dev',
          },
          body: JSON.stringify({ password: 'wrong-' + i }),
        }),
        env,
        {}
      );
      assert.equal(badLogin.status, 401);
    }
    const loginLimited = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/admin-login', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.20',
          'Content-Type': 'application/json',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
        },
        body: JSON.stringify({ password: env.ADMIN_PASSWORD }),
      }),
      env,
      {}
    );
    assert.equal(loginLimited.status, 429);

    // Valid login from another IP
    const okLogin = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/admin-login', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.21',
          'Content-Type': 'application/json',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
        },
        body: JSON.stringify({ password: env.ADMIN_PASSWORD }),
      }),
      env,
      {}
    );
    assert.equal(okLogin.status, 200);
    const setCookie = okLogin.headers.get('Set-Cookie') || '';
    assert.ok(setCookie.startsWith('__Host-sf_admin='));
    assert.ok(setCookie.includes('HttpOnly'));
    assert.ok(setCookie.includes('Secure'));
    assert.ok(setCookie.includes('SameSite=Strict'));
    const cookiePair = setCookie.split(';')[0];
    const { csrfToken } = await okLogin.json();
    assert.ok(typeof csrfToken === 'string' && csrfToken.length >= 48);

    // Authenticated /admin/ has no-store, noindex, and injected CSRF meta
    const adminPage = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/admin/', {
        headers: { Cookie: cookiePair, 'CF-Connecting-IP': '198.51.100.21' },
      }),
      env,
      {}
    );
    assert.equal(adminPage.status, 200);
    assert.equal(adminPage.headers.get('Cache-Control'), 'no-store, private');
    assert.equal(adminPage.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    // Missing CSRF header fails 403 even with valid session cookie
    const missingCsrf = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/publish-resource', {
        method: 'POST',
        headers: {
          Cookie: cookiePair,
          'CF-Connecting-IP': '198.51.100.21',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          Referer: 'https://hub.skillfoundry-web.workers.dev/admin/',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-Mode': 'cors',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug: 'test-res', content: '' }),
      }),
      env,
      {}
    );
    assert.equal(missingCsrf.status, 403);

    // Logout revokes session server-side
    const logoutRes = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/api/admin-logout', {
        method: 'POST',
        headers: {
          Cookie: cookiePair,
          'X-CSRF-Token': csrfToken,
          'CF-Connecting-IP': '198.51.100.21',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          Referer: 'https://hub.skillfoundry-web.workers.dev/admin/',
        },
      }),
      env,
      {}
    );
    assert.equal(logoutRes.status, 200);

    const postLogoutAdmin = await worker.fetch(
      new Request('https://hub.skillfoundry-web.workers.dev/admin/', {
        headers: { Cookie: cookiePair, 'CF-Connecting-IP': '198.51.100.21' },
      }),
      env,
      {}
    );
    assert.equal(postLogoutAdmin.status, 401);
  }

  // 3. Image Upload Structural Validation
  {
    const png = buildMinimalPng();
    assert.equal(validateUploadedImageBytes(png, 'image/png').ok, true);
    const jpeg = buildMinimalJpeg();
    assert.equal(validateUploadedImageBytes(jpeg, 'image/jpeg').ok, true);

    // Polyglot trailing payload after IEND must fail
    const polyglotPng = new Uint8Array(png.length + 120);
    polyglotPng.set(png, 0);
    polyglotPng.set(new TextEncoder().encode('<script>alert(1)</script>'.repeat(4)), png.length);
    assert.equal(validateUploadedImageBytes(polyglotPng, 'image/png').ok, false);

    // Fake JPEG magic bytes followed by HTML must fail
    const fakeJpg = new TextEncoder().encode('\xFF\xD8\xFF<html><script>alert(1)</script></html>');
    assert.equal(validateUploadedImageBytes(fakeJpg, 'image/jpeg').ok, false);

    // Icon validation rejects SVG/HTML pretending to be an icon
    assert.equal(validateIconImageBytes(new TextEncoder().encode('<svg onload=alert(1)>')), false);
    assert.equal(validateIconImageBytes(png), true);
  }

  // 4. URL Sanitization & Frontmatter Mass Assignment / XSS Validation
  {
    assert.equal(sanitizeHrefUrl('javascript:alert(1)'), '#');
    assert.equal(sanitizeHrefUrl('data:text/html,<script>alert(1)</script>'), '#');
    assert.equal(sanitizeHrefUrl('//evil.example/steal'), '#');
    assert.equal(sanitizeHrefUrl('https://chatgpt.com/'), 'https://chatgpt.com/');
    assert.equal(sanitizeMediaSrc('javascript:alert(1)'), '');
    assert.equal(sanitizeMediaSrc('/images/hero.jpg'), '/images/hero.jpg');
    assert.equal(sanitizeEmbedSrc('https://evil.com/embed/1'), '');
    assert.equal(sanitizeEmbedSrc('https://www.youtube.com/embed/abc123'), 'https://www.youtube.com/embed/abc123');

    const badMassAssignment = `---
title: "Valid Title"
slug: "valid-slug"
authorId: "skill-foundry"
description: "Desc"
category: "AI Video"
date: "2026-12-16"
injectedAdminField: true
---
Body`;
    assert.ok(validatePublishedResourceMarkdown(badMassAssignment, 'valid-slug')?.includes('Unsupported resource field'));

    const badUrlResource = `---
title: "Valid Title"
slug: "valid-slug"
authorId: "skill-foundry"
description: "Desc"
category: "AI Video"
date: "2026-12-16"
toolUrl: "javascript:alert(1)"
---
Body`;
    assert.ok(validatePublishedResourceMarkdown(badUrlResource, 'valid-slug'));

    const validResource = `---
title: "Valid Title"
slug: "valid-slug"
authorId: "skill-foundry"
description: "Desc"
category: "AI Video"
toolUrl: "https://labs.google/fx/tools/flow"
heroImage: "/images/valid.png"
date: "2026-12-16"
featured: false
---
Clean walkthrough copy.`;
    assert.equal(validatePublishedResourceMarkdown(validResource, 'valid-slug'), null);
  }

  // 5. Resource View Per-Slug Throttling & Contact Header Sanitization
  {
    assert.equal(sanitizeControlChars('Hello\r\nBcc: evil@example.com'), 'Hello Bcc: evil@example.com');
    const env = makeEnv();
    resetDailyTableReadyForTests();
    const firstSlug = Array.from(PUBLISHED_RESOURCE_SLUGS)[0];
    assert.ok(firstSlug, 'Expected at least one published resource slug');

    for (let i = 0; i < 12; i++) {
      const res = await recordResourceView(
        new Request('https://hub.skillfoundry-web.workers.dev/api/resource-view', {
          method: 'POST',
          headers: {
            'CF-Connecting-IP': '198.51.100.30',
            Origin: 'https://hub.skillfoundry-web.workers.dev',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ slug: firstSlug }),
        }),
        env
      );
      assert.equal(res.status, 200);
    }
    const slugThrottled = await recordResourceView(
      new Request('https://hub.skillfoundry-web.workers.dev/api/resource-view', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.30',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug: firstSlug }),
      }),
      env
    );
    assert.equal(slugThrottled.status, 429);
  }

  // 6. Static Headers, Gitignore & Author Registry Parity Check
  {
    const headersRaw = fs.readFileSync(path.join(root, 'public', '_headers'), 'utf8');
    assert.match(headersRaw, /^\/admin$/m);
    assert.match(headersRaw, /^\/admin\/\*$/m);
    assert.match(headersRaw, /includeSubDomains/);

    const gitignoreRaw = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
    assert.match(gitignoreRaw, /^\.env$/m);
    assert.match(gitignoreRaw, /^\.env\.\*$/m);
    assert.match(gitignoreRaw, /^!\.env\.example$/m);
    assert.ok(fs.existsSync(path.join(root, '.env.example')));

    const authorsRaw = fs.readFileSync(path.join(root, 'src', 'data', 'authors.ts'), 'utf8');
    const authorKeys = [...authorsRaw.matchAll(/^\s{2}'([a-z0-9-]+)':\s*\{/gm)].map((m) => m[1]);
    assert.deepEqual([...REGISTERED_AUTHOR_IDS].sort(), authorKeys.sort());

    const unknownAuthorMd = `---
title: "Valid Title"
slug: "valid-slug"
authorId: "unregistered-author"
description: "Desc"
category: "AI Video"
date: "2026-12-16"
---
Body`;
    assert.ok(validatePublishedResourceMarkdown(unknownAuthorMd, 'valid-slug')?.includes('Unknown authorId'));
  }

  // 7. SSRF Private IP / DNS Resolution Hardening
  {
    assert.equal(isPrivateOrReservedIp('127.0.0.1'), true);
    assert.equal(isPrivateOrReservedIp('10.20.30.40'), true);
    assert.equal(isPrivateOrReservedIp('172.16.0.1'), true);
    assert.equal(isPrivateOrReservedIp('192.168.1.10'), true);
    assert.equal(isPrivateOrReservedIp('169.254.169.254'), true);
    assert.equal(isPrivateOrReservedIp('100.64.0.1'), true);
    assert.equal(isPrivateOrReservedIp('::1'), true);
    assert.equal(isPrivateOrReservedIp('fc00::1'), true);
    assert.equal(isPrivateOrReservedIp('fe80::1'), true);
    assert.equal(isPrivateOrReservedIp('::ffff:127.0.0.1'), true);
    assert.equal(isPrivateOrReservedIp('::ffff:169.254.169.254'), true);
    assert.equal(isPrivateOrReservedIp('8.8.8.8'), false);
    assert.equal(isPrivateOrReservedIp('2606:4700:4700::1111'), false);

    assert.equal(isDisallowedExternalHostname('foo.nip.io'), true);
    assert.equal(isDisallowedExternalHostname('127.0.0.1.sslip.io'), true);
    assert.equal(isDisallowedExternalHostname('localtest.me'), true);
    assert.equal(isDisallowedExternalHostname('metadata.google.internal'), true);
    assert.equal(safePublicHttpUrl('https://10.0.0.1.nip.io/favicon.ico'), null);
    assert.ok(safePublicHttpUrl('https://labs.google/fx/tools/flow'));

    await assert.rejects(
      () => assertPublicDnsResolution('rebind.example.com', async () => ['127.0.0.1']),
      /disallowed private or reserved IP/i
    );
    await assert.rejects(
      () => assertPublicDnsResolution('rebind-v6.example.com', async () => ['2606:4700::1', '::ffff:10.0.0.5']),
      /disallowed private or reserved IP/i
    );
    await assert.rejects(
      () =>
        fetchPublicUrl(
          'https://public-edge.example.com/start',
          {},
          3,
          {
            dnsResolver: async (host) => (host === 'public-edge.example.com' ? ['93.184.216.34'] : ['192.168.1.5']),
            fetchImpl: async () =>
              new Response(null, { status: 302, headers: { Location: 'https://internal-hop.example.org/secret' } }),
          }
        ),
      /disallowed private or reserved IP/i
    );
  }

  // 8. Contact API Onboarding Sender & Strict Recipient Lock
  {
    const envMissing = makeEnv({ RESEND_API_KEY: '', CONTACT_EMAIL: '', CONTACT_FROM_EMAIL: '' });
    const res503 = await sendContactMessage(
      new Request('https://hub.skillfoundry-web.workers.dev/api/contact', {
        method: 'POST',
        headers: { Origin: 'https://hub.skillfoundry-web.workers.dev', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Test User', email: 'test@example.com', subject: 'Hello', message: 'Hi there' }),
      }),
      envMissing
    );
    assert.equal(res503.status, 503);

    const envMismatchOwner = makeEnv({
      RESEND_API_KEY: 're_test_dummy',
      CONTACT_EMAIL: 'other@example.com',
      CONTACT_OWNER_EMAIL: 'owner@example.com',
      CONTACT_FROM_EMAIL: '',
    });
    const resLocked = await sendContactMessage(
      new Request('https://hub.skillfoundry-web.workers.dev/api/contact', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.41',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: 'Test User', email: 'user@example.com', subject: 'Hello', message: 'Hi there' }),
      }),
      envMismatchOwner
    );
    assert.equal(resLocked.status, 503);

    let capturedPayload = null;
    const envOnboardingOk = makeEnv({
      RESEND_API_KEY: 're_test_dummy',
      CONTACT_EMAIL: 'owner@example.com',
      CONTACT_OWNER_EMAIL: 'owner@example.com',
      CONTACT_FROM_EMAIL: '',
      __fetchImpl: async (_url, init) => {
        capturedPayload = JSON.parse(String(init?.body || '{}'));
        return new Response(JSON.stringify({ id: 'msg_123' }), { status: 200 });
      },
    });
    const resOk = await sendContactMessage(
      new Request('https://hub.skillfoundry-web.workers.dev/api/contact', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.42',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Test User',
          email: 'user@example.com',
          subject: 'Hello',
          message: 'Hi there',
          to: 'attacker@evil.example',
          cc: 'cc@evil.example',
          bcc: 'bcc@evil.example',
          from: 'spoof@evil.example',
          reply_to: 'spoof-reply@evil.example',
        }),
      }),
      envOnboardingOk
    );
    assert.equal(resOk.status, 200);
    assert.equal(capturedPayload?.from, 'Skill Foundry <onboarding@resend.dev>');
    assert.deepEqual(capturedPayload?.to, ['owner@example.com']);
    assert.equal(capturedPayload?.reply_to, 'user@example.com');
    assert.equal(capturedPayload?.cc, undefined);
    assert.equal(capturedPayload?.bcc, undefined);

    let customFromPayload = null;
    const envCustomFrom = makeEnv({
      RESEND_API_KEY: 're_test_dummy',
      CONTACT_EMAIL: 'team@verified-domain.example',
      CONTACT_OWNER_EMAIL: 'owner@example.com',
      CONTACT_FROM_EMAIL: 'Skill Foundry <hello@verified-domain.example>',
      __fetchImpl: async (_url, init) => {
        customFromPayload = JSON.parse(String(init?.body || '{}'));
        return new Response(JSON.stringify({ id: 'msg_124' }), { status: 200 });
      },
    });
    const resCustom = await sendContactMessage(
      new Request('https://hub.skillfoundry-web.workers.dev/api/contact', {
        method: 'POST',
        headers: {
          'CF-Connecting-IP': '198.51.100.43',
          Origin: 'https://hub.skillfoundry-web.workers.dev',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: 'Test User', email: 'visitor@example.com', subject: 'Hello', message: 'Hi there' }),
      }),
      envCustomFrom
    );
    assert.equal(resCustom.status, 200);
    assert.equal(customFromPayload?.from, 'Skill Foundry <hello@verified-domain.example>');
    assert.deepEqual(customFromPayload?.to, ['team@verified-domain.example']);
    assert.equal(customFromPayload?.reply_to, 'visitor@example.com');
  }

  console.log('[security-check] Passed all regression tests (auth, rate-limiting, CSRF, uploads, URLs, frontmatter, author IDs, SSRF DNS, Resend onboarding, analytics, headers).');
}

runTests().catch((err) => {
  console.error('[security-check] FAIL:', err);
  process.exit(1);
});
