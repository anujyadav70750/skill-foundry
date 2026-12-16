import {
  MAX_TRENDING_LIMIT,
  MAX_TRENDING_SLUGS_LIMIT,
  TRENDING_WINDOW_DAYS,
  clampTrendingLimit,
  formatUtcDate,
  getTrendingDateWindows,
  parseValidSlugsParam,
  rankTrendingEntries,
} from './lib/trending-ranking.js';
import { PUBLISHED_RESOURCE_SLUGS } from './lib/published-slugs.js';
import {
  sanitizeControlChars,
  validateIconImageBytes,
  validatePublishedResourceMarkdown,
  validateUploadedImageBytes,
} from './lib/security-validation.js';

const REPO_OWNER = 'anujyadav70750';
const REPO_NAME = 'skill-foundry';
const DEFAULT_BRANCH = 'main';
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_RESOURCE_BYTES = 200 * 1024;
const MAX_CONTACT_NAME = 100;
const MAX_CONTACT_EMAIL = 254;
const MAX_CONTACT_SUBJECT = 160;
const MAX_CONTACT_MESSAGE = 5000;
const RESEND_ONBOARDING_FROM = 'Skill Foundry <onboarding@resend.dev>';
const ADMIN_SESSION_TTL_SECONDS = 4 * 3600;
const ADMIN_LOGIN_STYLE = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#07111f;color:#e6eef8;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.card{width:min(420px,100%);padding:28px;border:1px solid rgba(147,164,189,.22);border-radius:18px;background:#0c192c;box-shadow:0 24px 60px rgba(0,0,0,.45)}.eyebrow{margin:0 0 8px;color:#3dd6d0;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}h1{margin:0 0 10px;font-size:24px;line-height:1.2}p{margin:0 0 18px;color:#93a4bd;font-size:14px;line-height:1.55}.alert{margin:0 0 16px;padding:11px 13px;border-radius:10px;font-size:13px;line-height:1.45}.alert-error{border:1px solid rgba(255,120,120,.35);background:rgba(255,100,100,.08);color:#ffb3b3}.alert-info{border:1px solid rgba(61,214,208,.3);background:rgba(61,214,208,.08);color:#b7f3ef}label{display:grid;gap:7px;margin-bottom:16px;color:#cbd5e1;font-size:13px;font-weight:700}input{width:100%;min-height:44px;padding:10px 12px;border:1px solid rgba(147,164,189,.26);border-radius:10px;background:#07111f;color:#e6eef8;font:inherit;font-size:15px}input:focus{outline:none;border-color:#3dd6d0;box-shadow:0 0 0 3px rgba(61,214,208,.16)}button{width:100%;min-height:44px;border:0;border-radius:10px;background:#3dd6d0;color:#052026;font:inherit;font-size:14px;font-weight:800;cursor:pointer}button:hover{filter:brightness(1.06)}.back{display:inline-block;margin-top:14px;color:#93a4bd;font-size:13px;text-decoration:none}.back:hover{color:#e6eef8}`;

const isHttpsRequest = (request) => {
  if (!request) return false;
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return false;
  }
};

const corsHeaders = (request) => {
  const origin = request.headers.get('Origin');
  const allowed = origin && new URL(request.url).origin === origin ? origin : null;
  return allowed ? { 'Access-Control-Allow-Origin': allowed, Vary: 'Origin' } : {};
};

const json = (body, status = 200, request = null, extraHeaders = null) => {
  const isHttps = isHttpsRequest(request);
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...(isHttps ? { 'Strict-Transport-Security': 'max-age=15552000; includeSubDomains' } : {}),
      ...(request ? corsHeaders(request) : {}),
      ...(extraHeaders || {}),
    },
  });
};

const safeFilename = (name) =>
  String(name || 'image')
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase() || 'image';

const toBase64 = (bytes) => {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  return btoa(binary);
};

const toBase64Url = (bytes) =>
  toBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');

