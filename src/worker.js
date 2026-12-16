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

const REPO_OWNER = 'anujyadav70750';
const REPO_NAME = 'skill-foundry';
const DEFAULT_BRANCH = 'main';
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_RESOURCE_BYTES = 200 * 1024;
const MAX_CONTACT_NAME = 100;
const MAX_CONTACT_EMAIL = 254;
const MAX_CONTACT_SUBJECT = 160;
const MAX_CONTACT_MESSAGE = 5000;
const TRENDING_CACHE_SECONDS = 300;
const TRENDING_STALE_SECONDS = 600;

const corsHeaders = (request) => { const origin = request.headers.get('Origin'); const allowed = origin && new URL(request.url).origin === origin ? origin : null; return allowed ? { 'Access-Control-Allow-Origin': allowed, 'Vary': 'Origin' } : {}; };
const json = (body, status = 200, request = null, extraHeaders = null) => {
  let isHttps = false;
  if (request) {
    try { isHttps = new URL(request.url).protocol === 'https:'; } catch {}
  }
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...(isHttps ? { 'Strict-Transport-Security': 'max-age=15552000' } : {}),
      ...(request ? corsHeaders(request) : {}),
      ...(extraHeaders || {}),
    },
  });
};
const safeFilename = (name) => String(name || 'image').normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'image';
const toBase64 = (bytes) => { let binary = ''; const chunk = 0x8000; for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk)); return btoa(binary); };
const githubHeaders = (token) => ({ 'Accept': 'application/vnd.github+json', 'Authorization': `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'Skill Foundry Resource Builder', 'Content-Type': 'application/json' });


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
    let policies;
    try {
      policies = await request.json();
    } catch {
      return new Response('Invalid policy.', { status: 400 });
    }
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
        if (!/^[a-z0-9_-]{1,32}$/i.test(key) || !Number.isInteger(limit) || limit < 1 || limit > 5000 ||
            !Number.isInteger(windowSeconds) || windowSeconds < 1 || windowSeconds > 86400) {
          throw new Error('Invalid rate-limit policy.');
        }
        const storageKey = 'events:' + key;
        const windowMs = windowSeconds * 1000;
        const events = (await txn.get(storageKey) || []).filter((time) => Number.isFinite(time) && time > now - windowMs);
        if (events.length >= limit) {
          retryAt = Math.max(retryAt, events[events.length - limit] + windowMs);
        }
        nextEvents.push({ storageKey, events });
      }
      if (retryAt > now) return { allowed: false, retryAfter: Math.max(1, Math.ceil((retryAt - now) / 1000)) };
      for (const item of nextEvents) {
        item.events.push(now);
        await txn.put(item.storageKey, item.events);
      }
      return { allowed: true };
    });

    return Response.json(result, {
      status: result.allowed ? 200 : 429,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
}

async function enforceRateLimit(request, env, scope, policies) {
  if (!env.RATE_LIMITER) return json({ error: 'Security protection is temporarily unavailable. Please try again later.' }, 503, request);
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return json({ error: 'The request could not be verified. Please try again.' }, 503, request);
  try {
    const id = env.RATE_LIMITER.idFromName(scope + ':' + ip);
    const stub = env.RATE_LIMITER.get(id);
    const response = await stub.fetch('https://rate-limit.internal/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policies)
    });
    const result = await response.json();
    if (!response.ok || result?.allowed !== true) return json({ error: 'Too many requests. Please wait before trying again.' }, 429, request);
    return null;
  } catch {
    return json({ error: 'Security protection is temporarily unavailable. Please try again later.' }, 503, request);
  }
}

function detectImageType(bytes) {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47 &&
      bytes[4] === 0x0D && bytes[5] === 0x0A && bytes[6] === 0x1A && bytes[7] === 0x0A) return { mimeType: 'image/png', extension: 'png' };
  if (bytes.length >= 3 && bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return { mimeType: 'image/jpeg', extension: 'jpg' };
  if (bytes.length >= 12 && String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF' &&
      String.fromCharCode(...bytes.subarray(8, 12)) === 'WEBP') return { mimeType: 'image/webp', extension: 'webp' };
  return null;
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'sha256-nluC61ZBzwiOSNT9o4/K1d2R0HMVqTvGn4gbmHPKm7U=' 'sha256-Psw1Q+P011w0KM4wShCfQ1Pwt2e0GRLSAzuLSgD1iKg=' 'sha256-X+aM/+LwHn1i3tqDqJga+puTauqztRZhkC/xyjnLglI=' 'sha256-R2cC8LFU4JePYfbHlM/7zJPANfB+zoFR+4txnClvSpA=' 'sha256-AfXrUVuyt3+i9tQXNI7HLkOCU65WWoz+5IfdEATjubE=' 'sha256-PnIsEutIN9L5j7t0xtRGCzfL1gUgYCh8/GaqY327AjA=' 'sha256-l4Sf7cG2UzgASalutXfQ9CCx93NThN6ObmXXPf8KUf4=' 'sha256-OQhxcgQpoOVc6UWD36WS2QWL7EhlD+oC6H3ifu32dDU=' 'sha256-DgxkLgL+CtdzvMVYiAnbkJ0Zn8qMh9zfkPaq3YjQvmk=' 'sha256-3lc2FZUVhCKwd+eShZa9xOfqgHJoINKE8QTBYYlr7lc=' 'sha256-9djGPfI6e3COkBkcVliT4VeyPtC9gz6rYjvDpnHbrjE=' 'sha256-KHKfSvb04F6+MCD7qGAh/CbXlfvfPD+sUP0BMlhy9/I=' 'sha256-J2bGzfFyMiKSYfAab3s0dyCQglLAM6+XSpg+xVXDato=' 'sha256-27tMhq6cN/cV+lYPXJKp+PWZHfO560QskltWc2zKG6g=' https://www.instagram.com https://platform.instagram.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https: blob:",
  "frame-src 'self' https://www.instagram.com https://instagram.com https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.tiktok.com https://drive.google.com",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ');

async function timingSafeStringEqual(a, b) {
  const encoder = new TextEncoder();
  const [digestA, digestB] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(String(a ?? ''))),
    crypto.subtle.digest('SHA-256', encoder.encode(String(b ?? '')))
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

function safePublicHttpUrl(raw) {
  if (String(raw || '').length > 2048) return null;
  let target;
  try { target = new URL(String(raw || '')); } catch { return null; }
  if (!['http:', 'https:'].includes(target.protocol) || target.username || target.password) return null;
  const host = target.hostname.toLowerCase().replace(/\.$/, '');
  if (!host || host.length > 253 || !host.includes('.') || host.includes(':') || !/^[a-z0-9.-]+$/.test(host) || host.startsWith('.') || host.includes('..')) return null;
  if (/^(?:\d+|0x[0-9a-f]+)(?:\.(?:\d+|0x[0-9a-f]+)){0,3}$/i.test(host)) return null;
  if (/(^|\.)(localhost|local|internal|lan|home|corp|test|invalid|example|onion|localdomain)$/.test(host)) return null;
  if (target.port && !((target.protocol === 'http:' && target.port === '80') || (target.protocol === 'https:' && target.port === '443'))) return null;
  target.hash = '';
  return target;
}

async function fetchPublicUrl(raw, options = {}, maxRedirects = 4) {
  let target = safePublicHttpUrl(raw);
  if (!target) throw new Error('Only public HTTP or HTTPS websites can be checked.');
  for (let attempt = 0; attempt <= maxRedirects; attempt++) {
    const response = await fetch(target.href, { ...options, redirect: 'manual', signal: options.signal || AbortSignal.timeout(8000) });
    if (![301, 302, 303, 307, 308].includes(response.status)) return { response, url: target.href };
    const location = response.headers.get('Location');
    await response.body?.cancel().catch(() => {});
    if (!location || attempt === maxRedirects) throw new Error('The external website redirected too many times.');
    const next = safePublicHttpUrl(new URL(location, target).href);
    if (!next || (target.protocol === 'https:' && next.protocol !== 'https:')) throw new Error('The external website redirected to an unsupported destination.');
    target = next;
  }
  throw new Error('The external website could not be reached safely.');
}

async function readImage(request) {
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > MAX_IMAGE_BYTES + 256 * 1024) throw Object.assign(new Error('Image is too large. Maximum size is 8 MB.'), { status: 413 });
  const contentType = request.headers.get('Content-Type') || '';
  const isMultipart = contentType.toLowerCase().startsWith('multipart/form-data');
  const bytes = await readBoundedStream(request.body, MAX_IMAGE_BYTES + (isMultipart ? 256 * 1024 : 0), 'Image upload is too large.');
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

  const detected = detectImageType(fileBytes);
  if (!detected) throw Object.assign(new Error('Use a valid PNG, JPEG or WebP image.'), { status: 415 });
  if (declaredMime && !['multipart/form-data', detected.mimeType].includes(declaredMime) &&
      !(detected.mimeType === 'image/jpeg' && declaredMime === 'image/jpg')) {
    throw Object.assign(new Error('The image file type does not match its contents.'), { status: 415 });
  }
  if (fileBytes.byteLength > MAX_IMAGE_BYTES) throw Object.assign(new Error('Image is too large. Maximum size is 8 MB.'), { status: 413 });
  return { bytes: fileBytes, fileName, mimeType: detected.mimeType, extension: detected.extension };
}
async function uploadImage(request, env) { if (!(await isAdminApiRequest(request, env))) return json({ error: 'Image uploads are available only from the admin builder.' }, 403, request); const limited = await enforceRateLimit(request, env, 'admin-upload', [{ key: 'hour', limit: 30, windowSeconds: 3600 }]); if (limited) return limited; if (!env.GITHUB_TOKEN) return json({ error: 'GitHub upload is not configured. Add the GITHUB_TOKEN secret in Cloudflare.' }, 503, request); const { bytes, fileName, extension } = await readImage(request); const filename = `${safeFilename(fileName.replace(/\.[^.]+$/, ''))}-${Date.now()}.${extension}`; const path = `public/images/${filename}`; const response = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`, { method: 'PUT', headers: githubHeaders(env.GITHUB_TOKEN), body: JSON.stringify({ message: `Add resource image ${filename}`, content: toBase64(bytes), branch: DEFAULT_BRANCH, committer: { name: 'Skill Foundry Resource Builder', email: '41898282+github-actions[bot]@users.noreply.github.com' } }) }); const result = await response.json().catch(() => ({})); if (!response.ok) return json({ error: result.message || `GitHub rejected the image upload (${response.status}).` }, response.status, request); return json({ path: `/images/${filename}`, name: filename }, 200, request); }
const isSameOriginAdminRequest = (request) => { const origin = request.headers.get('Origin'); const referer = request.headers.get('Referer'); const requestOrigin = new URL(request.url).origin; if (origin !== requestOrigin || !referer) return false; try { return new URL(referer).origin === requestOrigin && new URL(referer).pathname.startsWith('/admin'); } catch { return false; } };
const isSameOriginAdminGetRequest = (request) => { const requestOrigin = new URL(request.url).origin; const secFetchSite = request.headers.get('Sec-Fetch-Site'); if (secFetchSite && secFetchSite !== 'same-origin') return false; const referer = request.headers.get('Referer'); if (!referer) return secFetchSite === 'same-origin'; try { return new URL(referer).origin === requestOrigin && new URL(referer).pathname.startsWith('/admin'); } catch { return false; } };
const hasAdminBasicAuth = async (request, env) => { if (!env.ADMIN_PASSWORD) return false; const authorization = request.headers.get('Authorization') || ''; const match = authorization.match(/^Basic\s+(.+)$/i); if (!match) return false; try { const decoded = atob(match[1]); const separator = decoded.indexOf(':'); if (separator < 0) return false; const username = decoded.slice(0, separator); const password = decoded.slice(separator + 1); const [userOk, passOk] = await Promise.all([timingSafeStringEqual(username, 'admin'), timingSafeStringEqual(password, env.ADMIN_PASSWORD)]); return userOk && passOk; } catch { return false; } };
const adminUnauthorized = (request = null) => {
  let isHttps = false;
  if (request) {
    try { isHttps = new URL(request.url).protocol === 'https:'; } catch {}
  }
  return new Response('Admin authentication required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Skill Foundry Admin", charset="UTF-8"',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...(isHttps ? { 'Strict-Transport-Security': 'max-age=15552000' } : {}),
    },
  });
};
const isAdminApiRequest = async (request, env) => (await hasAdminBasicAuth(request, env)) && isSameOriginAdminRequest(request) && request.headers.get('Sec-Fetch-Site') === 'same-origin' && request.headers.get('Sec-Fetch-Mode') === 'cors';
const isSameOriginRequest = (request) => { const origin = request.headers.get('Origin'); const requestOrigin = new URL(request.url).origin; if (origin) return origin === requestOrigin; const referer = request.headers.get('Referer'); if (!referer) return false; try { return new URL(referer).origin === requestOrigin; } catch { return false; } };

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
      db.prepare(
        'CREATE INDEX IF NOT EXISTS idx_resource_view_daily_date ON resource_view_daily (view_date, slug)'
      ),
    ]);
    resourceViewDailyReady = true;
  } catch (error) {
    resourceViewDailyReady = false;
    throw error;
  }
}

