import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import {
  MAX_TRENDING_LIMIT,
  MAX_TRENDING_SLUGS_LIMIT,
  TRENDING_SLUG_RE,
  TRENDING_WINDOW_DAYS,
  clampTrendingLimit,
  formatUtcDate,
  getTrendingDateWindows,
  parseValidSlugsParam,
  rankTrendingEntries,
} from './src/lib/trending-ranking.js';
import { generateOgImages } from './scripts/generate-og-images.mjs';

function collectPublishedResourceSlugs(rootDir) {
  const resourcesDir = path.join(rootDir, 'src', 'content', 'resources');
  if (!fs.existsSync(resourcesDir)) return [];
  const slugs = [];
  for (const entry of fs.readdirSync(resourcesDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(resourcesDir, entry.name), 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const fm = fmMatch ? fmMatch[1] : '';
    if (/^\s*draft\s*:\s*true\b/im.test(fm)) continue;
    const slugMatch = fm.match(/^\s*slug\s*:\s*['"]?([a-z0-9-]+)['"]?\s*$/im);
    const slug = (slugMatch?.[1] || entry.name.replace(/\.md$/i, '')).trim();
    if (slug && TRENDING_SLUG_RE.test(slug)) slugs.push(slug);
  }
  return Array.from(new Set(slugs)).sort();
}

function generateSocialShareCards() {
  return {
    name: 'generate-social-share-cards',
    hooks: {
      'astro:config:done': async () => {
        const rootDir = process.cwd();
        const slugs = collectPublishedResourceSlugs(rootDir);
        const slugsModule = [
          '// Auto-generated from non-draft src/content/resources/*.md during Astro build.',
          'export const PUBLISHED_RESOURCE_SLUGS = new Set([',
          ...slugs.map((slug) => `  '${slug}',`),
          ']);',
          '',
        ].join('\n');
        fs.writeFileSync(path.join(rootDir, 'src', 'lib', 'published-slugs.js'), slugsModule, 'utf8');
        await generateOgImages({ rootDir });
      },
    },
  };
}

function fixDynamicRouteFilenames() {
  return {
    name: 'fix-dynamic-route-filenames',
    hooks: {
      'astro:build:ssr': () => {
        const targetDir = path.join(process.cwd(), 'dist', 'pages', 'resources');
        if (fs.existsSync(targetDir)) {
          const files = fs.readdirSync(targetDir);
          for (const file of files) {
            if (file.includes('%5b') || file.includes('%5d') || file.includes('_slug_')) {
              const decoded = decodeURIComponent(file).replace(/_slug_/g, '[slug]');
              const srcPath = path.join(targetDir, file);
              const destPath = path.join(targetDir, decoded);
              if (srcPath !== destPath && !fs.existsSync(destPath)) {
                if (fs.statSync(srcPath).isDirectory()) {
                  fs.cpSync(srcPath, destPath, { recursive: true });
                } else {
                  fs.copyFileSync(srcPath, destPath);
                }
              }
            }
          }
        }
      }
    }
  };
}

function injectFooterStyles() {
  const sharedStylesheets = [
    '<link rel="stylesheet" href="/footer-overrides.css?v=20261105-footer-v7">',
    '<link rel="stylesheet" href="/site-icon-accent.css?v=20261112-neutral-icons-v4">',
    '<link rel="stylesheet" href="/site-page-consistency.css?v=20261111-filter-menu-v3">'
  ];
  const getStylesheetsForPath = (pathname, includeWorkerCss = false) => {
    const cleanPath = pathname.split('?')[0];
    const pathSegments = cleanPath.split('/').filter(Boolean);
    const isAdminPage = pathSegments[0] === 'admin';

    const list = [...sharedStylesheets];

    if (includeWorkerCss && isAdminPage) {
      list.push('<link rel="stylesheet" href="/image-display-fixes.css?v=20261111-route-scope-v1">');
    }
    return list;
  };

  const injectLinks = (html, stylesheets) => {
    if (html.includes('sf-redesign-root')) {
      return html;
    }
    let updated = html;
    for (const stylesheet of stylesheets) {
      const href = stylesheet.match(/href="([^"]+)"/)?.[1];
      if (href && !updated.includes(href.split('?')[0])) {
        updated = updated.replace('</head>', `    ${stylesheet}\n  </head>`);
      }
    }
    return updated;
  };

  return {
    name: 'inject-page-styles',
    hooks: {
      'astro:server:setup': ({ server }) => {
        if (server.httpServer) {
          server.httpServer.on('upgrade', (req, socket) => {
            if (server.config.server.hmr === false || server.config.server.ws === false) {
              socket.write('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
              socket.destroy();
            }
          });
        }

        const viteClientStub = `const sheetsMap = new Map();
if (typeof document !== 'undefined') {
  document.querySelectorAll('style[data-vite-dev-id]').forEach((el) => {
    sheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
}
export function updateStyle(id, content) {
  if (typeof document === 'undefined') return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {}
  };
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return \`\${pathname}?\${queryToInject}\${search ? '&' + search.slice(1) : ''}\${hash || ''}\`;
}
export class ErrorOverlay extends HTMLElement {}
`;

        const devResourceViews = new Map();
        const devDailyViews = new Map();

        server.middlewares.use(async (req, res, next) => {
          const url = req.url || '/';
          if (url === '/@vite/client' || url.startsWith('/@vite/client?')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(viteClientStub);
            return;
          }
          if (url.startsWith('/media/images/')) {
            req.url = url.replace(/^\/media\/images\//, '/images/').split('?')[0];
            return next();
          }

          if (url.startsWith('/api/resource-views') && req.method === 'GET') {
            const parsedUrl = new URL(url, 'http://localhost:3000');
            const rawSlugs = parsedUrl.searchParams.get('slugs') || '';
            const slugs = parseValidSlugsParam(rawSlugs, MAX_TRENDING_SLUGS_LIMIT, 6000);
            let remoteViews = {};
            if (slugs.length > 0) {
              try {
                const upstream = await fetch(
                  `https://hub.skillfoundry-web.workers.dev/api/resource-views?slugs=${encodeURIComponent(slugs.join(','))}`,
                  { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(4000) }
                );
                if (upstream.ok) {
                  const data = await upstream.json();
                  if (data && data.views && typeof data.views === 'object') {
                    remoteViews = data.views;
                  }
                }
              } catch {
                // Fallback to local dev view counts if offline
              }
            }
            const views = {};
            for (const slug of slugs) {
              views[slug] = (Number(remoteViews[slug]) || 0) + (Number(devResourceViews.get(slug)) || 0);
            }
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(JSON.stringify({ views }));
            return;
          }

          if (url.startsWith('/api/trending-resources') && req.method === 'GET') {
            const parsedUrl = new URL(url, 'http://localhost:3000');
            const rawSlugsParam = parsedUrl.searchParams.get('slugs');
            const hasSlugsFilter = rawSlugsParam !== null;
            const filteredSlugs = hasSlugsFilter
              ? parseValidSlugsParam(rawSlugsParam, MAX_TRENDING_SLUGS_LIMIT, 6000)
              : [];
            const filteredSet = hasSlugsFilter ? new Set(filteredSlugs) : null;
            const maxLimit = hasSlugsFilter ? MAX_TRENDING_SLUGS_LIMIT : MAX_TRENDING_LIMIT;
            const fallbackLimit = hasSlugsFilter ? Math.max(1, filteredSlugs.length || 1) : undefined;
            const limit = clampTrendingLimit(parsedUrl.searchParams.get('limit'), fallbackLimit, maxLimit);
            const now = new Date();
            const period = getTrendingDateWindows(now, TRENDING_WINDOW_DAYS);
            const merged = new Map();

            if (!hasSlugsFilter || filteredSlugs.length > 0) {
              try {
                const upstreamUrl = hasSlugsFilter
                  ? `https://hub.skillfoundry-web.workers.dev/api/trending-resources?limit=${Math.min(MAX_TRENDING_SLUGS_LIMIT, Math.max(limit, MAX_TRENDING_LIMIT))}&slugs=${encodeURIComponent(filteredSlugs.join(','))}`
                  : `https://hub.skillfoundry-web.workers.dev/api/trending-resources?limit=${limit}`;
                const upstream = await fetch(upstreamUrl, {
                  headers: { Accept: 'application/json' },
                  signal: AbortSignal.timeout(4000),
                });
                if (upstream.ok) {
                  const data = await upstream.json();
                  if (Array.isArray(data?.items)) {
                    for (const item of data.items) {
                      const slug = String(item?.slug || '').trim();
                      if (!TRENDING_SLUG_RE.test(slug)) continue;
                      if (filteredSet && !filteredSet.has(slug)) continue;
                      merged.set(slug, {
                        slug,
                        recentViews: Math.max(0, Math.floor(Number(item?.recentViews) || 0)),
                        previousViews: Math.max(0, Math.floor(Number(item?.previousViews) || 0)),
                      });
                    }
                  }
                }
              } catch {
                // Use local dev daily counts if upstream is not yet deployed or offline
              }

              for (const [slug, dateMap] of devDailyViews.entries()) {
                if (filteredSet && !filteredSet.has(slug)) continue;
                let entry = merged.get(slug);
                if (!entry) {
                  entry = { slug, recentViews: 0, previousViews: 0 };
                  merged.set(slug, entry);
                }
                for (const [viewDate, count] of dateMap.entries()) {
                  if (viewDate >= period.recentStart && viewDate <= period.recentEnd) {
                    entry.recentViews += count;
                  } else if (viewDate >= period.previousStart && viewDate <= period.previousEnd) {
                    entry.previousViews += count;
                  }
                }
              }
            }

            const items = rankTrendingEntries(Array.from(merged.values()), limit, maxLimit);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(
              JSON.stringify({
                items,
                windowDays: period.windowDays,
                period: {
                  recentStart: period.recentStart,
                  recentEnd: period.recentEnd,
                  previousStart: period.previousStart,
                  previousEnd: period.previousEnd,
                },
                generatedAt: now.toISOString(),
              })
            );
            return;
          }

          if (url === '/api/resource-view' && req.method === 'POST') {
            const bodyChunks = [];
            for await (const chunk of req) {
              bodyChunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            let slug = '';
            try {
              const payload = JSON.parse(Buffer.concat(bodyChunks).toString('utf8'));
              slug = String(payload?.slug || '').trim();
            } catch {
              slug = '';
            }
            if (slug && TRENDING_SLUG_RE.test(slug) && slug.length <= 180) {
              devResourceViews.set(slug, (devResourceViews.get(slug) || 0) + 1);
              const today = formatUtcDate(new Date());
              let slugDates = devDailyViews.get(slug);
              if (!slugDates) {
                slugDates = new Map();
                devDailyViews.set(slug, slugDates);
              }
              slugDates.set(today, (slugDates.get(today) || 0) + 1);
            }
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(JSON.stringify({ ok: true }));
            return;
          }

          if (req.method !== 'GET') return next();
          const pathname = url.split('?')[0];
          // Only legacy non-redesigned routes need dev-time stylesheet injection;
          // let all redesigned public pages stream straight from Astro untouched.
          const isLegacyInjectRoute =
            pathname === '/admin' ||
            pathname.startsWith('/admin/');
          if (!isLegacyInjectRoute) {
            return next();
          }

          const origWriteHead = res.writeHead.bind(res);
          const origWrite = res.write.bind(res);
          const origEnd = res.end.bind(res);
          const chunks = [];
          let isHtml = false;
          let pendingWriteHead = null;

          const detectHtmlFromHeaders = (headersObj) => {
            if (headersObj && typeof headersObj === 'object') {
              for (const [k, v] of Object.entries(headersObj)) {
                if (k.toLowerCase() === 'content-type' && String(v).includes('text/html')) {
                  return true;
                }
              }
            }
            return String(res.getHeader('content-type') || '').includes('text/html');
          };

          res.writeHead = (statusCode, statusMessage, headers) => {
            let hdrs = headers;
            let msg = statusMessage;
            if (typeof statusMessage === 'object' && statusMessage !== null) {
              hdrs = statusMessage;
              msg = undefined;
            }
            if (statusCode !== 304 && !(statusCode >= 300 && statusCode < 400) && detectHtmlFromHeaders(hdrs)) {
              isHtml = true;
              pendingWriteHead = { statusCode, msg, hdrs };
              return res;
            }
            return origWriteHead(statusCode, statusMessage, headers);
          };

          res.write = (chunk, encoding, cb) => {
            if (!isHtml && !pendingWriteHead && String(res.getHeader('content-type') || '').includes('text/html')) {
              isHtml = true;
            }
            if (isHtml) {
              if (chunk) {
                chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === 'string' ? encoding : 'utf8'));
              }
              if (typeof encoding === 'function') encoding();
              else if (typeof cb === 'function') cb();
              return true;
            }
            return origWrite(chunk, encoding, cb);
          };

          res.end = (chunk, encoding, cb) => {
            if (!isHtml && !pendingWriteHead && String(res.getHeader('content-type') || '').includes('text/html')) {
              isHtml = true;
            }
            if (isHtml) {
              if (chunk && typeof chunk !== 'function') {
                chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof encoding === 'string' ? encoding : 'utf8'));
              }
              const body = Buffer.concat(chunks).toString('utf8');
              const injected = injectLinks(body, getStylesheetsForPath(pathname, true), pathname);
              const out = Buffer.from(injected, 'utf8');
              if (pendingWriteHead) {
                const { statusCode, msg, hdrs } = pendingWriteHead;
                const cleanHeaders = hdrs ? { ...hdrs } : {};
                for (const key of Object.keys(cleanHeaders)) {
                  const lower = key.toLowerCase();
                  if (lower === 'content-length' || lower === 'transfer-encoding') {
                    delete cleanHeaders[key];
                  }
                }
                cleanHeaders['content-length'] = out.byteLength;
                if (msg !== undefined) origWriteHead(statusCode, msg, cleanHeaders);
                else origWriteHead(statusCode, cleanHeaders);
              } else if (!res.headersSent) {
                res.removeHeader('transfer-encoding');
                res.removeHeader('content-length');
                res.setHeader('content-length', out.byteLength);
              }
              const doneCb = typeof chunk === 'function' ? chunk : (typeof encoding === 'function' ? encoding : cb);
              return origEnd(out, doneCb);
            }
            return origEnd(chunk, encoding, cb);
          };

          next();
        });
      },
      'astro:build:done': () => {
        const targetDir = path.join(process.cwd(), 'dist');
        const internalUploadDir = path.join(targetDir, 'assets', 'aistudio');
        if (fs.existsSync(internalUploadDir)) {
          fs.rmSync(internalUploadDir, { recursive: true, force: true });
        }

        const walk = (dir) => {
          if (!fs.existsSync(dir)) return;
          for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              walk(fullPath);
            } else if (entry.isFile() && entry.name.endsWith('.html')) {
              const relativePath = path.relative(targetDir, fullPath).split(path.sep).join('/');
              const routePath = '/' + relativePath.replace(/(^|\/)index\.html$/, '$1');
              const stylesheets = getStylesheetsForPath(routePath, false);

              let html = fs.readFileSync(fullPath, 'utf8');
              const updated = injectLinks(html, stylesheets, routePath);
              if (updated !== html) fs.writeFileSync(fullPath, updated, 'utf8');
            }
          }
        };

        walk(targetDir);
      }
    }
  };
}

const envPreviewHosts = [process.env.APP_URL, process.env.SHARED_APP_URL]
  .map((value) => {
    try {
      return value ? new URL(value).hostname : null;
    } catch {
      return null;
    }
  })
  .filter(Boolean);

const allowedPreviewHosts = [
  ...new Set(['.run.app', '.workers.dev', '.googleusercontent.com', '.google.com', ...envPreviewHosts])
];

export default defineConfig({
  site: 'https://hub.skillfoundry-web.workers.dev',
  integrations: [
    generateSocialShareCards(),
    fixDynamicRouteFilenames(),
    injectFooterStyles()
  ],
  devToolbar: {
    enabled: false
  },
  server: {
    host: true,
    port: 3000,
    allowedHosts: allowedPreviewHosts
  },
  vite: {
    server: {
      host: true,
      allowedHosts: allowedPreviewHosts,
      hmr: false
    },
    preview: {
      host: true,
      allowedHosts: allowedPreviewHosts
    }
  }
});