const fromBase64Url = (value) => {
  const padded = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const bin = atob(padded + '='.repeat(padLen));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

const bytesToHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

const githubHeaders = (token) => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${token}`,
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'Skill Foundry Resource Builder',
  'Content-Type': 'application/json',
});

async function readBoundedStream(stream, maxBytes, message = 'Request body is too large.') {
  if (!stream) return new Uint8Array();
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw Object.assign(new Error(message), { status: 413 });
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

async function readJsonLimited(request, maxBytes) {
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > maxBytes) throw Object.assign(new Error('Request body is too large.'), { status: 413 });
  const bytes = await readBoundedStream(request.body, maxBytes);
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw Object.assign(new Error('Invalid JSON request.'), { status: 400 });
  }
}

export class RateLimitDO {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    if (request.method !== 'POST') return new Response('Method not allowed.', { status: 405 });
    const pathname = new URL(request.url).pathname;

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response('Invalid policy.', { status: 400 });
    }

    if (pathname === '/revoke') {
      const jti = String(payload?.jti || '');
      const exp = Number(payload?.exp || 0);
      if (!/^[a-f0-9]{16,64}$/i.test(jti) || !Number.isFinite(exp)) {
        return new Response('Invalid revocation payload.', { status: 400 });
      }
      const nowSec = Math.floor(Date.now() / 1000);
      await this.ctx.storage.transaction(async (txn) => {
        const existing = await txn.list({ prefix: 'revoked:', limit: 256 });
        for (const [k, v] of existing.entries()) {
          if (Number(v) <= nowSec) await txn.delete(k);
        }
        if (exp > nowSec) {
          await txn.put('revoked:' + jti, exp);
        }
      });
      return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
    }

    if (pathname === '/is-revoked') {
      const jti = String(payload?.jti || '');
      if (!/^[a-f0-9]{16,64}$/i.test(jti)) {
        return Response.json({ revoked: true }, { headers: { 'Cache-Control': 'no-store' } });
      }
      const exp = await this.ctx.storage.get('revoked:' + jti);
      const nowSec = Math.floor(Date.now() / 1000);
      const revoked = typeof exp === 'number' && exp > nowSec;
      if (typeof exp === 'number' && exp <= nowSec) {
        await this.ctx.storage.delete('revoked:' + jti);
      }
      return Response.json({ revoked }, { headers: { 'Cache-Control': 'no-store' } });
    }

    const policies = payload;
    if (!Array.isArray(policies) || policies.length < 1 || policies.length > 4) {
      return new Response('Invalid policy.', { status: 400 });
    }

    const now = Date.now();
    const result = await this.ctx.storage.transaction(async (txn) => {
      const nextEvents = [];
      let retryAt = 0;
      for (const policy of policies) {
        const key = String(policy?.key || '');
        const limit = Number(policy?.limit);
        const windowSeconds = Number(policy?.windowSeconds);
        if (
          !/^[a-z0-9_-]{1,32}$/i.test(key) ||
          !Number.isInteger(limit) ||
          limit < 1 ||
          limit > 5000 ||
          !Number.isInteger(windowSeconds) ||
          windowSeconds < 1 ||
          windowSeconds > 86400
        ) {
          throw new Error('Invalid rate-limit policy.');
        }
        const storageKey = 'events:' + key;
        const windowMs = windowSeconds * 1000;
        const events = ((await txn.get(storageKey)) || []).filter(
          (time) => Number.isFinite(time) && time > now - windowMs
        );
        if (events.length >= limit) {
          retryAt = Math.max(retryAt, events[events.length - limit] + windowMs);
        }
        nextEvents.push({ storageKey, events });
      }
      if (retryAt > now) {
        for (const item of nextEvents) {
          if (item.events.length === 0) await txn.delete(item.storageKey);
        }
        return { allowed: false, retryAfter: Math.max(1, Math.ceil((retryAt - now) / 1000)) };
      }
      for (const item of nextEvents) {
        item.events.push(now);
        await txn.put(item.storageKey, item.events);
      }
      return { allowed: true };
    });

    return Response.json(result, {
      status: result.allowed ? 200 : 429,
      headers: { 'Cache-Control': 'no-store' },
    });
  }
}

function getClientIp(request) {
  return request.headers.get('CF-Connecting-IP') || '';
}

async function enforceRateLimit(request, env, scope, policies) {
  if (!env.RATE_LIMITER) {
    return json({ error: 'Security protection is temporarily unavailable. Please try again later.' }, 503, request);
  }
  const ip = getClientIp(request);
  if (!ip) return json({ error: 'The request could not be verified. Please try again.' }, 503, request);
  try {
    const id = env.RATE_LIMITER.idFromName(scope + ':' + ip);
    const stub = env.RATE_LIMITER.get(id);
    const response = await stub.fetch('https://rate-limit.internal/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policies),
    });
    const result = await response.json();
    if (!response.ok || result?.allowed !== true) {
      const retryAfter = Number(result?.retryAfter || 60);
      return json(
        { error: 'Too many requests. Please wait before trying again.' },
        429,
        request,
        { 'Retry-After': String(Math.max(1, Math.min(3600, retryAfter))) }
      );
    }
    return null;
  } catch {
    return json({ error: 'Security protection is temporarily unavailable. Please try again later.' }, 503, request);
  }
}

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'sha256-27tMhq6cN/cV+lYPXJKp+PWZHfO560QskltWc2zKG6g=' 'sha256-4ptCoS6kWP9Aq6oc10qWGeZG2LS2afViU+U0X6DRhFs=' 'sha256-AfXrUVuyt3+i9tQXNI7HLkOCU65WWoz+5IfdEATjubE=' 'sha256-J2bGzfFyMiKSYfAab3s0dyCQglLAM6+XSpg+xVXDato=' 'sha256-NdrynDjAip1DFaBrUYz0/kI87+9Z2zUNZQlf8iqPOl8=' 'sha256-PnIsEutIN9L5j7t0xtRGCzfL1gUgYCh8/GaqY327AjA=' 'sha256-PnQvpXRJylJOxZw1w9Wm8FJiE9qgeF2cSp7u5manr18=' 'sha256-Psw1Q+P011w0KM4wShCfQ1Pwt2e0GRLSAzuLSgD1iKg=' 'sha256-Z/a+XozNjsC2VBgBXG4qIcQc6GdKKoI2bRgfKf2x5gs=' 'sha256-cNMpdRQpHW4YMbI8STdbjOW3xLl7lzHmVUCe4Am3InE=' 'sha256-nluC61ZBzwiOSNT9o4/K1d2R0HMVqTvGn4gbmHPKm7U=' 'sha256-uwm3JMXr/OZxOtmuWGxR8WNLFoKoC61mzWXVXu7yGy8=' 'sha256-yKVuv/AQWuiKJ3HbHQXTJqdbJ3Gu2+anKBUNUBC8rns=' 'sha256-zffW5epCVL/xp4b8DrLAITtgVuqcr+PP1gQOkXSurCo=' https://www.instagram.com https://platform.instagram.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https: blob:",
  "frame-src 'self' https://www.instagram.com https://instagram.com https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.tiktok.com https://drive.google.com https://challenges.cloudflare.com",
  "connect-src 'self' https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

async function timingSafeStringEqual(a, b) {
  const encoder = new TextEncoder();
  const [digestA, digestB] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(String(a ?? ''))),
    crypto.subtle.digest('SHA-256', encoder.encode(String(b ?? ''))),
  ]);
  const viewA = new Uint8Array(digestA);
  const viewB = new Uint8Array(digestB);
  if (typeof crypto.subtle.timingSafeEqual === 'function') {
    return crypto.subtle.timingSafeEqual(viewA, viewB);
  }
  let diff = 0;
  for (let i = 0; i < viewA.length; i++) diff |= viewA[i] ^ viewB[i];
  return diff === 0;
}

function parseCookies(request) {
  const header = request.headers.get('Cookie') || '';
  const cookies = new Map();
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      cookies.set(key, decodeURIComponent(val));
    } catch {
      cookies.set(key, val);
    }
  }
  return cookies;
}

function adminSessionCookieName(request) {
  return isHttpsRequest(request) ? '__Host-sf_admin' : 'sf_admin';
}

function buildAdminSessionCookie(request, value, maxAgeSeconds) {
  const name = adminSessionCookieName(request);
  const secureAttr = isHttpsRequest(request) ? '; Secure' : '';
  return `${name}=${encodeURIComponent(value)}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${maxAgeSeconds}${secureAttr}`;
}

function buildClearAdminCookies(request) {
  const attrs = 'HttpOnly; Path=/; SameSite=Strict; Max-Age=0';
  const headers = [`sf_admin=; ${attrs}`];
  if (isHttpsRequest(request)) {
    headers.push(`__Host-sf_admin=; ${attrs}; Secure`);
  }
  return headers;
}

async function deriveAdminHmacKey(env) {
  const secretMaterial = String(env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD || '');
  if (!secretMaterial) return null;
  const derived = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode('sf-admin-session-v1:' + secretMaterial)
  );
  return crypto.subtle.importKey('raw', derived, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export async function createAdminSessionToken(env, ttlSeconds = ADMIN_SESSION_TTL_SECONDS) {
  const key = await deriveAdminHmacKey(env);
  if (!key) throw new Error('Admin session key is not configured.');
  const jtiBytes = new Uint8Array(16);
  const csrfBytes = new Uint8Array(24);
  crypto.getRandomValues(jtiBytes);
  crypto.getRandomValues(csrfBytes);
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + ttlSeconds;
  const payload = {
    jti: bytesToHex(jtiBytes),
    csrf: bytesToHex(csrfBytes),
    iat,
    exp,
  };
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const payloadB64 = toBase64Url(payloadBytes);
  const sigBuffer = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return { token: `${payloadB64}.${sigB64}`, session: payload };
}

async function isSessionRevoked(env, jti) {
  if (!env.RATE_LIMITER) return true;
  try {
    const id = env.RATE_LIMITER.idFromName('admin-session-revocations');
    const stub = env.RATE_LIMITER.get(id);
    const response = await stub.fetch('https://rate-limit.internal/is-revoked', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jti }),
    });
    if (!response.ok) return true;
    const data = await response.json();
    return Boolean(data?.revoked);
  } catch {
    return true;
  }
}

async function revokeSessionJti(env, jti, exp) {
  if (!env.RATE_LIMITER || !jti) return;
  try {
    const id = env.RATE_LIMITER.idFromName('admin-session-revocations');
    const stub = env.RATE_LIMITER.get(id);
    await stub.fetch('https://rate-limit.internal/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jti, exp }),
    });
  } catch {
    // Best-effort revocation; cookie clearing also runs
  }
}

export async function verifyAdminSession(request, env) {
  if (!env.ADMIN_PASSWORD) return null;
  const cookies = parseCookies(request);
  const rawToken = cookies.get(adminSessionCookieName(request)) || '';
  const dotIdx = rawToken.indexOf('.');
  if (dotIdx <= 0) return null;
  const payloadB64 = rawToken.slice(0, dotIdx);
  const sigB64 = rawToken.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64 || sigB64.includes('.')) return null;

  const key = await deriveAdminHmacKey(env);
  if (!key) return null;

  let sigBytes;
  try {
    sigBytes = fromBase64Url(sigB64);
  } catch {
    return null;
  }

  const validSig = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payloadB64));
  if (!validSig) return null;

  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
  } catch {
    return null;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (
    !payload ||
    !/^[a-f0-9]{32}$/.test(String(payload.jti || '')) ||
    !/^[a-f0-9]{48}$/.test(String(payload.csrf || '')) ||
    !Number.isFinite(payload.exp) ||
    payload.exp <= nowSec
  ) {
    return null;
  }

  if (await isSessionRevoked(env, payload.jti)) return null;
  return payload;
}

const DISALLOWED_EXTERNAL_HOST_SUFFIXES = [
  'localhost',
  'local',
  'internal',
  'lan',
  'home',
  'corp',
  'test',
  'invalid',
  'example',
  'onion',
  'localdomain',
  'arpa',
  'nip.io',
  'sslip.io',
  'xip.io',
  'localtest.me',
  'lvh.me',
  'vcap.me',
  'traefik.me',
  'metadata.goog',
];

function parseIpv4Octets(rawIp) {
  const ip = String(rawIp || '').trim();
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  const octets = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith('0')) return null;
    const val = Number(part);
    if (!Number.isInteger(val) || val < 0 || val > 255) return null;
    octets.push(val);
  }
  return octets;
}

function isPrivateOrReservedIpv4Octets(o) {
  const [a, b, c] = o;
  if (a === 0) return true; // 0.0.0.0/8 ("this" network)
  if (a === 10) return true; // 10.0.0.0/8 (RFC1918)
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 (CGNAT)
  if (a === 127) return true; // 127.0.0.0/8 (loopback)
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 (link-local / cloud metadata)
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 (RFC1918)
  if (a === 192 && b === 0 && c === 0) return true; // 192.0.0.0/24 (IETF protocol assignments)
  if (a === 192 && b === 0 && c === 2) return true; // 192.0.2.0/24 (TEST-NET-1)
  if (a === 192 && b === 88 && c === 99) return true; // 192.88.99.0/24 (6to4 relay)
  if (a === 192 && b === 168) return true; // 192.168.0.0/16 (RFC1918)
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15 (benchmarking)
  if (a === 198 && b === 51 && c === 100) return true; // 198.51.100.0/24 (TEST-NET-2)
  if (a === 203 && b === 0 && c === 113) return true; // 203.0.113.0/24 (TEST-NET-3)
  if (a >= 224) return true; // 224.0.0.0/4 (multicast) & 240.0.0.0/4 (reserved/broadcast)
  return false;
}

function parseIpv6Hextets(rawIp) {
  let ip = String(rawIp || '').trim().toLowerCase();
  if (ip.startsWith('[') && ip.endsWith(']')) ip = ip.slice(1, -1);
  if (!ip || ip.includes('%')) return null;

  const lastColon = ip.lastIndexOf(':');
  if (lastColon === -1) return null;
  if (ip.includes('.')) {
    const v4Part = ip.slice(lastColon + 1);
    const v4 = parseIpv4Octets(v4Part);
    if (!v4) return null;
    const h1 = ((v4[0] << 8) | v4[1]).toString(16);
    const h2 = ((v4[2] << 8) | v4[3]).toString(16);
    ip = `${ip.slice(0, lastColon + 1)}${h1}:${h2}`;
  }

  const dblParts = ip.split('::');
  if (dblParts.length > 2) return null;
  const left = dblParts[0] ? dblParts[0].split(':') : [];
  const right = dblParts.length === 2 && dblParts[1] ? dblParts[1].split(':') : [];
  const missing = 8 - (left.length + right.length);
  if (dblParts.length === 1 && missing !== 0) return null;
  if (dblParts.length === 2 && missing < 1) return null;

  const all = [...left, ...Array(Math.max(0, missing)).fill('0'), ...right];
  if (all.length !== 8) return null;

  const hextets = [];
  for (const h of all) {
    if (!/^[0-9a-f]{1,4}$/.test(h)) return null;
    hextets.push(parseInt(h, 16));
  }
  return hextets;
}

export function isPrivateOrReservedIp(rawIp) {
  const ip = String(rawIp || '').trim();
  if (!ip) return true;

  const v4 = parseIpv4Octets(ip);
  if (v4) return isPrivateOrReservedIpv4Octets(v4);

  const v6 = parseIpv6Hextets(ip);
  if (!v6) return true;

  const allZero = v6.every((h) => h === 0);
  if (allZero) return true; // :: (unspecified)

  const isLoopback = v6.slice(0, 7).every((h) => h === 0) && v6[7] === 1;
  if (isLoopback) return true; // ::1

  const isV4Mapped = v6.slice(0, 5).every((h) => h === 0) && v6[5] === 0xffff;
  const isV4Compat = v6.slice(0, 6).every((h) => h === 0);
  const isNat64 = v6[0] === 0x0064 && v6[1] === 0xff9b && v6.slice(2, 6).every((h) => h === 0);
  if (isV4Mapped || isV4Compat || isNat64) {
    const embedded = [
      (v6[6] >> 8) & 0xff,
      v6[6] & 0xff,
      (v6[7] >> 8) & 0xff,
      v6[7] & 0xff,
    ];
    return isPrivateOrReservedIpv4Octets(embedded);
  }

  if (v6[0] === 0x2002) {
    // 6to4 embedded IPv4 (2002::/16)
    const embedded = [
      (v6[1] >> 8) & 0xff,
      v6[1] & 0xff,
      (v6[2] >> 8) & 0xff,
      v6[2] & 0xff,
    ];
    if (isPrivateOrReservedIpv4Octets(embedded)) return true;
  }

  if (v6[0] === 0x2001 && (v6[1] === 0x0000 || v6[1] === 0x0002 || v6[1] === 0x0db8)) return true; // Teredo, Benchmarking, Docs
  if ((v6[0] & 0xfe00) === 0xfc00) return true; // fc00::/7 Unique local
  if ((v6[0] & 0xffc0) === 0xfe80) return true; // fe80::/10 Link-local
  if ((v6[0] & 0xffc0) === 0xfec0) return true; // fec0::/10 Deprecated site-local
  if ((v6[0] & 0xff00) === 0xff00) return true; // ff00::/8 Multicast

  return false;
}

export function isDisallowedExternalHostname(rawHost) {
  const host = String(rawHost || '').trim().toLowerCase().replace(/\.$/, '');
  if (
    !host ||
    host.length > 253 ||
    !host.includes('.') ||
    host.includes(':') ||
    !/^[a-z0-9.-]+$/.test(host) ||
    host.startsWith('.') ||
    host.includes('..')
  ) {
    return true;
  }
  if (/^(?:\d+|0x[0-9a-f]+|0[0-7]+)(?:\.(?:\d+|0x[0-9a-f]+|0[0-7]+)){0,3}$/i.test(host)) return true;
  if (parseIpv4Octets(host) || parseIpv6Hextets(host)) return true;
  for (const suffix of DISALLOWED_EXTERNAL_HOST_SUFFIXES) {
    if (host === suffix || host.endsWith('.' + suffix)) return true;
  }
  return false;
}

export function safePublicHttpUrl(raw) {
  if (String(raw || '').length > 2048) return null;
  let target;
  try {
    target = new URL(String(raw || ''));
  } catch {
    return null;
  }
  if (target.protocol !== 'https:' || target.username || target.password) return null;
  const host = target.hostname.toLowerCase().replace(/\.$/, '');
  if (isDisallowedExternalHostname(host)) return null;
  if (target.port && target.port !== '443') return null;
  target.hash = '';
  return target;
}

async function defaultDohResolve(hostname) {
  const ips = [];
  let hadValidAnswerSection = false;
  for (const recordType of ['A', 'AAAA']) {
    const dohUrl = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=${recordType}`;
    const res = await fetch(dohUrl, {
      headers: { Accept: 'application/dns-json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) continue;
    const data = await res.json().catch(() => null);
    if (!data || data.Status !== 0) continue;
    hadValidAnswerSection = true;
    for (const ans of Array.isArray(data.Answer) ? data.Answer : []) {
      if (ans?.type === 5 && ans?.data) {
        const cnameTarget = String(ans.data).trim().replace(/\.$/, '');
        if (isDisallowedExternalHostname(cnameTarget)) {
          throw new Error('External hostname resolves via CNAME to a disallowed destination.');
        }
      }
      if ((ans?.type === 1 || ans?.type === 28) && ans?.data) {
        ips.push(String(ans.data).trim());
      }
    }
  }
  if (!hadValidAnswerSection) {
    throw new Error('Could not verify external hostname DNS records.');
  }
  return ips;
}

export async function assertPublicDnsResolution(hostname, dnsResolver = defaultDohResolve) {
  const host = String(hostname || '').trim().toLowerCase().replace(/\.$/, '');
  if (isDisallowedExternalHostname(host)) {
    throw new Error('Only public HTTPS websites can be checked.');
  }
  const ips = await dnsResolver(host);
  if (!Array.isArray(ips) || ips.length === 0) {
    throw new Error('External website hostname could not be resolved to a public IP.');
  }
  for (const ip of ips) {
    if (isPrivateOrReservedIp(ip)) {
      throw new Error('External website resolves to a disallowed private or reserved IP address.');
    }
  }
  return ips;
}

export async function fetchPublicUrl(raw, options = {}, maxRedirects = 4, deps = {}) {
  const dnsResolver = typeof deps.dnsResolver === 'function' ? deps.dnsResolver : defaultDohResolve;
  const fetchImpl = typeof deps.fetchImpl === 'function' ? deps.fetchImpl : fetch;
  let target = safePublicHttpUrl(raw);
  if (!target) throw new Error('Only public HTTPS websites can be checked.');
  for (let attempt = 0; attempt <= maxRedirects; attempt++) {
    await assertPublicDnsResolution(target.hostname, dnsResolver);
    const response = await fetchImpl(target.href, {
      ...options,
      credentials: 'omit',
      redirect: 'manual',
      signal: options.signal || AbortSignal.timeout(8000),
    });
    if (![301, 302, 303, 307, 308].includes(response.status)) return { response, url: target.href };
    const location = response.headers.get('Location');
    await response.body?.cancel().catch(() => {});
    if (!location || attempt === maxRedirects) throw new Error('The external website redirected too many times.');
    const next = safePublicHttpUrl(new URL(location, target).href);
    if (!next) throw new Error('The external website redirected to an unsupported destination.');
    target = next;
  }
  throw new Error('The external website could not be reached safely.');
}

async function readImage(request) {
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > MAX_IMAGE_BYTES + 256 * 1024) {
    throw Object.assign(new Error('Image is too large. Maximum size is 8 MB.'), { status: 413 });
  }
  const contentType = request.headers.get('Content-Type') || '';
  const isMultipart = contentType.toLowerCase().startsWith('multipart/form-data');
  const bytes = await readBoundedStream(
    request.body,
    MAX_IMAGE_BYTES + (isMultipart ? 256 * 1024 : 0),
    'Image upload is too large.'
  );
  let fileName = 'image';
  try {
    fileName = decodeURIComponent(request.headers.get('X-File-Name') || 'image');
  } catch {
    throw Object.assign(new Error('Invalid file name encoding.'), { status: 400 });
  }
  let fileBytes = bytes;
  let declaredMime = contentType.split(';')[0].trim().toLowerCase();

  if (isMultipart) {
    const copy = new Request(request.url, { method: 'POST', headers: request.headers, body: bytes });
    const form = await copy.formData();
    const file = form.get('file');
    if (!(file instanceof File)) throw Object.assign(new Error('No image file was received.'), { status: 400 });
    if (file.size > MAX_IMAGE_BYTES) throw Object.assign(new Error('Image is too large. Maximum size is 8 MB.'), { status: 413 });
    fileName = file.name || fileName;
    declaredMime = (file.type || '').toLowerCase();
    fileBytes = new Uint8Array(await file.arrayBuffer());
  }

  if (fileBytes.byteLength > MAX_IMAGE_BYTES) {
    throw Object.assign(new Error('Image is too large. Maximum size is 8 MB.'), { status: 413 });
  }

  const verified = validateUploadedImageBytes(fileBytes, declaredMime);
  if (!verified.ok) {
    throw Object.assign(new Error(verified.error || 'Use a valid PNG, JPEG or WebP image.'), { status: 415 });
  }

  return { bytes: fileBytes, fileName, mimeType: verified.mimeType, extension: verified.extension };
}

const isSameOriginAdminRequest = (request) => {
  const origin = request.headers.get('Origin');
  const referer = request.headers.get('Referer');
  const requestOrigin = new URL(request.url).origin;
  if (origin !== requestOrigin || !referer) return false;
  try {
    return new URL(referer).origin === requestOrigin && new URL(referer).pathname.startsWith('/admin');
  } catch {
    return false;
  }
};

const isSameOriginAdminGetRequest = (request) => {
  const requestOrigin = new URL(request.url).origin;
  const secFetchSite = request.headers.get('Sec-Fetch-Site');
  if (secFetchSite && secFetchSite !== 'same-origin') return false;
  const referer = request.headers.get('Referer');
  if (!referer) return secFetchSite === 'same-origin';
  try {
    return new URL(referer).origin === requestOrigin && new URL(referer).pathname.startsWith('/admin');
  } catch {
    return false;
  }
};

const isSameOriginRequest = (request) => {
  const secFetchSite = request.headers.get('Sec-Fetch-Site');
  if (secFetchSite && secFetchSite !== 'same-origin') return false;
  const origin = request.headers.get('Origin');
  const requestOrigin = new URL(request.url).origin;
  if (origin) return origin === requestOrigin;
  const referer = request.headers.get('Referer');
  if (!referer) return false;
  try {
    return new URL(referer).origin === requestOrigin;
  } catch {
    return false;
  }
};

async function requireAuthenticatedAdminApi(request, env, { requireCsrf = true } = {}) {
  const session = await verifyAdminSession(request, env);
  if (!session) {
    const limited = await enforceRateLimit(request, env, 'admin-auth-fail', [
      { key: 'short', limit: 10, windowSeconds: 900 },
    ]);
    if (limited) return { errorResponse: limited, session: null };
    return { errorResponse: json({ error: 'Admin authentication required.' }, 401, request), session: null };
  }

  if (requireCsrf) {
    const csrfHeader = request.headers.get('X-CSRF-Token') || '';
    const validCsrf = csrfHeader && (await timingSafeStringEqual(csrfHeader, session.csrf));
    const secFetchSite = request.headers.get('Sec-Fetch-Site');
    const secFetchMode = request.headers.get('Sec-Fetch-Mode');
    if (
      !isSameOriginAdminRequest(request) ||
      !validCsrf ||
      (secFetchSite && secFetchSite !== 'same-origin') ||
      (secFetchMode && secFetchMode !== 'cors')
    ) {
      return {
        errorResponse: json({ error: 'Invalid or expired admin security token. Refresh the page and try again.' }, 403, request),
        session: null,
      };
    }
  } else if (!isSameOriginAdminGetRequest(request)) {
    return {
      errorResponse: json({ error: 'Forbidden.' }, 403, request),
      session: null,
    };
  }

  return { errorResponse: null, session };
}

async function adminLoginPageResponse(request, authState = '') {
  const styleHashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ADMIN_LOGIN_STYLE));
  const styleHash = toBase64(new Uint8Array(styleHashBuffer));
  let banner = '';
  if (authState === 'invalid') {
    banner = '<p class="alert alert-error" role="alert">Incorrect admin password. Please try again.</p>';
  } else if (authState === 'limited') {
    banner = '<p class="alert alert-error" role="alert">Too many login attempts. Please wait 15 minutes before trying again.</p>';
  } else if (authState === 'signed-out') {
    banner = '<p class="alert alert-info" role="status">You have signed out of the Skill Foundry Resource Builder.</p>';
  }

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>Admin Sign In | Skill Foundry</title>
  <style>${ADMIN_LOGIN_STYLE}</style>
