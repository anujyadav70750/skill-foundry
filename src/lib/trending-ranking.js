/**
 * Shared rolling 7-day trending calculation helpers for Skill Foundry.
 *
 * Used by:
 * - Cloudflare Worker (/api/trending-resources)
 * - Local Astro dev middleware (astro.config.mjs)
 * - Automated verification tests
 *
 * Ranking rules:
 * - Rolling 7-day recent window vs preceding 7-day window (UTC calendar dates).
 * - Only resources with recentViews > 0 are eligible.
 * - Primary ranking: recentViews DESC (never lifetime views).
 * - Tie-breaker: positive growth over the preceding 7-day period, then larger change DESC, then slug ASC.
 * - Does not rank by percentage growth (avoids misleading spikes on small counts).
 */

export const TRENDING_WINDOW_DAYS = 7;
export const DEFAULT_TRENDING_LIMIT = 12;
export const MAX_TRENDING_LIMIT = 24;
export const MAX_TRENDING_SLUGS_LIMIT = 100;
export const DEFAULT_HOMEPAGE_TRENDING_MAX = 6;
export const TRENDING_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseValidSlugsParam(raw, maxCount = MAX_TRENDING_SLUGS_LIMIT, maxRawLength = 6000) {
  const input = String(raw || '');
  if (!input || input.length > maxRawLength) return [];
  const unique = [];
  const seen = new Set();
  for (const part of input.split(',')) {
    const slug = part.trim();
    if (!slug || slug.length > 180 || !TRENDING_SLUG_RE.test(slug) || seen.has(slug)) continue;
    seen.add(slug);
    unique.push(slug);
    if (unique.length >= maxCount) break;
  }
  return unique;
}

export function formatUtcDate(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return date.toISOString().slice(0, 10);
}

export function addUtcDays(dateInput, deltaDays) {
  const base = dateInput instanceof Date ? new Date(dateInput.getTime()) : new Date(dateInput);
  base.setUTCHours(0, 0, 0, 0);
  base.setUTCDate(base.getUTCDate() + deltaDays);
  return base;
}

/**
 * Computes inclusive UTC date boundaries for:
 * - recent window: [today - (windowDays - 1), today]  (7 inclusive days)
 * - previous window: [today - (2 * windowDays - 1), today - windowDays]  (preceding 7 inclusive days)
 */
export function getTrendingDateWindows(now = new Date(), windowDays = TRENDING_WINDOW_DAYS) {
  const days = Math.max(1, Math.floor(Number(windowDays) || TRENDING_WINDOW_DAYS));
  const recentEndDate = addUtcDays(now, 0);
  const recentStartDate = addUtcDays(recentEndDate, -(days - 1));
  const previousEndDate = addUtcDays(recentStartDate, -1);
  const previousStartDate = addUtcDays(previousEndDate, -(days - 1));

  return {
    windowDays: days,
    recentStart: formatUtcDate(recentStartDate),
    recentEnd: formatUtcDate(recentEndDate),
    previousStart: formatUtcDate(previousStartDate),
    previousEnd: formatUtcDate(previousEndDate),
  };
}

export function clampTrendingLimit(
  rawLimit,
  fallback = DEFAULT_TRENDING_LIMIT,
  maxLimit = MAX_TRENDING_LIMIT
) {
  const safeMax = Math.max(1, Math.floor(Number(maxLimit) || MAX_TRENDING_LIMIT));
  const safeFallback = Math.min(safeMax, Math.max(1, Math.floor(Number(fallback) || DEFAULT_TRENDING_LIMIT)));
  if (rawLimit === null || rawLimit === undefined || rawLimit === '') return safeFallback;
  const parsed = Number.parseInt(String(rawLimit), 10);
  if (!Number.isFinite(parsed) || parsed < 1) return safeFallback;
  return Math.min(safeMax, parsed);
}

/**
 * Normalizes and ranks raw aggregated rows ({ slug, recent_views|recentViews, previous_views|previousViews }).
 */
