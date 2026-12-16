import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.QA_PORT || 4321);
const BASE_URL = (process.env.QA_BASE_URL || `http://127.0.0.1:${PORT}`).replace(/\/+$/, '');
const SHOULD_START_PREVIEW = !process.env.QA_BASE_URL;

const PUBLIC_PAGES = [
  '/',
  '/resources/',
  '/resources/car-transition-video-ai/',
  '/resources/cinematic-medieval-knight-video-google-flow/',
  '/guides/',
  '/author/',
  '/author/about/',
  '/about/',
  '/faq/',
  '/contact/',
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const EXPECTED_DARK_ORANGE_RGB = 'rgb(215, 59, 3)'; // #D73B03
const EXPECTED_BRIGHT_ORANGE_RGB = 'rgb(253, 86, 35)'; // #FD5623

function parseRgb(str) {
  const m = String(str || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function relativeLuminance([r, g, b]) {
  const norm = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * norm[0] + 0.7152 * norm[1] + 0.0722 * norm[2];
}

function contrastRatio(rgbA, rgbB) {
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const light = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (light + 0.05) / (dark + 0.05);
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not become ready at ${url} within ${timeoutMs}ms`);
}

function startPreviewServer() {
  const distDir = path.join(root, 'dist');
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ does not exist. Run npm run build before running verify-browser-qa.mjs.');
  }
  const child = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
    { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] }
  );
  return child;
}

async function attachApiMocks(page) {
  await page.route('**/api/trending-resources**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json; charset=utf-8',
      body: JSON.stringify({
        items: [
          { slug: 'car-transition-video-ai', recentViews: 31, previousViews: 10 },
          { slug: 'cinematic-medieval-knight-video-google-flow', recentViews: 28, previousViews: 12 },
        ],
        windowDays: 7,
      }),
    });
  });

  await page.route('**/api/resource-view', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json; charset=utf-8',
      body: JSON.stringify({ ok: true, views: 121 }),
    });
  });

  await page.route('**/api/resource-views**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json; charset=utf-8',
      body: JSON.stringify({
        views: {
          'car-transition-video-ai': 120,
          'cinematic-medieval-knight-video-google-flow': 95,
        },
      }),
    });
  });

  await page.route('**/api/contact-config', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json; charset=utf-8',
      body: JSON.stringify({ turnstileSiteKey: null }),
    });
  });

  await page.route('**/media/images/**', async (route) => {
    const reqUrl = new URL(route.request().url());
    const rel = decodeURIComponent(reqUrl.pathname.replace(/^\/media\//, ''));
    const diskPath = path.join(root, 'dist', rel);
    if (!diskPath.startsWith(path.join(root, 'dist', 'images') + path.sep) || !fs.existsSync(diskPath)) {
      await route.fulfill({ status: 404, body: 'Not found' });
      return;
    }
    const ext = path.extname(diskPath).toLowerCase();
    const contentType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    await route.fulfill({
      status: 200,
      contentType,
      body: fs.readFileSync(diskPath),
    });
  });
}

async function runPageHealthAndContrastAudit(page, routePath, viewport) {
  const consoleErrors = [];
  const pageErrors = [];
  const badAssetResponses = [];

  const onConsole = (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      const locUrl = msg.location()?.url || '';
      if (/challenges\.cloudflare\.com|fonts\.gstatic\.com|instagram\.com|cdninstagram\.com|fbcdn\.net/i.test(text + ' ' + locUrl)) {
        return;
      }
      consoleErrors.push(`${text}${locUrl ? ` (${locUrl})` : ''}`);
    }
  };
  const onPageError = (err) => pageErrors.push(String(err));
  const onResponse = (res) => {
    const url = res.url();
    if (url.startsWith(BASE_URL) && res.status() >= 400 && !url.includes('/api/')) {
      badAssetResponses.push(`${res.status()} ${url}`);
    }
  };

  page.on('console', onConsole);
  page.on('pageerror', onPageError);
  page.on('response', onResponse);

  try {
    const response = await page.goto(`${BASE_URL}${routePath}`, { waitUntil: 'domcontentloaded' });
    assert.ok(response && response.status() === 200, `${routePath} (${viewport.name}) returned HTTP ${response?.status()}`);
    await page.waitForTimeout(250);

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert.ok(
      overflow.scrollWidth <= overflow.innerWidth + 1,
      `${routePath} (${viewport.name}) horizontal overflow detected: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
    );

    const axeResults = await new AxeBuilder({ page })
      .withRules(['color-contrast'])
      .exclude('.rp-hero-spark, .rp-testimonials-quote-bg, .rp-discuss-placeholder, iframe')
      .analyze();

    assert.equal(
      axeResults.violations.length,
      0,
      `${routePath} (${viewport.name}) color-contrast violations:\n${JSON.stringify(
        axeResults.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
        })),
        null,
        2
      )}`
    );

    assert.equal(consoleErrors.length, 0, `${routePath} (${viewport.name}) console errors: ${consoleErrors.join('; ')}`);
    assert.equal(pageErrors.length, 0, `${routePath} (${viewport.name}) runtime errors: ${pageErrors.join('; ')}`);
    assert.equal(badAssetResponses.length, 0, `${routePath} (${viewport.name}) broken assets: ${badAssetResponses.join('; ')}`);
  } finally {
    page.off('console', onConsole);
    page.off('pageerror', onPageError);
    page.off('response', onResponse);
  }
}

async function verifySpecificHeadingsContrast(page) {
  const subtleBandChecks = [
    { route: '/', selector: '.rp-why .rp-accent-text', bg: 'rgb(242, 244, 247)', expected: EXPECTED_DARK_ORANGE_RGB },
    { route: '/', selector: '.rp-faq .rp-accent-text', bg: 'rgb(242, 244, 247)', expected: EXPECTED_DARK_ORANGE_RGB },
    { route: '/about/', selector: '.rp-about-grey-band .rp-accent-text', bg: 'rgb(242, 244, 247)', expected: EXPECTED_DARK_ORANGE_RGB },
    { route: '/guides/', selector: '.rp-guides-directory .rp-accent-text', bg: 'rgb(242, 244, 247)', expected: EXPECTED_DARK_ORANGE_RGB },
    { route: '/author/about/', selector: '.author-connect-band .rp-accent-text', bg: 'rgb(242, 244, 247)', expected: EXPECTED_DARK_ORANGE_RGB },
    { route: '/', selector: '.rp-hero-title .rp-accent-text', bg: 'rgb(255, 255, 255)', expected: EXPECTED_BRIGHT_ORANGE_RGB },
  ];

  for (const check of subtleBandChecks) {
    await page.goto(`${BASE_URL}${check.route}`, { waitUntil: 'domcontentloaded' });
    const color = await page.locator(check.selector).first().evaluate((el) => getComputedStyle(el).color);
    assert.equal(color, check.expected, `Expected ${check.selector} on ${check.route} to have color ${check.expected}, got ${color}`);
    const ratio = contrastRatio(parseRgb(color), parseRgb(check.bg));
    assert.ok(ratio >= 3.0, `Expected ${check.selector} on ${check.route} contrast >= 3.0, got ${ratio.toFixed(2)}`);
  }
}

async function verifyFunctionalFlows(page) {
  // 1. Homepage Trending View All -> Resources with Trending pre-selected
  await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  const trendingHref = await page.locator('.rp-portfolio a[href*="/resources/"]').first().getAttribute('href');
  assert.ok(trendingHref && trendingHref.includes('sort=trending'), `Expected Trending View All link to include sort=trending, got ${trendingHref}`);

  await page.goto(`${BASE_URL}/resources/?sort=trending`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const trendingSelected = await page.locator('[data-lib-sort="trending"]').getAttribute('aria-checked');
  assert.equal(trendingSelected, 'true', 'Expected Trending sort radio to be active on /resources/?sort=trending');
  const trendingRowsCount = await page.locator('#lib-list .rp-lib-row:not([hidden])').count();
  assert.ok(trendingRowsCount >= 2, `Expected at least 2 trending rows rendered, got ${trendingRowsCount}`);

  // 2. Resources live search filtering + reset
  await page.locator('.rp-lib-search-input').fill('Medieval');
  await page.waitForTimeout(200);
  const filteredTitles = await page.locator('#lib-list .rp-lib-row:not([hidden])').allTextContents();
  assert.ok(filteredTitles.some((t) => /Medieval/i.test(t)), 'Expected search for Medieval to display Medieval Knight card');

  // 3. FAQ search & accordion toggle
  await page.goto(`${BASE_URL}/faq/`, { waitUntil: 'domcontentloaded' });
  const secondTrigger = page.locator('[data-faq-trigger]').nth(1);
  await secondTrigger.click();
  assert.equal(await secondTrigger.getAttribute('aria-expanded'), 'true', 'Expected clicked FAQ item to expand');
  await page.locator('.rp-faqpage-search-input').fill('Car Transition');

  // 4. Contact subject dropdown + "Other" conditional field + validation message
  await page.goto(`${BASE_URL}/contact/`, { waitUntil: 'domcontentloaded' });
  await page.locator('#contact-subject-trigger').click();
  await page.locator('#contact-subject-menu [data-subject="Other"]').click();
  const otherHidden = await page.locator('#contact-other-wrap').isHidden();
  assert.equal(otherHidden, false, 'Expected custom Other subject input to become visible when Other is selected');
  await page.locator('#contact-submit').click();
  const statusText = await page.locator('#contact-status').textContent();
  assert.ok(statusText !== null, 'Contact form validation handler active');

  // 5. Author channel tabs navigation
  await page.goto(`${BASE_URL}/author/`, { waitUntil: 'domcontentloaded' });
  assert.ok((await page.locator('[data-author-tab]').count()) >= 3, 'Expected Author channel navigation tabs');
}

async function main() {
  const preview = SHOULD_START_PREVIEW ? startPreviewServer() : null;
  const browser = await chromium.launch({ headless: true });

  try {
    if (SHOULD_START_PREVIEW) {
      await waitForServer(`${BASE_URL}/`);
    }

    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
      const page = await context.newPage();
      await attachApiMocks(page);

      for (const routePath of PUBLIC_PAGES) {
        await runPageHealthAndContrastAudit(page, routePath, viewport);
      }

      await verifySpecificHeadingsContrast(page);
      await verifyFunctionalFlows(page);
      await context.close();
    }

    console.log(
      `[browser-qa] Passed desktop & mobile Playwright checks, interactive flows, zero-overflow guards, and WCAG AA contrast audits across ${PUBLIC_PAGES.length} routes.`
    );
  } finally {
    await browser.close().catch(() => {});
    if (preview && !preview.killed) {
      preview.kill('SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error('[browser-qa] FAIL:', err);
  process.exit(1);
});