</head>
<body>
  <main class="card">
    <p class="eyebrow">Skill Foundry Admin</p>
    <h1>Sign in to Resource Builder</h1>
    <p>Enter the administrator password to access publishing tools and resource uploads.</p>
    ${banner}
    <form method="POST" action="/api/admin-login" autocomplete="off">
      <label>
        Admin password
        <input type="password" name="password" required autocomplete="current-password" autofocus />
      </label>
      <button type="submit">Sign in</button>
    </form>
    <a class="back" href="/">Back to Skill Foundry</a>
  </main>
</body>
</html>`;

  const isHttps = isHttpsRequest(request);
  return new Response(html, {
    status: 401,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, private',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Content-Security-Policy': `default-src 'none'; script-src 'none'; style-src 'sha256-${styleHash}'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'`,
      ...(isHttps ? { 'Strict-Transport-Security': 'max-age=15552000; includeSubDomains' } : {}),
    },
  });
}

async function handleAdminLogin(request, env) {
  if (!isSameOriginRequest(request)) {
    return json({ error: 'Login requests must originate from the Skill Foundry website.' }, 403, request);
  }
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  const isFormSubmit = contentType.includes('application/x-www-form-urlencoded');
  const redirectWithState = (state, cookies = []) => {
    const headers = new Headers({
      Location: `/admin/${state ? `?auth=${encodeURIComponent(state)}` : ''}`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
    });
    for (const cookie of cookies) headers.append('Set-Cookie', cookie);
    return new Response(null, { status: 303, headers });
  };

  const limited = await enforceRateLimit(request, env, 'admin-login', [
    { key: 'short', limit: 10, windowSeconds: 900 },
    { key: 'day', limit: 40, windowSeconds: 86400 },
  ]);
  if (limited) {
    return isFormSubmit ? redirectWithState('limited') : limited;
  }

  if (!env.ADMIN_PASSWORD) {
    return json({ error: 'Admin password is not configured in Cloudflare.' }, 503, request);
  }

  let password = '';
  let username = '';
  try {
    const bytes = await readBoundedStream(request.body, 4096);
    const raw = new TextDecoder().decode(bytes);
    if (isFormSubmit) {
      const params = new URLSearchParams(raw);
      password = String(params.get('password') || '');
      username = String(params.get('username') || '');
    } else {
      const parsed = JSON.parse(raw);
      password = String(parsed?.password || '');
      username = String(parsed?.username || '');
    }
  } catch (error) {
    return json({ error: error?.message || 'Invalid login request.' }, error?.status || 400, request);
  }

  const userOk = !username || (await timingSafeStringEqual(username, 'admin'));
  const passOk = Boolean(password) && (await timingSafeStringEqual(password, env.ADMIN_PASSWORD));
  if (!userOk || !passOk) {
    return isFormSubmit ? redirectWithState('invalid') : json({ error: 'Invalid admin password.' }, 401, request);
  }

  const { token, session } = await createAdminSessionToken(env);
  const cookieHeader = buildAdminSessionCookie(request, token, ADMIN_SESSION_TTL_SECONDS);

  if (isFormSubmit) {
    return redirectWithState('', [cookieHeader]);
  }
  return json(
    { ok: true, csrfToken: session.csrf, expiresAt: session.exp * 1000 },
    200,
    request,
    { 'Set-Cookie': cookieHeader }
  );
}

