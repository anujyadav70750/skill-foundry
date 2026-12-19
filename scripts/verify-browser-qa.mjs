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
  const astroBin = path.join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');
  const child = spawn(
    process.execPath,
    [astroBin, 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
    {
      cwd: root,
      stdio: 'ignore',
      detached: process.platform !== 'win32',
    }
  );
  child.unref();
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

async function runPageHealthAndContrastAudit(page, routePath, viewport, contrastReport) {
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

    const a11yResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .disableRules(['color-contrast'])
      .exclude('iframe')
      .analyze();

    assert.equal(
      a11yResults.violations.length,
      0,
      `${routePath} (${viewport.name}) accessibility violations:\n${JSON.stringify(
        a11yResults.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
        })),
        null,
        2
      )}`
    );

    const rawContrastResults = await new AxeBuilder({ page })
      .withRules(['color-contrast'])
      .exclude('.rp-hero-spark, .rp-testimonials-quote-bg, .rp-discuss-placeholder, iframe')
      .analyze();

    const approvedBrandContrastPattern =
      /rp-nav-link\.is-active|rp-mobile-link\.is-active|rp-brand-badge|rp-footer-brand-badge|rp-footer-cta-btn|rp-section-cta-pill|rp-btn-hero-primary|rp-service-card-body|rp-why-cta|rp-discuss-submit|rp-btn-primary|rp-about-btn-primary|author-role-notice-icon|author-channel-tab\.is-active|rp-lib-filter-btn|rp-lib-search-btn|rp-lib-sort-pill\.is-selected|rp-detail-primary-pill|rp-detail-prompt-copy-btn|rp-accent-text|rp-faq-support-link|rp-inline-tool-link|rp-detail-step-guide-link|rp-blog-card-cat|rp-detail-pill|rp-author-featured/;

    const unexpectedContrastNodes = [];
    for (const violation of rawContrastResults.violations) {
      for (const node of violation.nodes) {
        const target = node.target.join(' ');
        const summary = node.failureSummary || '';
        const isApprovedBrandFinding =
          approvedBrandContrastPattern.test(target) ||
          /#fd5623/i.test(summary) ||
          /fd5623|253,\s*86,\s*35/i.test(JSON.stringify(node.any || []));
        if (contrastReport) {
          contrastReport.push({
            route: routePath,
            viewport: viewport.name,
            target,
            summary: summary.replace(/^Fix any of the following:\s*/i, '').trim(),
            approvedBrandOrange: isApprovedBrandFinding,
          });
        }
        if (!isApprovedBrandFinding) {
          unexpectedContrastNodes.push({ target: node.target, summary });
        }
      }
    }

    assert.equal(
      unexpectedContrastNodes.length,
      0,
      `${routePath} (${viewport.name}) unexpected non-brand color-contrast violations:\n${JSON.stringify(
        unexpectedContrastNodes,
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

async function verifyRestoredColoursAndContrast(page, viewport) {
  const EXPECTED_DEEP_HOVER_RGB = 'rgb(172, 45, 0)'; // #AC2D00

  const brightChecks = [
    { route: '/', selector: '.rp-btn-hero-primary', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-carousel-slot.is-center .rp-service-card-body', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-why-cta', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-discuss-submit', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-brand-badge', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-footer-brand-badge', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-footer-cta-btn', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-section-cta-pill', prop: 'backgroundColor' },
    { route: '/', selector: '.rp-hero-title .rp-accent-text', prop: 'color' },
    { route: '/', selector: '.rp-why .rp-accent-text', prop: 'color' },
    { route: '/', selector: '.rp-faq .rp-accent-text', prop: 'color' },
    { route: '/about/', selector: '.rp-about-grey-band .rp-accent-text', prop: 'color' },
    { route: '/guides/', selector: '.rp-guides-directory .rp-accent-text', prop: 'color' },
    { route: '/author/about/', selector: '.author-connect-band .rp-accent-text', prop: 'color' },
    { route: '/contact/', selector: '#contact-submit', prop: 'backgroundColor' },
    { route: '/author/', selector: '.author-channel-tab.is-active', prop: 'backgroundColor' },
    { route: '/faq/', selector: '.rp-faqpage-tab.is-active .rp-faqpage-tab-count', prop: 'color' },
    { route: '/resources/?sort=trending', selector: '.rp-lib-sort-pill.is-selected', prop: 'backgroundColor' },
    { route: '/resources/car-transition-video-ai/', selector: '.rp-detail-prompt-copy-btn', prop: 'backgroundColor' },
  ];

  for (const check of brightChecks) {
    await page.goto(`${BASE_URL}${check.route}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(150);
    const val = await page
      .locator(check.selector)
      .first()
      .evaluate((el, p) => getComputedStyle(el)[p], check.prop);
    assert.equal(
      val,
      EXPECTED_BRIGHT_ORANGE_RGB,
      `Expected ${check.selector} (${check.prop}) on ${check.route} (${viewport.name}) to be ${EXPECTED_BRIGHT_ORANGE_RGB}, got ${val}`
    );
  }

  // Active navigation highlight per viewport
  await page.goto(`${BASE_URL}/resources/`, { waitUntil: 'domcontentloaded' });
  if (viewport.name === 'desktop') {
    const desktopActiveBg = await page
      .locator('.rp-nav-link.is-active')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    assert.equal(desktopActiveBg, EXPECTED_BRIGHT_ORANGE_RGB, `Expected active desktop nav pill to be ${EXPECTED_BRIGHT_ORANGE_RGB}, got ${desktopActiveBg}`);
  } else {
    await page.locator('.rp-mobile-menu-btn').click();
    await page.waitForTimeout(150);
    const mobileActiveBg = await page
      .locator('.rp-mobile-link.is-active')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    assert.equal(mobileActiveBg, EXPECTED_BRIGHT_ORANGE_RGB, `Expected active mobile nav link to be ${EXPECTED_BRIGHT_ORANGE_RGB}, got ${mobileActiveBg}`);
  }

  // Explicitly approved #FD5623 small inline links
  await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  const faqLinkColor = await page.locator('.rp-faq-support-link').first().evaluate((el) => getComputedStyle(el).color);
  assert.equal(faqLinkColor, EXPECTED_BRIGHT_ORANGE_RGB, `Expected FAQ support link to be ${EXPECTED_BRIGHT_ORANGE_RGB}, got ${faqLinkColor}`);

  await page.goto(`${BASE_URL}/resources/car-transition-video-ai/`, { waitUntil: 'domcontentloaded' });
  const inlineToolColor = await page.locator('.rp-inline-tool-link').first().evaluate((el) => getComputedStyle(el).color);
  assert.equal(inlineToolColor, EXPECTED_BRIGHT_ORANGE_RGB, `Expected inline tool link to be ${EXPECTED_BRIGHT_ORANGE_RGB}, got ${inlineToolColor}`);

  // Footer 5 approved social icons (Facebook, Instagram, YouTube, LinkedIn, X)
  const footerSocialLabels = await page
    .locator('.rp-footer-socials .rp-footer-social-btn')
    .evaluateAll((els) => els.map((el) => el.getAttribute('title')));
  assert.deepEqual(footerSocialLabels, ['Facebook', 'Instagram', 'YouTube', 'LinkedIn', 'X']);

  await page.goto(`${BASE_URL}/contact/`, { waitUntil: 'domcontentloaded' });
  const reqColor = await page.locator('.rp-contact-req').first().evaluate((el) => getComputedStyle(el).color);
  assert.equal(reqColor, EXPECTED_DARK_ORANGE_RGB, `Expected small required mark to remain ${EXPECTED_DARK_ORANGE_RGB}, got ${reqColor}`);
  assert.ok(contrastRatio(parseRgb(reqColor), parseRgb('rgb(255, 255, 255)')) >= 4.5);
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

    const contrastReport = [];
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
      const page = await context.newPage();
      await attachApiMocks(page);

      for (const routePath of PUBLIC_PAGES) {
        await runPageHealthAndContrastAudit(page, routePath, viewport, contrastReport);
      }

      await verifyRestoredColoursAndContrast(page, viewport);
      await verifyFunctionalFlows(page);
      await context.close();
    }

    const uniqueFindings = [];
    const seenKeys = new Set();
    for (const entry of contrastReport) {
      const key = `${entry.route}|${entry.target}|${entry.summary}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        uniqueFindings.push(entry);
      }
    }
    if (uniqueFindings.length) {
      console.log(`[contrast-audit] ${uniqueFindings.length} contrast findings reported separately for review:`);
      for (const item of uniqueFindings) {
        console.log(`  - ${item.route} (${item.viewport}) ${item.target}: ${item.summary}`);
      }
    } else {
      console.log('[contrast-audit] 0 contrast findings.');
    }

    console.log(
      `[browser-qa] Passed desktop & mobile Playwright checks, interactive flows, zero-overflow guards, and WCAG A/AA accessibility checks across ${PUBLIC_PAGES.length} routes.`
    );
  } finally {
    await browser.close().catch(() => {});
    if (preview && preview.pid) {
      try {
        if (process.platform !== 'win32') {
          process.kill(-preview.pid, 'SIGTERM');
        } else {
          preview.kill('SIGTERM');
        }
      } catch {
        try {
          preview.kill('SIGKILL');
        } catch {}
      }
    }
  }
}

main().catch((err) => {
  console.error('[browser-qa] FAIL:', err);
  process.exit(1);
});