export async function recordResourceView(request, env, now = new Date()) {
  if (!isSameOriginRequest(request)) return json({ error: 'Resource views must come from the Skill Foundry website.' }, 403, request);
  if (!env.DB) return json({ error: 'Resource analytics are not connected yet.' }, 503, request);
  let body;
  try { body = await readJsonLimited(request, 2048); } catch (error) { return json({ error: error?.message || 'Invalid view request.' }, error?.status || 400, request); }
  const slug = String(body?.slug || '').trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return json({ error: 'Invalid resource slug.' }, 400, request);
  if (!PUBLISHED_RESOURCE_SLUGS.has(slug)) return json({ error: 'Resource not found.' }, 404, request);
  const limited = await enforceRateLimit(request, env, 'resource-view', [{ key: 'hour', limit: 240, windowSeconds: 3600 }, { key: 'day', limit: 2000, windowSeconds: 86400 }]);
  if (limited) return limited;
  await ensureResourceViewDailyTable(env.DB);
  const viewDate = formatUtcDate(now);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO resource_views (slug, views, updated_at) VALUES (?1, 1, unixepoch()) ON CONFLICT(slug) DO UPDATE SET views = views + 1, updated_at = unixepoch()').bind(slug),
    env.DB.prepare('INSERT INTO resource_view_daily (slug, view_date, views) VALUES (?1, ?2, 1) ON CONFLICT(slug, view_date) DO UPDATE SET views = views + 1').bind(slug, viewDate)
  ]);

  // A new view can change the homepage ranking immediately. Invalidate every
  // supported limit so no cached ranking continues to show the previous result.
  const edgeCache = typeof caches !== 'undefined' && caches?.default ? caches.default : null;
  if (edgeCache) {
    await Promise.all(
      Array.from({ length: MAX_TRENDING_LIMIT }, (_, index) =>
        edgeCache
          .delete(new Request(`https://trending.internal/api/trending-resources?limit=${index + 1}`))
          .catch(() => false)
      )
    );
  }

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
  const result = await env.DB.prepare('SELECT slug, views FROM resource_views WHERE slug IN (' + placeholders + ')').bind(...slugs).all();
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
  // Trending is a live activity feed. Avoid edge/browser caching so a newly
  // recorded visit is visible on the next homepage/library fetch or refresh.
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
          'AND slug IN (' + slugPlaceholders + ') ' +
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
const disposableEmailDomains = new Set(['10minutemail.com','10minutemail.net','guerrillamail.com','guerrillamail.net','mailinator.com','maildrop.cc','tempmail.com','temp-mail.org','throwawaymail.com','yopmail.com','yopmail.fr','getnada.com','dispostable.com','trashmail.com','fakeinbox.com','sharklasers.com','grr.la','emailondeck.com','mohmal.com','mintemail.com','mytemp.email','33mail.com','inboxkitten.com','mailnesia.com','tempr.email','discard.email','mailcatch.com','spamgourmet.com']);
async function sendContactMessage(request, env) { if (!isSameOriginRequest(request)) return json({ error: 'Contact requests must come from the Skill Foundry website.' }, 403, request); const limited = await enforceRateLimit(request, env, 'contact', [{ key: 'short', limit: 5, windowSeconds: 900 }, { key: 'day', limit: 20, windowSeconds: 86400 }]); if (limited) return limited; if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL || !env.CONTACT_FROM_EMAIL) return json({ error: 'Contact email delivery is not configured yet.' }, 503, request); let body; try { body = await readJsonLimited(request, 8192); } catch (error) { return json({ error: error?.message || 'Invalid contact request.' }, error?.status || 400, request); } const name = String(body?.name || '').trim(); const email = String(body?.email || '').trim().toLowerCase(); const subject = String(body?.subject || '').trim(); const message = String(body?.message || '').trim(); const honeypot = String(body?.website || '').trim(); if (honeypot) return json({ ok: true }, 200, request); if (!name || name.length > MAX_CONTACT_NAME) return json({ error: 'Please enter a valid name.' }, 400, request); if (!email || email.length > MAX_CONTACT_EMAIL || !validEmail(email)) return json({ error: 'Please enter a valid email address.' }, 400, request); if (disposableEmailDomains.has(email.split('@')[1])) return json({ error: 'Please use a regular email address. Temporary email services are not accepted.' }, 400, request); if (!subject || subject.length > MAX_CONTACT_SUBJECT) return json({ error: 'Please enter a subject.' }, 400, request); if (!message || message.length > MAX_CONTACT_MESSAGE) return json({ error: 'Please enter a message of up to 5,000 characters.' }, 400, request); const text = ['New message from the Skill Foundry contact form', '', `Name: ${name}`, `Email: ${email}`, `Subject: ${subject}`, '', message].join('\n'); const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: env.CONTACT_FROM_EMAIL, to: [env.CONTACT_EMAIL], reply_to: email, subject: `[Skill Foundry Contact] ${subject}`, text }), signal: AbortSignal.timeout(10000) }); if (!response.ok) return json({ error: 'We could not send your message right now. Please try again later.' }, 502, request); return json({ ok: true }, 200, request); }
function parseFrontmatterScalar(yaml, key) {
  const match = yaml.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!match) return '';
  let raw = match[1].trim();
  if (!raw || raw === 'null' || raw === '~') return '';
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    try {
      return raw.startsWith('"') ? JSON.parse(raw) : raw.slice(1, -1);
    } catch {
      return raw.slice(1, -1);
    }
  }
  return raw;
}
function validatePublishedResourceFrontmatter(content) {
  const match = String(content || '').match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n?/);
  if (!match) return 'Resource content is missing valid YAML frontmatter.';
  const yaml = match[1];
  const title = parseFrontmatterScalar(yaml, 'title').trim();
  const authorId = parseFrontmatterScalar(yaml, 'authorId').trim();
  const description = parseFrontmatterScalar(yaml, 'description').trim();
  const category = parseFrontmatterScalar(yaml, 'category').trim();
  const date = parseFrontmatterScalar(yaml, 'date').trim();
  if (!title) return 'Resource frontmatter must include a non-empty title.';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(authorId)) return 'Resource frontmatter must include a valid authorId.';
  if (!description) return 'Resource frontmatter must include a non-empty description.';
  if (!category) return 'Resource frontmatter must include a non-empty category.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return 'Resource frontmatter must include a valid YYYY-MM-DD date.';
  return null;
}
async function publishResource(request, env) { if (!(await isAdminApiRequest(request, env))) return json({ error: 'Publishing is available only from the admin builder.' }, 403, request); const limited = await enforceRateLimit(request, env, 'admin-publish', [{ key: 'hour', limit: 20, windowSeconds: 3600 }]); if (limited) return limited; if (!env.GITHUB_TOKEN) return json({ error: 'GitHub publishing is not configured. Add the GITHUB_TOKEN secret in Cloudflare.' }, 503, request); let body; try { body = await readJsonLimited(request, MAX_RESOURCE_BYTES + 8192); } catch (error) { return json({ error: error?.message || 'Invalid publish request.' }, error?.status || 400, request); } const slug = String(body?.slug || '').trim(); const content = String(body?.content || ''); if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return json({ error: 'Invalid resource slug.' }, 400, request); const frontmatterError = validatePublishedResourceFrontmatter(content); if (frontmatterError) return json({ error: frontmatterError }, 400, request); if (new TextEncoder().encode(content).byteLength > MAX_RESOURCE_BYTES) return json({ error: 'Resource content is too large.' }, 413, request); const path = `src/content/resources/${slug}.md`; const endpoint = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`; const existing = await fetch(`${endpoint}?ref=${DEFAULT_BRANCH}`, { headers: githubHeaders(env.GITHUB_TOKEN) }); if (existing.ok) return json({ error: `A resource with the slug \"${slug}\" already exists. Choose a different slug.` }, 409, request); if (existing.status !== 404) { const result = await existing.json().catch(() => ({})); return json({ error: result.message || `Could not check the resource path (${existing.status}).` }, existing.status, request); } const response = await fetch(endpoint, { method: 'PUT', headers: githubHeaders(env.GITHUB_TOKEN), body: JSON.stringify({ message: `Publish resource ${slug}`, content: toBase64(new TextEncoder().encode(content)), branch: DEFAULT_BRANCH, committer: { name: 'Skill Foundry Resource Builder', email: '41898282+github-actions[bot]@users.noreply.github.com' } }) }); const result = await response.json().catch(() => ({})); if (!response.ok) return json({ error: result.message || `GitHub rejected the resource publish (${response.status}).` }, response.status, request); return json({ path, slug, url: `/resources/${slug}/` }, 201, request); }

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
  const parseIconLinks = (html, baseUrl) => {
    const found = [];
    const tagRe = /<link\b[^>]*>/gi;
    let match;
    while ((match = tagRe.exec(html))) {
      const tag = match[0];
      const rel = (tag.match(/\brel\s*=\s*["']([^"']+)["']/i)?.[1] || '').toLowerCase();
      const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
      if (!href || !/(^|\s)(icon|shortcut|apple-touch-icon|mask-icon)(\s|$)/i.test(rel)) continue;
      const type = tag.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1] || '';
      const sizes = tag.match(/\bsizes\s*=\s*["']([^"']+)["']/i)?.[1] || '';
      const size = Math.max(0, ...sizes.split(/\s+/).map((x) => {
        const m = x.match(/(\d+)x(\d+)/i);
        return m ? Number(m[1]) : 0;
      }));
      try {
        const iconUrl = safePublicHttpUrl(new URL(href, baseUrl).href);
        if (iconUrl) found.push({ href: iconUrl.href, rel, type, size });
      } catch {}
    }
    return found;
  };

  try {
    const landingResult = await fetchPublicUrl(target.href, {
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Fetcher' }
    });
    const landing = landingResult.response;
    const landingUrl = landingResult.url;
    const resolvedOrigin = new URL(landingUrl).origin;
    const htmlType = landing.headers.get('content-type') || '';
    if (landing.ok && htmlType.toLowerCase().includes('text/html')) {
      const htmlBytes = await readBoundedStream(landing.body, 512 * 1024, 'External website response is too large.');
      const html = new TextDecoder().decode(htmlBytes);
      const links = parseIconLinks(html, landingUrl);
      const manifestHref =
        html.match(/<link\b[^>]*\brel\s*=\s*["'](?:manifest|web-app-manifest)["'][^>]*\bhref\s*=\s*["']([^"']+)["']/i)?.[1] ||
        html.match(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*\brel\s*=\s*["'](?:manifest|web-app-manifest)["']/i)?.[1];

      if (manifestHref) {
        try {
          const manifestUrl = safePublicHttpUrl(new URL(manifestHref, landingUrl).href);
          if (manifestUrl) {
            const manifestResult = await fetchPublicUrl(manifestUrl.href, {
              headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Fetcher' }
            });
            const manifestType = manifestResult.response.headers.get('content-type') || '';
            if (manifestResult.response.ok && (manifestType.includes('json') || manifestType.includes('manifest'))) {
              const manifestBytes = await readBoundedStream(manifestResult.response.body, 256 * 1024, 'External manifest is too large.');
              const manifest = JSON.parse(new TextDecoder().decode(manifestBytes));
              for (const icon of Array.isArray(manifest.icons) ? manifest.icons : []) {
                if (!icon?.src) continue;
                const iconUrl = safePublicHttpUrl(new URL(icon.src, manifestResult.url).href);
                if (!iconUrl) continue;
                const size = Math.max(0, ...String(icon.sizes || '').split(/\s+/).map((x) => {
                  const m = x.match(/(\d+)x(\d+)/i);
                  return m ? Number(m[1]) : 0;
                }));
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
    }
    return safePublicHttpUrl(resolvedOrigin + '/favicon.ico')?.href || fallback;
  } catch {
    return fallback;
  }
};

async function fetchToolLogo(request, env) {
  if (!(await hasAdminBasicAuth(request, env)) || !isSameOriginAdminGetRequest(request)) {
    return json({ error: 'Tool logo lookups are available only from the admin builder.' }, 403, request);
  }
  const url = new URL(request.url).searchParams.get('url');
  if (!url) return json({ error: 'Tool website URL is required.' }, 400, request);
  if (!safePublicHttpUrl(url)) return json({ error: 'Enter a valid public website URL.' }, 400, request);
  const logoUrl = await getToolIconUrl(url);
  return logoUrl ? json({ logoUrl }, 200, request) : json({ error: 'Could not resolve the tool logo.' }, 404, request);
}

async function fetchToolLogoImage(request, env) {
  if (!(await hasAdminBasicAuth(request, env)) || !isSameOriginAdminGetRequest(request)) {
    return new Response('Forbidden.', { status: 403, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  }
  const url = new URL(request.url).searchParams.get('url');
  if (!url) return new Response('Tool website URL is required.', { status: 400 });
  if (!safePublicHttpUrl(url)) return new Response('Enter a valid public website URL.', { status: 400 });
  const logoUrl = await getToolIconUrl(url);
  if (!logoUrl || !safePublicHttpUrl(logoUrl)) return new Response('', { status: 404 });
  try {
    const result = await fetchPublicUrl(logoUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 Skill Foundry Logo Proxy' }
    });
    const response = result.response;
    const mimeType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const allowedTypes = new Set([
      'image/png', 'image/jpeg', 'image/webp', 'image/gif',
      'image/x-icon', 'image/vnd.microsoft.icon'
    ]);
    if (!response.ok || !allowedTypes.has(mimeType)) {
      await response.body?.cancel().catch(() => {});
      return new Response('', { status: 404 });
    }
    const bytes = await readBoundedStream(response.body, 1024 * 1024, 'Logo image is too large.');
    const headers = new Headers({
      'Content-Type': mimeType,
      'Cache-Control': 'private, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Cross-Origin-Resource-Policy': 'same-origin'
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
  const invalidPath = segments[0] !== 'images' ||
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
    headers: { Accept: request.headers.get('Accept') || '*/*' }
  });
  const fallback = async () => {
    const original = await env.ASSETS.fetch(originalRequest);
    const headers = new Headers(original.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
    return new Response(request.method === 'HEAD' ? null : original.body, {
      status: original.status,
      statusText: original.statusText,
      headers
    });
  };

  try {
    const transformed = await fetch(originalUrl.href, {
      method: 'GET',
      headers: {
        Accept: request.headers.get('Accept') || 'image/avif,image/webp,image/*,*/*;q=0.8'
      },
      cf: {
        image: {
          width,
          fit: 'scale-down',
          quality: width <= 640 ? 76 : 82,
          format: 'auto'
        }
      }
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
      headers
    });
  } catch {
    return fallback();
  }
}

const injectHeadCss = (response, pathname) => {
  const pathSegments = pathname.split('/').filter(Boolean);
  const isAdminPage = pathSegments[0] === 'admin';
  if (!isAdminPage) return response;
  return new HTMLRewriter().on('head', { element(element) {
    element.append('<link rel="stylesheet" href="/image-display-fixes.css?v=20261111-route-scope-v1">', { html: true });
  } }).transform(response);
};
export default { async fetch(request, env, ctx) { if ((request.headers.get('via') || '').toLowerCase().includes('image-resizing')) return env.ASSETS.fetch(request); const url = new URL(request.url); if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.startsWith('/media/images/')) return serveOptimizedImage(request, env); if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) return new Response(null, { status: 204, headers: { ...corsHeaders(request), 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,X-File-Name' } }); if (request.method === 'POST' && url.pathname === '/api/resource-view') { try { return await recordResourceView(request, env); } catch (error) { return json({ error: 'Could not record this resource view.' }, 500, request); } } if (request.method === 'GET' && url.pathname === '/api/resource-views') { try { return await getResourceViews(request, env); } catch (error) { return json({ error: 'Could not load resource popularity.' }, 500, request); } } if (request.method === 'GET' && url.pathname === '/api/trending-resources') { try { return await getTrendingResources(request, env, ctx); } catch (error) { return json({ error: 'Could not load trending resources.' }, 500, request); } } if (request.method === 'POST' && url.pathname === '/api/upload-image') { try { return await uploadImage(request, env); } catch (error) { return json({ error: error?.message || 'Image upload failed.' }, error?.status || 500, request); } } if (request.method === 'POST' && url.pathname === '/api/publish-resource') { try { return await publishResource(request, env); } catch (error) { return json({ error: error?.message || 'Resource publish failed.' }, error?.status || 500, request); } } if (request.method === 'POST' && url.pathname === '/api/contact') { try { return await sendContactMessage(request, env); } catch (error) { return json({ error: 'Contact message failed.' }, 500, request); } } if (request.method === 'GET' && url.pathname === '/api/tool-logo') { const limited = await enforceRateLimit(request, env, 'tool-logo', [{ key: 'hour', limit: 60, windowSeconds: 3600 }]); if (limited) return limited; try { return await fetchToolLogo(request, env); } catch (error) { return json({ error: error?.message || 'Logo lookup failed.' }, 500, request); } } if (request.method === 'GET' && url.pathname === '/api/tool-logo-image') { const limited = await enforceRateLimit(request, env, 'tool-logo-image', [{ key: 'hour', limit: 60, windowSeconds: 3600 }]); if (limited) return limited; try { return await fetchToolLogoImage(request, env); } catch (error) { return new Response('', { status: 500 }); } } const isAdminPage = url.pathname === '/admin' || url.pathname.startsWith('/admin/'); if (isAdminPage && !(await hasAdminBasicAuth(request, env))) { const limited = await enforceRateLimit(request, env, 'admin-login', [{ key: 'attempts', limit: 10, windowSeconds: 900 }]); if (limited) return limited; return adminUnauthorized(request); } let response = await env.ASSETS.fetch(request); const contentType = response.headers.get('content-type') || ''; if (request.method === 'GET' && contentType.includes('text/html')) response = injectHeadCss(response, url.pathname); if (request.method === 'GET' && isAdminPage && contentType.includes('text/html')) { response = injectBodyScript(response, '/admin/input-output-ratio-fallback.js?v=20261106-popup-theme-v1'); response = injectBodyScript(response, '/admin/image-ratio-ui.js?v=20260909-2'); response = injectBodyScript(response, '/admin/resource-publisher.js?v=20261216-1'); }
    const securityHeaders = new Headers(response.headers);
    securityHeaders.set('X-Content-Type-Options', 'nosniff');
    securityHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    securityHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    securityHeaders.set('X-Frame-Options', 'DENY');
    if (contentType.includes('text/html')) {
      securityHeaders.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);
    }
    if (url.protocol === 'https:') securityHeaders.set('Strict-Transport-Security', 'max-age=15552000');
    response = new Response(response.body, { status: response.status, statusText: response.statusText, headers: securityHeaders });
    return response; } };
function injectBodyScript(response, script) { return new HTMLRewriter().on('body', { element(element) { element.append(`<script src="${script}" defer></script>`, { html: true }); } }).transform(response); }