async function handleAdminLogout(request, env) {
  const session = await verifyAdminSession(request, env);
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  const isFormSubmit = contentType.includes('application/x-www-form-urlencoded');

  if (!isSameOriginAdminRequest(request)) {
    return json({ error: 'Forbidden.' }, 403, request);
  }

  if (session) {
    let providedCsrf = request.headers.get('X-CSRF-Token') || '';
    if (!providedCsrf && isFormSubmit) {
      try {
        const bytes = await readBoundedStream(request.body, 4096);
        providedCsrf = String(new URLSearchParams(new TextDecoder().decode(bytes)).get('csrfToken') || '');
      } catch {}
    }
    const validCsrf = providedCsrf && (await timingSafeStringEqual(providedCsrf, session.csrf));
    if (!validCsrf) {
      return json({ error: 'Invalid security token.' }, 403, request);
    }
    await revokeSessionJti(env, session.jti, session.exp);
  }

  const clearCookies = buildClearAdminCookies(request);
  if (isFormSubmit) {
    const headers = new Headers({
      Location: '/admin/?auth=signed-out',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    });
    for (const c of clearCookies) headers.append('Set-Cookie', c);
    return new Response(null, { status: 303, headers });
  }

  const response = json({ ok: true }, 200, request);
  for (const c of clearCookies) response.headers.append('Set-Cookie', c);
  return response;
}

