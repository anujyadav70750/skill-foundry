import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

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
  const resourceDetailStylesheets = [
    '<link rel="stylesheet" href="/resource-step-nav-overrides.css?v=20261102-step-nav-v1">',
    '<link rel="stylesheet" href="/resource-instagram-overrides.css?v=20261112-selectable-preparation-v2">',
    '<link rel="stylesheet" href="/resource-step-card-final-overrides.css?v=20261122-neutral-details-panel-v1">',
    '<link rel="stylesheet" href="/resource-tool-used-refinement.css?v=20261103-tool-used-v3">',
    '<link rel="stylesheet" href="/resource-aspect-ratio-correction.css?v=20261103-aspect-ratio-v1">'
  ];

  const getStylesheetsForPath = (pathname, includeWorkerCss = false) => {
    const cleanPath = pathname.split('?')[0];
    const pathSegments = cleanPath.split('/').filter(Boolean);
    const isResourceLibraryPage = pathSegments.length === 1 && pathSegments[0] === 'resources';
    const isResourceDetailPage = pathSegments.length === 2 && pathSegments[0] === 'resources';
    const isAdminPage = pathSegments[0] === 'admin';
    const needsImageDisplayFixes = cleanPath === '/' || isResourceLibraryPage || isResourceDetailPage || isAdminPage;

    const list = isResourceDetailPage
      ? [
          sharedStylesheets[0],
          ...resourceDetailStylesheets,
          ...sharedStylesheets.slice(1),
          '<link rel="stylesheet" href="/resource-desktop-layout.css?v=20261122-centred-step-nav-v1">'
        ]
      : [...sharedStylesheets];

    if (includeWorkerCss) {
      if (needsImageDisplayFixes) {
        list.push('<link rel="stylesheet" href="/image-display-fixes.css?v=20261111-route-scope-v1">');
      }
      if (isResourceDetailPage) {
        list.push('<link rel="stylesheet" href="/tools-workflow-overrides.css?v=20261111-route-scope-v1">');
      }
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

        server.middlewares.use((req, res, next) => {
          const url = req.url || '/';
          if (url.startsWith('/media/images/')) {
            req.url = url.replace(/^\/media\/images\//, '/images/').split('?')[0];
            return next();
          }

          if (req.method !== 'GET') return next();
          const pathname = url.split('?')[0];
          // Only legacy non-redesigned routes need dev-time stylesheet injection;
          // let all redesigned public pages stream straight from Astro untouched.
          const isLegacyInjectRoute =
            pathname === '/author' ||
            pathname.startsWith('/author/') ||
            pathname === '/authors' ||
            pathname.startsWith('/authors/') ||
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

const envPreviewHosts = [
  process.env.APP_URL,
  process.env.SHARED_APP_URL,
  ...(process.env.NG_ALLOWED_HOSTS ? process.env.NG_ALLOWED_HOSTS.split(',') : [])
]
  .map((value) => {
    const trimmed = String(value || '').trim();
    if (!trimmed) return null;
    try {
      return trimmed.includes('://') ? new URL(trimmed).hostname : trimmed;
    } catch {
      return null;
    }
  })
  .filter(Boolean);

const allowedPreviewHosts = [
  ...new Set([
    'localhost',
    '127.0.0.1',
    '.run.app',
    '.workers.dev',
    '.googleusercontent.com',
    '.google.com',
    ...envPreviewHosts
  ])
];

export default defineConfig({
  site: 'https://hub.skillfoundry-web.workers.dev',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin') &&
        !page.includes('/search') &&
        !page.includes('/404')
    }),
    fixDynamicRouteFilenames(),
    injectFooterStyles()
  ],
  devToolbar: {
    enabled: false
  },
  server: {
    host: true,
    port: 3000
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
