# Security Summary

An independent review of Skill Foundry's dependencies, Astro/Vite development configuration, Cloudflare Worker API endpoints, static asset headers, and public output identified and resolved the following verified issues:

1. **Dependency & Vite Security Patching (`package.json`, `package-lock.json`)**
   - Upgraded `astro` from `5.4.2` to `5.18.2`, `@astrojs/sitemap` from `3.7.3` to `3.7.7`, and pinned `vite` to `^6.4.6` (with an npm `overrides` rule) to eliminate the vulnerable `vite@6.4.3` and `vite@8.3.0` lockfile entries across both root and nested Astro dependencies.
   - `npm audit` now reports **0 Vite advisories** and **0 moderate advisories**. Remaining transitive advisories (`astro` SSR/island advisories, `sharp`, `zod`, `devalue`, `source-map-js`, `esbuild`) are build-time only for this static Cloudflare Workers deployment or require a major Astro 6/7 upgrade outside safe minor-version scope.

2. **Restricted Development Preview Hosts (`astro.config.mjs`)**
   - Replaced unrestricted `allowedHosts: true` with an explicit allowlist (`localhost`, `127.0.0.1`, `.run.app`, `.workers.dev`, `.googleusercontent.com`, `.google.com`, plus environment-supplied preview hostnames from `APP_URL`, `SHARED_APP_URL`, and `NG_ALLOWED_HOSTS`).

3. **Cloudflare Worker Authentication, Proxy & Rate-Limit Hardening (`src/worker.js`, `wrangler.jsonc`)**
   - Upgraded admin Basic Auth verification (`hasAdminBasicAuth`) to constant-time SHA-256 digest comparison (`timingSafeStringEqual`) and enforced admin authentication on **all** HTTP methods for `/admin` and `/admin/*`.
   - Restricted `/api/tool-logo` and `/api/tool-logo-image` (used exclusively by the admin resource builder) to authenticated same-origin admin requests.
   - Added a strict sandbox header (`Content-Security-Policy: default-src 'none'; sandbox`), `Cache-Control: private, max-age=3600`, and `Cross-Origin-Resource-Policy: same-origin` to proxied logo image responses so fetched third-party SVGs cannot execute scripts.
   - Tightened public URL validation (`safePublicHttpUrl`) to reject invalid DNS characters, leading/double dots, and hex/numeric IP address forms (`0x...`).
   - Added IP rate limiting (`300/hour`) to `GET /api/resource-views`.
   - Wrapped `decodeURIComponent(X-File-Name)` on `/api/upload-image` in error handling returning HTTP `400` on malformed header values.
   - Added `Content-Security-Policy-Report-Only` to HTML responses served through the Worker and updated `/media/images/*` to send `Cross-Origin-Resource-Policy: cross-origin` (with `/media/*` routed through `run_worker_first` in `wrangler.jsonc`) so external social preview crawlers can fetch resource images cleanly.

4. **Sitewide Static Security Headers & Public Directory Hygiene (`public/_headers`, `public/assets/aistudio`)**
   - Added `public/_headers` so static HTML routes served directly by Cloudflare Workers Static Assets (`/`, `/guides/`, `/about/`, `/faq/`, `/contact/`, `/terms/`, `/privacy/`, `/author/*`) receive `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, and `Content-Security-Policy-Report-Only`.
   - Moved `public/assets/aistudio/` (7.2 MB of internal reference screenshots, PDFs, and notes) out of `public/` into `redesign-reference/aistudio/` so internal workspace files are no longer exposed in `dist/`.

## PoC Verification

All fixes were verified directly against the running development server, the compiled `dist/` build, and live invocations of `src/worker.js`:

- **Untrusted `Host` Header Rejected (`astro.config.mjs`)**:
  - `curl -H "Host: evil.example.com" http://127.0.0.1:3000/` returned **HTTP 403**, while `http://127.0.0.1:3000/` returned **HTTP 200**.
- **Unauthenticated Admin & Proxy Access Blocked (`src/worker.js`)**:
  - `GET /api/tool-logo?url=https://example.com` without admin credentials -> **HTTP 403**.
  - `GET /api/tool-logo-image?url=https://example.com/a.png` without admin credentials -> **HTTP 403**.
  - `POST /admin/` without admin credentials -> **HTTP 401**.
- **Non-Public / Obfuscated Target URLs Blocked (`src/worker.js`)**:
  - Authenticated request to `/api/tool-logo-image?url=http://0x7f000001/a.png` -> **HTTP 400**.
  - Authenticated request to `/api/tool-logo?url=http://169.254.169.254/latest` -> **HTTP 400**.
- **Social Crawler & HTML Response Headers Verified (`src/worker.js`)**:
  - `GET /media/images/car-transition-mustang-hero.jpg?w=1280` returned **HTTP 200** with `Cross-Origin-Resource-Policy: cross-origin`.
  - `GET /resources/` returned `Content-Security-Policy-Report-Only`, `X-Frame-Options: DENY`, and `Strict-Transport-Security: max-age=15552000`.
- **Dependency Tree & Output Integrity Verified**:
  - `npm ls vite` confirmed `vite@6.4.6` deduplicated everywhere with zero `6.4.3` or `8.3.0` copies.
  - `node scripts/verify-site-output.mjs` passed across all 17 generated HTML pages, sitemap, `robots.txt`, `llms.txt`, raster OG images, JSON-LD blocks, local links, and confirmed `dist/assets/aistudio` is absent.