async function uploadImage(request, env) {
  const { errorResponse } = await requireAuthenticatedAdminApi(request, env, { requireCsrf: true });
  if (errorResponse) return errorResponse;

  const limited = await enforceRateLimit(request, env, 'admin-upload', [{ key: 'hour', limit: 30, windowSeconds: 3600 }]);
  if (limited) return limited;
  if (!env.GITHUB_TOKEN) {
    return json({ error: 'GitHub upload is not configured. Add the GITHUB_TOKEN secret in Cloudflare.' }, 503, request);
  }
  const { bytes, fileName, extension } = await readImage(request);
  const filename = `${safeFilename(fileName.replace(/\.[^.]+$/, ''))}-${Date.now()}.${extension}`;
  const path = `public/images/${filename}`;
  const response = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`, {
    method: 'PUT',
    headers: githubHeaders(env.GITHUB_TOKEN),
    body: JSON.stringify({
      message: `Add resource image ${filename}`,
      content: toBase64(bytes),
      branch: DEFAULT_BRANCH,
      committer: {
        name: 'Skill Foundry Resource Builder',
        email: '41898282+github-actions[bot]@users.noreply.github.com',
      },
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    return json({ error: result.message || `GitHub rejected the image upload (${response.status}).` }, response.status, request);
  }
  return json({ path: `/images/${filename}`, name: filename }, 200, request);
}

let resourceViewDailyReady = false;

export function resetDailyTableReadyForTests() {
  resourceViewDailyReady = false;
}

async function ensureResourceViewDailyTable(db) {
  if (resourceViewDailyReady) return;
  try {
    await db.batch([
      db.prepare(
        'CREATE TABLE IF NOT EXISTS resource_view_daily (slug TEXT NOT NULL, view_date TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (slug, view_date))'
      ),
      db.prepare('CREATE INDEX IF NOT EXISTS idx_resource_view_daily_date ON resource_view_daily (view_date, slug)'),
    ]);
    resourceViewDailyReady = true;
  } catch (error) {
    resourceViewDailyReady = false;
    throw error;
  }
}

async function hashSlugPolicyKey(slug) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(slug));
  return 's_' + bytesToHex(new Uint8Array(digest).subarray(0, 8));
}

export async function recordResourceView(request, env, now = new Date()) {
  if (!isSameOriginRequest(request)) {
    return json({ error: 'Resource views must come from the Skill Foundry website.' }, 403, request);
  }
  if (!env.DB) return json({ error: 'Resource analytics are not connected yet.' }, 503, request);
  let body;
  try {
    body = await readJsonLimited(request, 2048);
  } catch (error) {
    return json({ error: error?.message || 'Invalid view request.' }, error?.status || 400, request);
  }
  const slug = String(body?.slug || '').trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) {
    return json({ error: 'Invalid resource slug.' }, 400, request);
  }
  if (!PUBLISHED_RESOURCE_SLUGS.has(slug)) return json({ error: 'Resource not found.' }, 404, request);

  const slugKey = await hashSlugPolicyKey(slug);
  const limited = await enforceRateLimit(request, env, 'resource-view', [
    { key: 'hour', limit: 60, windowSeconds: 3600 },
    { key: 'day', limit: 300, windowSeconds: 86400 },
    { key: slugKey, limit: 12, windowSeconds: 3600 },
  ]);
  if (limited) return limited;

  await ensureResourceViewDailyTable(env.DB);
  const viewDate = formatUtcDate(now);
  await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO resource_views (slug, views, updated_at) VALUES (?1, 1, unixepoch()) ON CONFLICT(slug) DO UPDATE SET views = views + 1, updated_at = unixepoch()'
    ).bind(slug),
    env.DB.prepare(
      'INSERT INTO resource_view_daily (slug, view_date, views) VALUES (?1, ?2, 1) ON CONFLICT(slug, view_date) DO UPDATE SET views = views + 1'
    ).bind(slug, viewDate),
  ]);

  return json({ ok: true }, 200, request);
}

export async function getResourceViews(request, env) {
  const noStoreHeaders = { 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0' };
  const limited = await enforceRateLimit(request, env, 'resource-views-read', [{ key: 'hour', limit: 300, windowSeconds: 3600 }]);
  if (limited) return limited;
  if (!env.DB) return json({ error: 'Resource analytics are not connected yet.' }, 503, request, noStoreHeaders);
  const raw = new URL(request.url).searchParams.get('slugs') || '';
  const slugs = parseValidSlugsParam(raw, MAX_TRENDING_SLUGS_LIMIT, 6000);
  if (!slugs.length) return json({ views: {} }, 200, request, noStoreHeaders);
  const placeholders = slugs.map(() => '?').join(',');
  const result = await env.DB.prepare('SELECT slug, views FROM resource_views WHERE slug IN (' + placeholders + ')')
    .bind(...slugs)
    .all();
  const views = {};
  for (const row of result.results || []) views[row.slug] = Number(row.views) || 0;
  return json({ views }, 200, request, noStoreHeaders);
}

export async function getTrendingResources(request, env, ctx = null, now = new Date()) {
  const url = new URL(request.url);
  const rawSlugsParam = url.searchParams.get('slugs');
  const hasSlugsFilter = rawSlugsParam !== null;
  const filteredSlugs = hasSlugsFilter ? parseValidSlugsParam(rawSlugsParam, MAX_TRENDING_SLUGS_LIMIT, 6000) : [];
  const maxLimit = hasSlugsFilter ? MAX_TRENDING_SLUGS_LIMIT : MAX_TRENDING_LIMIT;
  const fallbackLimit = hasSlugsFilter ? Math.max(1, filteredSlugs.length || 1) : undefined;
  const limit = clampTrendingLimit(url.searchParams.get('limit'), fallbackLimit, maxLimit);
  const noStoreHeaders = { 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0' };

  const limited = await enforceRateLimit(request, env, 'trending-resources-read', [{ key: 'hour', limit: 300, windowSeconds: 3600 }]);
  if (limited) return limited;
  if (!env.DB) return json({ error: 'Resource analytics are not connected yet.' }, 503, request, noStoreHeaders);

  await ensureResourceViewDailyTable(env.DB);
  const period = getTrendingDateWindows(now, TRENDING_WINDOW_DAYS);

  let rows = [];
  if (hasSlugsFilter) {
    if (filteredSlugs.length > 0) {
      const slugPlaceholders = filteredSlugs.map((_, idx) => `?${idx + 5}`).join(',');
      const limitParamIndex = filteredSlugs.length + 5;
      const result = await env.DB.prepare(
        'SELECT slug, ' +
          'SUM(CASE WHEN view_date >= ?1 AND view_date <= ?2 THEN views ELSE 0 END) AS recent_views, ' +
          'SUM(CASE WHEN view_date >= ?3 AND view_date <= ?4 THEN views ELSE 0 END) AS previous_views ' +
          'FROM resource_view_daily ' +
          'WHERE view_date >= ?3 AND view_date <= ?2 ' +
          'AND slug IN (' +
          slugPlaceholders +
          ') ' +
          'GROUP BY slug ' +
          'HAVING recent_views > 0 ' +
          'ORDER BY recent_views DESC, ' +
          'CASE WHEN (recent_views - previous_views) > 0 THEN 1 ELSE 0 END DESC, ' +
          '(recent_views - previous_views) DESC, ' +
          'slug ASC ' +
          `LIMIT ?${limitParamIndex}`
      )
        .bind(period.recentStart, period.recentEnd, period.previousStart, period.previousEnd, ...filteredSlugs, limit)
        .all();
      rows = result.results || [];
    }
  } else {
    const result = await env.DB.prepare(
      'SELECT slug, ' +
        'SUM(CASE WHEN view_date >= ?1 AND view_date <= ?2 THEN views ELSE 0 END) AS recent_views, ' +
        'SUM(CASE WHEN view_date >= ?3 AND view_date <= ?4 THEN views ELSE 0 END) AS previous_views ' +
        'FROM resource_view_daily ' +
        'WHERE view_date >= ?3 AND view_date <= ?2 ' +
        'GROUP BY slug ' +
        'HAVING recent_views > 0 ' +
        'ORDER BY recent_views DESC, ' +
        'CASE WHEN (recent_views - previous_views) > 0 THEN 1 ELSE 0 END DESC, ' +
        '(recent_views - previous_views) DESC, ' +
        'slug ASC ' +
        'LIMIT ?5'
    )
      .bind(period.recentStart, period.recentEnd, period.previousStart, period.previousEnd, limit)
      .all();
    rows = result.results || [];
  }

  const items = rankTrendingEntries(rows, limit, maxLimit);
  const payload = {
    items,
    windowDays: period.windowDays,
    period: {
      recentStart: period.recentStart,
      recentEnd: period.recentEnd,
      previousStart: period.previousStart,
      previousEnd: period.previousEnd,
    },
    generatedAt: (now instanceof Date ? now : new Date(now)).toISOString(),
  };

  return json(payload, 200, request, noStoreHeaders);
}

const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const disposableEmailDomains = new Set([
  '10minutemail.com',
  '10minutemail.net',
  'guerrillamail.com',
  'guerrillamail.net',
  'mailinator.com',
  'maildrop.cc',
  'tempmail.com',
  'temp-mail.org',
  'throwawaymail.com',
  'yopmail.com',
  'yopmail.fr',
  'getnada.com',
  'dispostable.com',
  'trashmail.com',
  'fakeinbox.com',
  'sharklasers.com',
  'grr.la',
  'emailondeck.com',
  'mohmal.com',
  'mintemail.com',
  'mytemp.email',
  '33mail.com',
  'inboxkitten.com',
  'mailnesia.com',
  'tempr.email',
  'discard.email',
  'mailcatch.com',
  'spamgourmet.com',
]);

async function verifyTurnstileToken(token, remoteIp, secretKey) {
  if (!token || String(token).length > 2048) return false;
  try {
    const form = new URLSearchParams({
      secret: secretKey,
      response: String(token),
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const outcome = await res.json();
    return Boolean(outcome?.success);
  } catch {
    return false;
  }
}

export async function sendContactMessage(request, env) {
  if (!isSameOriginRequest(request)) {
    return json({ error: 'Contact requests must come from the Skill Foundry website.' }, 403, request);
  }
  const limited = await enforceRateLimit(request, env, 'contact', [
    { key: 'short', limit: 5, windowSeconds: 900 },
    { key: 'day', limit: 20, windowSeconds: 86400 },
  ]);
  if (limited) return limited;

  const resendApiKey = String(env.RESEND_API_KEY || '').trim();
  const recipientEmail = sanitizeControlChars(env.CONTACT_EMAIL).toLowerCase();
  if (!resendApiKey || !recipientEmail) {
    return json({ error: 'Contact email delivery is not configured yet.' }, 503, request);
  }
  if (
    /[,;<>\s]/.test(recipientEmail) ||
    !validEmail(recipientEmail) ||
    recipientEmail.endsWith('@resend.dev')
  ) {
    return json({ error: 'Contact recipient configuration is invalid.' }, 503, request);
  }

  const configuredFrom = sanitizeControlChars(env.CONTACT_FROM_EMAIL);
  const fromAddress = configuredFrom || RESEND_ONBOARDING_FROM;
  const usesOnboardingSender = /(?:^|<)[^<>@\s]+@resend\.dev(?:>|$)/i.test(fromAddress);
  const ownerEmail = sanitizeControlChars(env.CONTACT_OWNER_EMAIL).toLowerCase();
  if (usesOnboardingSender && ownerEmail && recipientEmail !== ownerEmail) {
    return json({ error: 'Contact delivery is restricted to the configured Resend account email.' }, 503, request);
  }

  let body;
  try {
    body = await readJsonLimited(request, 12288);
  } catch (error) {
    return json({ error: error?.message || 'Invalid contact request.' }, error?.status || 400, request);
  }

  const honeypot = String(body?.website || '').trim();
  if (honeypot) return json({ ok: true }, 200, request);

  if (env.TURNSTILE_SECRET_KEY) {
    const turnstileOk = await verifyTurnstileToken(body?.turnstileToken, getClientIp(request), env.TURNSTILE_SECRET_KEY);
    if (!turnstileOk) {
      return json({ error: 'Please complete the human verification check and try again.' }, 403, request);
    }
  }

  const name = sanitizeControlChars(body?.name).slice(0, MAX_CONTACT_NAME + 1);
  const email = sanitizeControlChars(body?.email).toLowerCase();
  const subject = sanitizeControlChars(body?.subject).slice(0, MAX_CONTACT_SUBJECT + 1);
  const message = String(body?.message || '').replace(/\u0000/g, '').trim();

  if (!name || name.length > MAX_CONTACT_NAME) return json({ error: 'Please enter a valid name.' }, 400, request);
  if (!email || email.length > MAX_CONTACT_EMAIL || !validEmail(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400, request);
  }
  if (disposableEmailDomains.has(email.split('@')[1])) {
    return json({ error: 'Please use a regular email address. Temporary email services are not accepted.' }, 400, request);
  }
  if (!subject || subject.length > MAX_CONTACT_SUBJECT) return json({ error: 'Please enter a subject.' }, 400, request);
  if (!message || message.length > MAX_CONTACT_MESSAGE) {
    return json({ error: 'Please enter a message of up to 5,000 characters.' }, 400, request);
  }

  const text = [
    'New message from the Skill Foundry contact form',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');

  const fetchImpl = typeof env.__fetchImpl === 'function' ? env.__fetchImpl : fetch;
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resendApiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: fromAddress,
      to: [recipientEmail],
      reply_to: email,
      subject: `[Skill Foundry Contact] ${subject}`,
      text,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) return json({ error: 'We could not send your message right now. Please try again later.' }, 502, request);
  return json({ ok: true }, 200, request);
}

async function publishResource(request, env) {
  const { errorResponse } = await requireAuthenticatedAdminApi(request, env, { requireCsrf: true });
  if (errorResponse) return errorResponse;

  const limited = await enforceRateLimit(request, env, 'admin-publish', [{ key: 'hour', limit: 20, windowSeconds: 3600 }]);
  if (limited) return limited;
  if (!env.GITHUB_TOKEN) {
    return json({ error: 'GitHub publishing is not configured. Add the GITHUB_TOKEN secret in Cloudflare.' }, 503, request);
  }

  let body;
  try {
    body = await readJsonLimited(request, MAX_RESOURCE_BYTES + 8192);
  } catch (error) {
    return json({ error: error?.message || 'Invalid publish request.' }, error?.status || 400, request);
  }

  const slug = String(body?.slug || '').trim();
  const content = String(body?.content || '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 120) {
    return json({ error: 'Invalid resource slug.' }, 400, request);
  }
  const frontmatterError = validatePublishedResourceMarkdown(content, slug);
  if (frontmatterError) return json({ error: frontmatterError }, 400, request);
  if (new TextEncoder().encode(content).byteLength > MAX_RESOURCE_BYTES) {
    return json({ error: 'Resource content is too large.' }, 413, request);
  }

  const path = `src/content/resources/${slug}.md`;
  const endpoint = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`;
  const existing = await fetch(`${endpoint}?ref=${DEFAULT_BRANCH}`, { headers: githubHeaders(env.GITHUB_TOKEN) });
  if (existing.ok) {
    return json({ error: `A resource with the slug "${slug}" already exists. Choose a different slug.` }, 409, request);
  }
  if (existing.status !== 404) {
    const result = await existing.json().catch(() => ({}));
    return json({ error: result.message || `Could not check the resource path (${existing.status}).` }, existing.status, request);
  }

  const response = await fetch(endpoint, {
    method: 'PUT',
    headers: githubHeaders(env.GITHUB_TOKEN),
    body: JSON.stringify({
      message: `Publish resource ${slug}`,
      content: toBase64(new TextEncoder().encode(content)),
      branch: DEFAULT_BRANCH,
      committer: {
        name: 'Skill Foundry Resource Builder',
        email: '41898282+github-actions[bot]@users.noreply.github.com',
      },
    }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    return json({ error: result.message || `GitHub rejected the resource publish (${response.status}).` }, response.status, request);
  }
  return json({ path, slug, url: `/resources/${slug}/` }, 201, request);
}

async function extractIconCandidatesFromHtml(landingResponse, baseUrl) {
  const links = [];
  let manifestHref = '';

  const parseSizes = (sizesAttr) =>
    Math.max(
      0,
      ...String(sizesAttr || '')
        .split(/\s+/)
        .map((x) => {
          const m = x.match(/^(\d+)x(\d+)$/i);
          return m ? Number(m[1]) : 0;
        })
    );

  const rewriter = new HTMLRewriter().on('link', {
    element(el) {
      const rel = String(el.getAttribute('rel') || '').toLowerCase();
      const href = el.getAttribute('href');
      if (!href) return;
      if (!manifestHref && /\b(?:manifest|web-app-manifest)\b/.test(rel)) {
        manifestHref = href;
      }
      if (!/\b(?:icon|shortcut|apple-touch-icon|mask-icon)\b/.test(rel)) return;
      try {
        const iconUrl = safePublicHttpUrl(new URL(href, baseUrl).href);
        if (iconUrl) {
          links.push({
            href: iconUrl.href,
            rel,
            type: el.getAttribute('type') || '',
            size: parseSizes(el.getAttribute('sizes')),
          });
        }
      } catch {}
    },
  });

  const htmlBytes = await readBoundedStream(landingResponse.body, 512 * 1024, 'External website response is too large.');
  await rewriter.transform(new Response(htmlBytes, { headers: { 'Content-Type': 'text/html' } })).arrayBuffer();
  return { links, manifestHref };
}

const getToolIconUrl = async (targetUrl) => {
  const target = safePublicHttpUrl(targetUrl);
  if (!target) return '';
  const fallback = target.origin + '/favicon.ico';
  const iconScore = (candidate) => {
    const href = String(candidate.href || '').toLowerCase();
    const rel = String(candidate.rel || '').toLowerCase();
    const type = String(candidate.type || '').toLowerCase();
    const size = Number(candidate.size || 0);
    let score = 0;
    if (rel.includes('manifest-icon')) score += 90000;
    if (rel.includes('apple-touch-icon')) score += 80000;
    if (rel.includes('icon') && type.includes('svg')) score += 70000;
    if (rel.includes('icon')) score += 40000;
    if (rel.includes('mask-icon')) score += 10000;
    if (type.includes('svg') || href.endsWith('.svg')) score += 5000;
    score += Math.min(size * size, 65536);
    return score;
  };

  try {
    const landingResult = await fetchPublicUrl(target.href, {
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Fetcher' },
    });
    const landing = landingResult.response;
    const landingUrl = landingResult.url;
    const resolvedOrigin = new URL(landingUrl).origin;
    const htmlType = landing.headers.get('content-type') || '';
    if (landing.ok && htmlType.toLowerCase().includes('text/html')) {
      const { links, manifestHref } = await extractIconCandidatesFromHtml(landing, landingUrl);

      if (manifestHref) {
        try {
          const manifestUrl = safePublicHttpUrl(new URL(manifestHref, landingUrl).href);
          if (manifestUrl) {
            const manifestResult = await fetchPublicUrl(manifestUrl.href, {
              headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Fetcher' },
            });
            const manifestType = manifestResult.response.headers.get('content-type') || '';
            if (manifestResult.response.ok && (manifestType.includes('json') || manifestType.includes('manifest'))) {
              const manifestBytes = await readBoundedStream(
                manifestResult.response.body,
                256 * 1024,
                'External manifest is too large.'
              );
              const manifest = JSON.parse(new TextDecoder().decode(manifestBytes));
              for (const icon of Array.isArray(manifest.icons) ? manifest.icons : []) {
                if (!icon?.src) continue;
                const iconUrl = safePublicHttpUrl(new URL(icon.src, manifestResult.url).href);
                if (!iconUrl) continue;
                const size = Math.max(
                  0,
                  ...String(icon.sizes || '')
                    .split(/\s+/)
                    .map((x) => {
                      const m = x.match(/^(\d+)x(\d+)$/i);
                      return m ? Number(m[1]) : 0;
                    })
                );
                links.push({ href: iconUrl.href, rel: 'manifest-icon', type: icon.type || '', size });
              }
            }
          }
        } catch {}
      }
      if (links.length) {
        links.sort((a, b) => iconScore(b) - iconScore(a));
        return safePublicHttpUrl(links[0].href)?.href || fallback;
      }
    } else {
      await landing.body?.cancel().catch(() => {});
    }
    return safePublicHttpUrl(resolvedOrigin + '/favicon.ico')?.href || fallback;
  } catch {
    return fallback;
  }
};

async function fetchToolLogo(request, env) {
  const { errorResponse } = await requireAuthenticatedAdminApi(request, env, { requireCsrf: true });
  if (errorResponse) return errorResponse;

  const limited = await enforceRateLimit(request, env, 'tool-logo', [{ key: 'hour', limit: 60, windowSeconds: 3600 }]);
  if (limited) return limited;

  let url = '';
  try {
    const body = await readJsonLimited(request, 4096);
    url = String(body?.url || '').trim();
  } catch (error) {
    return json({ error: error?.message || 'Tool website URL is required.' }, error?.status || 400, request);
  }
  if (!url) return json({ error: 'Tool website URL is required.' }, 400, request);
  if (!safePublicHttpUrl(url)) return json({ error: 'Enter a valid public HTTPS website URL.' }, 400, request);
  const logoUrl = await getToolIconUrl(url);
  return logoUrl ? json({ logoUrl }, 200, request) : json({ error: 'Could not resolve the tool logo.' }, 404, request);
}

async function fetchToolLogoImage(request, env) {
  const { errorResponse } = await requireAuthenticatedAdminApi(request, env, { requireCsrf: false });
  if (errorResponse) {
    return new Response('Forbidden.', {
      status: errorResponse.status === 429 ? 429 : 403,
      headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  }

  const limited = await enforceRateLimit(request, env, 'tool-logo-image', [{ key: 'hour', limit: 60, windowSeconds: 3600 }]);
  if (limited) return limited;

  const url = new URL(request.url).searchParams.get('url');
  if (!url) return new Response('Tool website URL is required.', { status: 400 });
  if (!safePublicHttpUrl(url)) return new Response('Enter a valid public HTTPS website URL.', { status: 400 });
  const logoUrl = await getToolIconUrl(url);
  if (!logoUrl || !safePublicHttpUrl(logoUrl)) return new Response('', { status: 404 });
  try {
    const result = await fetchPublicUrl(logoUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Proxy' },
    });
    const response = result.response;
    const mimeType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const allowedTypes = new Set([
      'image/png',
      'image/jpeg',
      'image/webp',
      'image/gif',
      'image/x-icon',
      'image/vnd.microsoft.icon',
    ]);
    if (!response.ok || !allowedTypes.has(mimeType)) {
      await response.body?.cancel().catch(() => {});
      return new Response('', { status: 404 });
    }
    const bytes = await readBoundedStream(response.body, 1024 * 1024, 'Logo image is too large.');
    if (!validateIconImageBytes(bytes)) {
      return new Response('', { status: 415 });
    }
    const headers = new Headers({
      'Content-Type': mimeType,
      'Cache-Control': 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Cross-Origin-Resource-Policy': 'same-origin',
    });
    return new Response(bytes, { status: 200, headers });
  } catch {
    return new Response('', { status: 502 });
  }
}

async function serveOptimizedImage(request, env) {
  const url = new URL(request.url);
  let imagePath;
  try {
    imagePath = decodeURIComponent(url.pathname.slice('/media/'.length));
  } catch {
    return new Response('Invalid image path.', { status: 400 });
  }

  const segments = imagePath.split('/');
  const invalidPath =
    segments[0] !== 'images' ||
    segments.length < 2 ||
    segments.some((segment) => !segment || segment === '.' || segment === '..' || !/^[A-Za-z0-9._-]+$/.test(segment)) ||
    !/\.(?:png|jpe?g|webp)$/i.test(imagePath);
  if (invalidPath) return new Response('Unsupported image path.', { status: 400 });
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed.', { status: 405 });

  const width = Number(url.searchParams.get('w') || 640);
  if (![320, 480, 640, 960, 1280, 1600].includes(width)) {
    return new Response('Unsupported image width.', { status: 400 });
  }

  const originalUrl = new URL(`/${imagePath}`, url.origin);
  const originalRequest = new Request(originalUrl.href, {
    method: request.method,
    headers: { Accept: request.headers.get('Accept') || '*/*' },
  });
  const fallback = async () => {
    const original = await env.ASSETS.fetch(originalRequest);
    const headers = new Headers(original.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
    return new Response(request.method === 'HEAD' ? null : original.body, {
      status: original.status,
      statusText: original.statusText,
      headers,
    });
  };

  try {
    const transformed = await fetch(originalUrl.href, {
      method: 'GET',
      headers: {
        Accept: request.headers.get('Accept') || 'image/avif,image/webp,image/*,*/*;q=0.8',
      },
      cf: {
        image: {
          width,
          fit: 'scale-down',
          quality: width <= 640 ? 76 : 82,
          format: 'auto',
        },
      },
    });

    const mimeType = (transformed.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
    if (!transformed.ok || !mimeType.startsWith('image/')) {
      await transformed.body?.cancel().catch(() => {});
      return fallback();
    }

    const headers = new Headers(transformed.headers);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
    return new Response(request.method === 'HEAD' ? null : transformed.body, {
      status: transformed.status,
      statusText: transformed.statusText,
      headers,
    });
  } catch {
    return fallback();
  }
}

const injectAdminHead = (response, pathname, csrfToken) => {
  const pathSegments = pathname.split('/').filter(Boolean);
  const isAdminPage = pathSegments[0] === 'admin';
  if (!isAdminPage) return response;
  return new HTMLRewriter()
    .on('head', {
      element(element) {
        element.append('<link rel="stylesheet" href="/image-display-fixes.css?v=20261111-route-scope-v1">', {
          html: true,
        });
        if (csrfToken) {
          element.append(`<meta name="sf-admin-csrf" content="${csrfToken}">`, { html: true });
        }
      },
    })
    .transform(response);
};

function injectBodyScript(response, script) {
  return new HTMLRewriter()
    .on('body', {
      element(element) {
        element.append(`<script src="${script}" defer></script>`, { html: true });
      },
    })
    .transform(response);
}

export default {
  async fetch(request, env, ctx) {
    if ((request.headers.get('via') || '').toLowerCase().includes('image-resizing')) {
      return env.ASSETS.fetch(request);
    }

    const url = new URL(request.url);

    if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.startsWith('/media/images/')) {
      return serveOptimizedImage(request, env);
    }

    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders(request),
          'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type,X-File-Name,X-CSRF-Token',
        },
      });
    }

    if (request.method === 'POST' && url.pathname === '/api/admin-login') {
      try {
        return await handleAdminLogin(request, env);
      } catch {
        return json({ error: 'Admin sign-in failed.' }, 500, request);
      }
    }

    if (request.method === 'POST' && url.pathname === '/api/admin-logout') {
      try {
        return await handleAdminLogout(request, env);
      } catch {
        return json({ error: 'Admin sign-out failed.' }, 500, request);
      }
    }

    if (request.method === 'POST' && url.pathname === '/api/resource-view') {
      try {
        return await recordResourceView(request, env);
      } catch {
        return json({ error: 'Could not record this resource view.' }, 500, request);
      }
    }

    if (request.method === 'GET' && url.pathname === '/api/resource-views') {
      try {
        return await getResourceViews(request, env);
      } catch {
        return json({ error: 'Could not load resource popularity.' }, 500, request);
      }
    }

    if (request.method === 'GET' && url.pathname === '/api/trending-resources') {
      try {
        return await getTrendingResources(request, env, ctx);
      } catch {
        return json({ error: 'Could not load trending resources.' }, 500, request);
      }
    }

    if (request.method === 'GET' && url.pathname === '/api/contact-config') {
      return json(
        { turnstileSiteKey: env.TURNSTILE_SITE_KEY || null },
        200,
        request,
        { 'Cache-Control': 'public, max-age=300' }
      );
    }

    if (request.method === 'POST' && url.pathname === '/api/upload-image') {
      try {
        return await uploadImage(request, env);
      } catch (error) {
        return json({ error: error?.message || 'Image upload failed.' }, error?.status || 500, request);
      }
    }

    if (request.method === 'POST' && url.pathname === '/api/publish-resource') {
      try {
        return await publishResource(request, env);
      } catch (error) {
        return json({ error: error?.message || 'Resource publish failed.' }, error?.status || 500, request);
      }
    }

    if (request.method === 'POST' && url.pathname === '/api/contact') {
      try {
        return await sendContactMessage(request, env);
      } catch {
        return json({ error: 'Contact message failed.' }, 500, request);
      }
    }

    if (url.pathname === '/api/tool-logo') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed.' }, 405, request, { Allow: 'POST' });
      }
      try {
        return await fetchToolLogo(request, env);
      } catch (error) {
        return json({ error: error?.message || 'Logo lookup failed.' }, 500, request);
      }
    }

    if (request.method === 'GET' && url.pathname === '/api/tool-logo-image') {
      try {
        return await fetchToolLogoImage(request, env);
      } catch {
        return new Response('', { status: 500 });
      }
    }

    const isAdminRoute = url.pathname === '/admin' || url.pathname.startsWith('/admin/');
    let adminSession = null;
    if (isAdminRoute) {
      adminSession = await verifyAdminSession(request, env);
      if (!adminSession) {
        if (url.pathname === '/admin' || url.pathname === '/admin/' || url.pathname === '/admin/index.html') {
          return adminLoginPageResponse(request, url.searchParams.get('auth') || '');
        }
        const limited = await enforceRateLimit(request, env, 'admin-auth-fail', [
          { key: 'short', limit: 10, windowSeconds: 900 },
        ]);
        if (limited) return limited;
        return new Response('Admin authentication required.', {
          status: 401,
          headers: {
            'Cache-Control': 'no-store, private',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
          },
        });
      }
    }

    let response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') || '';

    if (request.method === 'GET' && contentType.includes('text/html')) {
      response = injectAdminHead(response, url.pathname, adminSession?.csrf || '');
    }
    if (request.method === 'GET' && isAdminRoute && contentType.includes('text/html')) {
      response = injectBodyScript(response, '/admin/session-controls.js?v=20261216-sec-v1');
      response = injectBodyScript(response, '/admin/input-output-ratio-fallback.js?v=20261106-popup-theme-v1');
      response = injectBodyScript(response, '/admin/image-ratio-ui.js?v=20260909-2');
      response = injectBodyScript(response, '/admin/resource-publisher.js?v=20261216-sec-v1');
    }

    const securityHeaders = new Headers(response.headers);
    securityHeaders.set('X-Content-Type-Options', 'nosniff');
    securityHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    securityHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    securityHeaders.set('X-Frame-Options', 'DENY');
    if (isAdminRoute) {
      securityHeaders.set('Cache-Control', 'no-store, private');
      securityHeaders.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    }
    if (contentType.includes('text/html')) {
      securityHeaders.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);
    }
    if (isHttpsRequest(request)) {
      securityHeaders.set('Strict-Transport-Security', 'max-age=15552000; includeSubDomains');
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: securityHeaders,
    });
  },
};
