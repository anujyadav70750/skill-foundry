/**
 * Shared client-side analytics helpers for live Popular (all-time views)
 * and Trending (rolling 7-day daily views) rankings across Skill Foundry.
 *
 * - Automatically chunks large slug lists (<= 80 slugs & <= 3800 query chars)
 *   so catalog scaling past 100 resources never silently drops items.
 * - Uses cache: 'no-store' so returning from a resource page reflects fresh views.
 * - Reports explicit { ok } status so UI can show an honest unavailable state
 *   instead of silently faking rankings on network failure.
 */

import { TRENDING_SLUG_RE, rankTrendingEntries } from './trending-ranking.js';

export interface TrendingRankEntry {
  slug: string;
  recentViews: number;
  previousViews: number;
  change: number;
}

export interface AllTimeViewsResult {
  ok: boolean;
  views: Record<string, number>;
}

export interface TrendingScoresResult {
  ok: boolean;
  items: TrendingRankEntry[];
  bySlug: Map<string, TrendingRankEntry>;
}

const MAX_SLUGS_PER_CHUNK = 80;
const MAX_ENCODED_QUERY_CHARS = 3800;

export function chunkSlugsForQuery(rawSlugs: string[]): string[][] {
  const unique: string[] = [];
  const seen = new Set<string>();

  for (const raw of rawSlugs) {
    const slug = String(raw || '').trim();
    if (!slug || slug.length > 180 || !TRENDING_SLUG_RE.test(slug) || seen.has(slug)) continue;
    seen.add(slug);
    unique.push(slug);
  }

  const chunks: string[][] = [];
  let current: string[] = [];
  let currentLength = 0;

  for (const slug of unique) {
    const addition = (current.length > 0 ? 3 : 0) + encodeURIComponent(slug).length;
    if (
      current.length > 0 &&
      (current.length >= MAX_SLUGS_PER_CHUNK || currentLength + addition > MAX_ENCODED_QUERY_CHARS)
    ) {
      chunks.push(current);
      current = [];
      currentLength = 0;
    }
    current.push(slug);
    currentLength += addition;
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks;
}

export async function fetchAllTimeViews(slugs: string[]): Promise<AllTimeViewsResult> {
  const chunks = chunkSlugsForQuery(slugs);
  if (chunks.length === 0) {
    return { ok: true, views: {} };
  }

  try {
    const responses = await Promise.all(
      chunks.map(async (chunk) => {
        const res = await fetch('/api/resource-views?slugs=' + encodeURIComponent(chunk.join(',')), {
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin',
          headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
        });
        if (!res.ok) throw new Error(`Views request failed (${res.status})`);
        return (await res.json()) as { views?: Record<string, unknown> };
      })
    );

    const merged: Record<string, number> = {};
    for (const payload of responses) {
      const viewsObj = payload && payload.views && typeof payload.views === 'object' ? payload.views : {};
      for (const [slug, count] of Object.entries(viewsObj)) {
        merged[slug] = Math.max(0, Math.floor(Number(count) || 0));
      }
    }

    return { ok: true, views: merged };
  } catch {
    return { ok: false, views: {} };
  }
}

export async function fetchTrendingScores(slugs: string[]): Promise<TrendingScoresResult> {
  const chunks = chunkSlugsForQuery(slugs);
  if (chunks.length === 0) {
    return { ok: true, items: [], bySlug: new Map() };
  }

  try {
    const responses = await Promise.all(
      chunks.map(async (chunk) => {
        const limit = chunk.length;
        const url =
          `/api/trending-resources?limit=${limit}&slugs=` + encodeURIComponent(chunk.join(','));
        const res = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin',
          headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
        });
        if (!res.ok) throw new Error(`Trending request failed (${res.status})`);
        return (await res.json()) as { items?: TrendingRankEntry[] };
      })
    );

    const allowedSet = new Set(chunks.flat());
    const bySlugRaw = new Map<string, TrendingRankEntry>();

    for (const payload of responses) {
      const items = Array.isArray(payload?.items) ? payload.items : [];
      for (const item of items) {
        const slug = String(item?.slug || '').trim();
        if (!slug || !allowedSet.has(slug)) continue;
        const recentViews = Math.max(0, Math.floor(Number(item?.recentViews) || 0));
        if (recentViews <= 0) continue;
        const previousViews = Math.max(0, Math.floor(Number(item?.previousViews) || 0));
        bySlugRaw.set(slug, {
          slug,
          recentViews,
          previousViews,
          change: recentViews - previousViews,
        });
      }
    }

    const totalEligible = bySlugRaw.size;
    const ranked = (
      totalEligible > 0
        ? rankTrendingEntries(Array.from(bySlugRaw.values()), totalEligible, Math.max(100, totalEligible))
        : []
    ) as TrendingRankEntry[];

    const bySlug = new Map<string, TrendingRankEntry>();
    for (const entry of ranked) {
      bySlug.set(entry.slug, entry);
    }

    return { ok: true, items: ranked, bySlug };
  } catch {
    return { ok: false, items: [], bySlug: new Map() };
  }
}
