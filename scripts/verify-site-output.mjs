import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const siteOrigin = 'https://hub.skillfoundry-web.workers.dev';
const requiredRoutes = [
  '/', '/resources/', '/guides/', '/faq/',
  '/about/', '/contact/', '/privacy/', '/terms/'
];

function fail(message) {
  console.error('[site-check] FAIL: ' + message);
  process.exitCode = 1;
}

function routeFile(route) {
  const clean = decodeURIComponent(route.split(/[?#]/, 1)[0] || '/');
  const relative = clean.replace(/^\/+/, '');
  const candidates = [];
  if (!relative) candidates.push(path.join(dist, 'index.html'));
  else {
    candidates.push(path.join(dist, relative, 'index.html'));
    if (/\.[a-z0-9]{1,16}$/i.test(relative)) candidates.push(path.join(dist, relative));
    else candidates.push(path.join(dist, relative + '.html'));
  }
  return candidates.find((candidate) =>
    (candidate.startsWith(dist + path.sep) || candidate === path.join(dist, 'index.html')) &&
    fs.existsSync(candidate)
  );
}

function attr(tag, name) {
  const pattern = new RegExp('(?:^|\\s)' + name + '\\s*=\\s*["]([^"]*)["]', 'i');
  return tag.match(pattern)?.[1] ?? '';
}

function decodeEntities(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

if (!fs.existsSync(dist)) {
  fail('The built dist folder does not exist. Run npm run build first.');
  process.exit(1);
}

const sitemapPath = path.join(dist, 'sitemap.xml');
const duplicateSitemapPath = path.join(dist, 'sitemap-index.xml');
const robotsPath = path.join(dist, 'robots.txt');
const llmsPath = path.join(dist, 'llms.txt');
const llmsFullPath = path.join(dist, 'llms-full.txt');
const rssPath = path.join(dist, 'rss.xml');
if (!fs.existsSync(sitemapPath)) fail('sitemap.xml was not generated.');
if (fs.existsSync(duplicateSitemapPath)) fail('Duplicate sitemap-index.xml should not be generated.');
if (!fs.existsSync(robotsPath)) fail('robots.txt was not generated.');
if (!fs.existsSync(llmsPath)) fail('llms.txt was not generated.');
if (!fs.existsSync(llmsFullPath)) fail('llms-full.txt was not generated.');
if (!fs.existsSync(rssPath)) fail('rss.xml was not generated.');
for (const brandAsset of [
  'favicon.ico',
  'favicon.svg',
  'favicon-48x48.png',
  'favicon-96x96.png',
  'favicon-144x144.png',
  'icon-192x192.png',
  'icon-512x512.png',
  'apple-touch-icon.png',
  'site.webmanifest',
]) {
  if (!fs.existsSync(path.join(dist, brandAsset))) {
    fail(`Required brand icon/manifest asset missing in dist: /${brandAsset}`);
  }
}
if (fs.existsSync(path.join(dist, 'assets', 'aistudio'))) {
  fail('Internal reference directory dist/assets/aistudio should not be published.');
}

if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const locations = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map((match) => decodeEntities(match[1].trim()));
  const seen = new Set();

  for (const location of locations) {
    let parsed;
    try { parsed = new URL(location); } catch {
      fail('Sitemap contains an invalid URL: ' + location);
      continue;
    }
    if (parsed.origin !== siteOrigin) {
      fail('Sitemap URL uses an unexpected domain: ' + location);
      continue;
    }
    if (seen.has(parsed.pathname)) fail('Sitemap contains a duplicate route: ' + parsed.pathname);
    seen.add(parsed.pathname);
    if (!routeFile(parsed.pathname)) fail('Sitemap route has no generated page: ' + parsed.pathname);
  }

  for (const route of requiredRoutes) {
    if (!seen.has(route)) fail('Sitemap is missing the public page ' + route);
  }
  for (const privateRoute of ['/admin', '/admin/', '/search', '/search/']) {
    if (seen.has(privateRoute)) fail('Private or redirect route should not be in sitemap: ' + privateRoute);
  }
}

if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!/^Disallow:\s*\/admin\/?$/im.test(robots)) fail('robots.txt does not disallow the admin area.');
  if (!/^Disallow:\s*\/api\//im.test(robots)) fail('robots.txt does not disallow API endpoints.');
  if (!/Sitemap:\s*https:\/\/hub\.skillfoundry-web\.workers\.dev\/sitemap\.xml/i.test(robots)) {
    fail('robots.txt does not point to the canonical sitemap.');
  }
  for (const aiAgent of ['OAI-SearchBot', 'GPTBot', 'Claude-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    if (!robots.includes(`User-agent: ${aiAgent}`)) {
      fail(`robots.txt is missing explicit discovery rule for ${aiAgent}.`);
    }
  }
}

if (fs.existsSync(llmsPath)) {
  const llms = fs.readFileSync(llmsPath, 'utf8');
  if (!llms.includes(siteOrigin)) fail('llms.txt does not reference the canonical site origin.');
  if (!llms.includes('/llms-full.txt')) fail('llms.txt does not link to llms-full.txt.');
}

if (fs.existsSync(llmsFullPath)) {
  const llmsFull = fs.readFileSync(llmsFullPath, 'utf8');
  if (!llmsFull.includes(siteOrigin)) fail('llms-full.txt does not reference the canonical site origin.');
  if (!llmsFull.includes('## ')) fail('llms-full.txt is missing full resource workflow sections.');
}

if (fs.existsSync(rssPath)) {
  const rss = fs.readFileSync(rssPath, 'utf8');
  if (!rss.includes('<rss version="2.0"') || !rss.includes('<item>')) {
    fail('rss.xml is missing valid RSS 2.0 channel or item entries.');
  }
  const enclosures = [...rss.matchAll(/<enclosure\b[^>]*>/gi)].map((m) => m[0]);
  if (!enclosures.length) {
    fail('rss.xml is missing <enclosure> image entries.');
  }
  for (const tag of enclosures) {
    const lengthVal = Number(attr(tag, 'length'));
    const encUrl = attr(tag, 'url');
    if (!Number.isFinite(lengthVal) || lengthVal <= 0) {
      fail('rss.xml <enclosure> has invalid byte length: ' + tag);
    }
    try {
      const parsedEnc = new URL(encUrl);
      const diskEnc = routeFile(parsedEnc.pathname);
      if (!diskEnc) {
        fail('rss.xml <enclosure> file does not exist in dist: ' + parsedEnc.pathname);
      }
    } catch {
      fail('rss.xml <enclosure> URL is invalid: ' + encUrl);
    }
  }
}

const htmlFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const relative = path.relative(dist, full).split(path.sep).join('/');
      htmlFiles.push(full);
    }
  }
}
walk(dist);
if (!htmlFiles.length) fail('No generated HTML pages were found.');

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(dist, file).split(path.sep).join('/');
  const isAdmin = relative === 'admin/index.html';
  const is404 = relative === '404.html';
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
  const descriptions = metaTags.filter((tag) => attr(tag, 'name').toLowerCase() === 'description');
  const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0])
    .filter((tag) => attr(tag, 'rel').toLowerCase() === 'canonical');
  const robotsTags = metaTags.filter((tag) => attr(tag, 'name').toLowerCase() === 'robots');

  if (!title) fail(relative + ': missing page title.');
  if (/Skill Foundry\s*\|\s*Skill Foundry/i.test(title)) {
    fail(relative + ': duplicate Skill Foundry brand name in <title> (' + title + ').');
  }
  if (descriptions.length !== 1 || !attr(descriptions[0] || '', 'content').trim()) {
    fail(relative + ': expected exactly one non-empty meta description.');
  }
  if (is404) {
    if (canonicalTags.length !== 0) {
      fail(relative + ': 404 page should not declare a canonical link.');
    }
    if (!robotsTags.some((tag) => /noindex/i.test(attr(tag, 'content')))) {
      fail('404 page must include a noindex robots instruction.');
    }
  } else if (canonicalTags.length !== 1) {
    fail(relative + ': expected exactly one canonical link.');
  } else {
    try {
      const canonical = new URL(attr(canonicalTags[0], 'href'));
      if (canonical.origin !== siteOrigin) fail(relative + ': canonical URL has the wrong domain.');
    } catch {
      fail(relative + ': canonical URL is invalid.');
    }
  }
  if (isAdmin && !robotsTags.some((tag) => /noindex/i.test(attr(tag, 'content')))) {
    fail('Admin page must include a noindex robots instruction.');
  }

  for (const key of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:secure_url', 'og:image:type', 'og:image:alt', 'og:image:width', 'og:image:height']) {
    const found = metaTags.some((tag) => attr(tag, 'property') === key && !!attr(tag, 'content').trim());
    if (!found) fail(relative + ': missing Open Graph ' + key + ' metadata.');
  }

  const ogTitleVal = attr(metaTags.find((tag) => attr(tag, 'property') === 'og:title') || '', 'content').trim();
  if (/Skill Foundry\s*\|\s*Skill Foundry/i.test(ogTitleVal)) {
    fail(relative + ': duplicate Skill Foundry brand name in og:title (' + ogTitleVal + ').');
  }

  const ogImageTag = metaTags.find((tag) => attr(tag, 'property') === 'og:image');
  const ogImageVal = attr(ogImageTag || '', 'content').trim();
  const ogSecureVal = attr(metaTags.find((tag) => attr(tag, 'property') === 'og:image:secure_url') || '', 'content').trim();
  const ogWidthVal = attr(metaTags.find((tag) => attr(tag, 'property') === 'og:image:width') || '', 'content').trim();
  const ogHeightVal = attr(metaTags.find((tag) => attr(tag, 'property') === 'og:image:height') || '', 'content').trim();
  if (ogImageVal) {
    if (!ogImageVal.startsWith('https://')) fail(relative + ': og:image must be absolute HTTPS (' + ogImageVal + ').');
    if (/\.svg(?:[?#]|$)/i.test(ogImageVal)) fail(relative + ': og:image must not be an SVG (' + ogImageVal + ').');
    if (ogSecureVal && ogSecureVal !== ogImageVal) {
      fail(relative + ': og:image:secure_url must match og:image.');
    }
    if (ogWidthVal !== '1200' || ogHeightVal !== '630') {
      fail(relative + ': expected 1200x630 OG image dimensions (got ' + ogWidthVal + 'x' + ogHeightVal + ').');
    }
    try {
      const parsedOg = new URL(ogImageVal);
      if (parsedOg.origin === siteOrigin) {
        if (parsedOg.search) {
          fail(relative + ': local og:image must be a clean static URL without query strings (' + ogImageVal + ').');
        }
        if (parsedOg.pathname.startsWith('/media/')) {
          fail(relative + ': og:image must not use /media/ proxy path (' + ogImageVal + ').');
        }
        const ogDiskPath = routeFile(parsedOg.pathname);
        if (!ogDiskPath) {
          fail(relative + ': local og:image file does not exist in dist (' + parsedOg.pathname + ').');
        } else {
          const ogBytes = fs.statSync(ogDiskPath).size;
          if (ogBytes > 300 * 1024) {
            fail(relative + ': og:image exceeds WhatsApp 300 KB limit (' + Math.round(ogBytes / 1024) + ' KB at ' + parsedOg.pathname + ').');
          }
        }
      }
    } catch {
      fail(relative + ': og:image is not a valid URL (' + ogImageVal + ').');
    }
  }

  if (!metaTags.some((tag) => attr(tag, 'name').toLowerCase() === 'twitter:card' &&
      attr(tag, 'content') === 'summary_large_image')) {
    fail(relative + ': expected twitter:card="summary_large_image".');
  }
  for (const key of ['twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
    const found = metaTags.some((tag) => attr(tag, 'name').toLowerCase() === key && !!attr(tag, 'content').trim());
    if (!found) fail(relative + ': missing Twitter ' + key + ' metadata.');
  }
  const twitterImageVal = attr(metaTags.find((tag) => attr(tag, 'name').toLowerCase() === 'twitter:image') || '', 'content').trim();
  if (ogImageVal && twitterImageVal && twitterImageVal !== ogImageVal) {
    fail(relative + ': twitter:image must match og:image.');
  }

  const jsonLdScripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const match of jsonLdScripts) {
    try {
      JSON.parse(match[1]);
    } catch (err) {
      fail(relative + ': invalid JSON-LD block (' + err.message + ').');
    }
  }

  const pageRoute = '/' + relative.replace(/index\.html$/, '').replace(/\.html$/, '');
  const currentUrl = new URL(pageRoute === '/' ? '/' : pageRoute, siteOrigin);
  const tags = [...html.matchAll(/<(?:a|img|script|link|source)\b[^>]*>/gi)].map((match) => match[0]);
  for (const tag of tags) {
    const name = tag.match(/^<([a-z]+)/i)?.[1]?.toLowerCase();
    const attribute = name === 'a' ? 'href' :
      (name === 'img' || name === 'script' || name === 'source' ? 'src' : 'href');
    const value = attr(tag, attribute).trim();
    const hasSrcAttr = /\bsrc\s*=/i.test(tag);
    if (name === 'img' && (hasSrcAttr ? (!value || /placeholder\.webp(?:[?#]|$)/i.test(value)) : attr(tag, 'id') !== 'lightbox-img')) {
      fail(relative + ': invalid or missing image src attribute (' + tag.slice(0, 120) + ').');
    }
    if (!value || value.startsWith('#') || /^(mailto:|tel:|javascript:|data:|blob:)/i.test(value)) continue;
    let target;
    try { target = new URL(value, currentUrl); } catch { continue; }
    if (target.origin !== siteOrigin) continue;
    if (target.pathname.startsWith('/media/') || target.pathname.startsWith('/api/')) continue;
    if (!routeFile(target.pathname)) fail(relative + ': broken local ' + attribute + ' target ' + target.pathname);
  }

  if (relative.startsWith('resources/') && relative !== 'resources/index.html') {
    const videoTags = [...html.matchAll(/<video\b[^>]*>/gi)].map((match) => match[0]);
    for (const vTag of videoTags) {
      if (attr(vTag, 'id') === 'lightbox-video') continue;
      const posterVal = attr(vTag, 'poster').trim();
      if (!posterVal) {
        fail(relative + ': <video> element is missing a poster image.');
      } else {
        try {
          const parsedPoster = new URL(posterVal, currentUrl);
          if (parsedPoster.origin === siteOrigin && !parsedPoster.pathname.startsWith('/media/') && !routeFile(parsedPoster.pathname)) {
            fail(relative + ': <video> poster asset does not exist in dist (' + parsedPoster.pathname + ').');
          }
        } catch {
          fail(relative + ': invalid <video> poster URL (' + posterVal + ').');
        }
      }
    }
  }

  if (html.includes('/images/placeholder.webp')) {
    fail(relative + ': references missing /images/placeholder.webp asset.');
  }
  if (/<div\b[^>]*\bdata-rp-carousel-item\b/i.test(html)) {
    fail(relative + ': carousel blueprint must use inert <template data-rp-carousel-item> instead of <div>.');
  }
}

const inlineScriptHashes = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const scriptMatches = html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi);
  for (const match of scriptMatches) {
    const attrs = match[1] || '';
    const body = match[2] || '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const typeVal = attr('<script ' + attrs + '>', 'type').trim().toLowerCase();
    if (typeVal === 'application/ld+json' || typeVal === 'application/json') continue;
    if (!body.trim()) continue;
    const digest = crypto.createHash('sha256').update(body, 'utf8').digest('base64');
    inlineScriptHashes.add(`'sha256-${digest}'`);
  }
}

const headersPath = path.join(root, 'public', '_headers');
const workerPath = path.join(root, 'src', 'worker.js');
if (fs.existsSync(headersPath)) {
  const headersRaw = fs.readFileSync(headersPath, 'utf8');
  if (/Content-Security-Policy-Report-Only:/i.test(headersRaw)) {
    fail('public/_headers must enforce Content-Security-Policy instead of Report-Only.');
  }
  const cspMatch = headersRaw.match(/^\s*Content-Security-Policy:\s*(.+)$/im);
  if (!cspMatch) {
    fail('public/_headers is missing enforcing Content-Security-Policy header.');
  } else {
    const scriptDirective = cspMatch[1].match(/script-src\s+([^;]+)/i)?.[1] || '';
    if (/'unsafe-inline'/i.test(scriptDirective)) {
      fail("public/_headers script-src must not permit 'unsafe-inline'.");
    }
    for (const hash of inlineScriptHashes) {
      if (!scriptDirective.includes(hash)) {
        fail('public/_headers script-src is missing built inline script hash ' + hash);
      }
    }
  }
}
if (fs.existsSync(workerPath)) {
  const workerRaw = fs.readFileSync(workerPath, 'utf8');
  if (/Content-Security-Policy-Report-Only/i.test(workerRaw)) {
    fail('src/worker.js must enforce Content-Security-Policy instead of Report-Only.');
  }
  if (/"script-src[^"]*'unsafe-inline'/i.test(workerRaw)) {
    fail("src/worker.js script-src must not permit 'unsafe-inline'.");
  }
  for (const hash of inlineScriptHashes) {
    if (!workerRaw.includes(hash)) {
      fail('src/worker.js script-src is missing built inline script hash ' + hash);
    }
  }
}

const astroAssetsDir = path.join(dist, '_astro');
if (fs.existsSync(astroAssetsDir)) {
  for (const assetName of fs.readdirSync(astroAssetsDir)) {
    if (!/\.(?:js|css)$/i.test(assetName)) continue;
    const raw = fs.readFileSync(path.join(astroAssetsDir, assetName), 'utf8');
    if (raw.includes('/images/placeholder.webp')) {
      fail('_astro/' + assetName + ' references missing /images/placeholder.webp asset.');
    }
  }
}

if (process.exitCode) process.exit(process.exitCode);
console.log(
  '[site-check] Passed: ' +
    htmlFiles.length +
    ' HTML pages, sitemap routes, robots/llms rules, raster OG metadata, JSON-LD, local links, enforcing CSP (' +
    inlineScriptHashes.size +
    ' script hashes), and media/template guards.'
);