export function rankTrendingEntries(
  rows,
  limit = DEFAULT_TRENDING_LIMIT,
  maxLimit = MAX_TRENDING_LIMIT
) {
  const safeLimit = clampTrendingLimit(limit, DEFAULT_TRENDING_LIMIT, maxLimit);
  const normalized = [];

  for (const row of Array.isArray(rows) ? rows : []) {
    const slug = String(row?.slug || '').trim();
    if (!TRENDING_SLUG_RE.test(slug) || slug.length > 180) continue;

    const recentViews = Math.max(0, Math.floor(Number(row?.recent_views ?? row?.recentViews ?? 0) || 0));
    const previousViews = Math.max(0, Math.floor(Number(row?.previous_views ?? row?.previousViews ?? 0) || 0));
    if (recentViews <= 0) continue;

    const change = recentViews - previousViews;
    normalized.push({
      slug,
      recentViews,
      previousViews,
      change,
    });
  }

  normalized.sort((a, b) => {
    // Primary ranking: recent 7-day views DESC
    if (b.recentViews !== a.recentViews) return b.recentViews - a.recentViews;
    // Tie-breaker 1: positive growth over previous 7-day period preferred
    const aPositive = a.change > 0 ? 1 : 0;
    const bPositive = b.change > 0 ? 1 : 0;
    if (bPositive !== aPositive) return bPositive - aPositive;
    // Tie-breaker 2: larger numeric change DESC
    if (b.change !== a.change) return b.change - a.change;
    // Deterministic fallback
    return a.slug.localeCompare(b.slug);
  });

  return normalized.slice(0, safeLimit);
}

/**
 * Aggregates raw daily records ({ slug, view_date|viewDate, views }) over the rolling window
 * and returns ranked trending items. Mirrors the exact SQL query used in D1.
 */
export function computeTrendingFromDailyRows(
  dailyRows,
  now = new Date(),
  limit = DEFAULT_TRENDING_LIMIT,
  windowDays = TRENDING_WINDOW_DAYS
) {
  const period = getTrendingDateWindows(now, windowDays);
  const bySlug = new Map();

  for (const row of Array.isArray(dailyRows) ? dailyRows : []) {
    const slug = String(row?.slug || '').trim();
    const viewDate = String(row?.view_date ?? row?.viewDate ?? '').trim();
    const views = Math.max(0, Math.floor(Number(row?.views ?? 0) || 0));
    if (!TRENDING_SLUG_RE.test(slug) || !/^\d{4}-\d{2}-\d{2}$/.test(viewDate) || views <= 0) continue;
    if (viewDate < period.previousStart || viewDate > period.recentEnd) continue;

    let entry = bySlug.get(slug);
    if (!entry) {
      entry = { slug, recentViews: 0, previousViews: 0 };
      bySlug.set(slug, entry);
    }

    if (viewDate >= period.recentStart && viewDate <= period.recentEnd) {
      entry.recentViews += views;
    } else if (viewDate >= period.previousStart && viewDate <= period.previousEnd) {
      entry.previousViews += views;
    }
  }

  return {
    items: rankTrendingEntries(Array.from(bySlug.values()), limit),
    windowDays: period.windowDays,
    period: {
      recentStart: period.recentStart,
      recentEnd: period.recentEnd,
      previousStart: period.previousStart,
      previousEnd: period.previousEnd,
    },
  };
}

/**
 * Maps ranked API items to published resource metadata by slug.
 * Excludes unpublished, draft, or unknown slugs automatically.
 */
export function mapTrendingItemsToPublishedCatalog(
  trendingItems,
  publishedBySlug,
  maxItems = DEFAULT_HOMEPAGE_TRENDING_MAX
) {
  const results = [];
  const seen = new Set();
  const limit = Math.max(1, Math.floor(Number(maxItems) || DEFAULT_HOMEPAGE_TRENDING_MAX));

  for (const item of Array.isArray(trendingItems) ? trendingItems : []) {
    const slug = String(item?.slug || '').trim();
    const recentViews = Math.max(0, Math.floor(Number(item?.recentViews ?? 0) || 0));
    if (!slug || recentViews <= 0 || seen.has(slug)) continue;

    const meta = publishedBySlug instanceof Map ? publishedBySlug.get(slug) : publishedBySlug?.[slug];
    if (!meta) continue;

    seen.add(slug);
    results.push({
      ...meta,
      recentViews,
      previousViews: Math.max(0, Math.floor(Number(item?.previousViews ?? 0) || 0)),
      change: Number(item?.change ?? 0) || 0,
    });

    if (results.length >= limit) break;
  }

  return results;
}
