import { getCollection, type CollectionEntry } from 'astro:content';
import {
  PLACEHOLDER_IMAGE,
  formatResourceDate,
  resourceDisplayDate,
  resourceDisplayImage,
  resourceDisplaySrcSet,
  resourceHeroImage,
  resourceImageAlt,
  resourceSlug,
  resourceThumbnail,
} from './resource';
import { SKILL_FOUNDRY_AUTHOR_ID } from './author';

export interface RedesignCategoryThumbnail {
  src: string;
  srcSet?: string;
  alt: string;
  isPlaceholder?: boolean;
}

export interface RedesignSkillCategory {
  id: number;
  title: string;
  href: string;
  thumbnails: [RedesignCategoryThumbnail, RedesignCategoryThumbnail, RedesignCategoryThumbnail];
}

export interface RedesignTrendingResource {
  slug: string;
  href: string;
  title: string;
  description: string;
  thumbnail: string;
  srcSet: string;
  alt: string;
  tags: string[];
}

export interface RedesignLatestResource {
  slug: string;
  href: string;
  category: string;
  title: string;
  author: string;
  date: string;
  dateIso: string;
  thumbnail: string;
  srcSet?: string;
  alt: string;
}

interface SkillCategoryConfig {
  id: number;
  title: string;
  matchCategories: string[];
}

const SKILL_CATEGORY_CONFIGS: SkillCategoryConfig[] = [
  {
    id: 0,
    title: 'AI Video',
    matchCategories: ['ai video'],
  },
  {
    id: 1,
    title: 'AI Images',
    matchCategories: ['ai images', 'ai image'],
  },
  {
    id: 2,
    title: 'Automation',
    matchCategories: ['automation', 'ai automation'],
  },
  {
    id: 3,
    title: 'Video Editing',
    matchCategories: ['video editing', 'content creation & editing'],
  },
];

export function formatAuthorDisplayName(authorId: string | undefined): string {
  const normalized = authorId?.trim().toLowerCase() ?? '';
  if (!normalized || normalized === SKILL_FOUNDRY_AUTHOR_ID) {
    return 'Skill Foundry';
  }
  return normalized
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function formatTagLabel(raw: string): string {
  const trimmed = raw.trim();
  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(trimmed)) {
    return trimmed
      .split('-')
      .map((part) => (part === 'ai' ? 'AI' : part.charAt(0).toUpperCase() + part.slice(1)))
      .join(' ');
  }
  return trimmed;
}

function collectTrendingTags(resource: CollectionEntry<'resources'>): string[] {
  const candidates: string[] = [
    resource.data.category,
    resource.data.tool,
    ...(resource.data.toolsUsed ?? []).map((tool) => tool.name),
    ...(resource.data.tags ?? []).map(formatTagLabel),
  ];

  const seen = new Set<string>();
  const uniqueTags: string[] = [];

  for (const raw of candidates) {
    const label = raw?.trim();
    if (!label) continue;
    const key = label.toLowerCase().replace(/[\s_-]+/g, ' ');
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueTags.push(label);
    if (uniqueTags.length >= 3) break;
  }

  return uniqueTags;
}

export async function getPublishedResources(): Promise<CollectionEntry<'resources'>[]> {
  const allResources = await getCollection('resources');
  return allResources
    .filter((resource) => !('draft' in resource.data && resource.data.draft === true))
    .sort((a, b) => resourceDisplayDate(b).valueOf() - resourceDisplayDate(a).valueOf());
}

export async function getRedesignSkillCategories(): Promise<RedesignSkillCategory[]> {
  const published = await getPublishedResources();

  return SKILL_CATEGORY_CONFIGS.map((config) => {
    const matching = published.filter((resource) => {
      const normalized = resource.data.category?.trim().toLowerCase() ?? '';
      return config.matchCategories.includes(normalized);
    });

    const thumbs: RedesignCategoryThumbnail[] = matching.slice(0, 3).map((resource, idx) => {
      const heroImg = resourceHeroImage(resource);
      return {
        src: idx === 0 ? resourceDisplayImage(heroImg, 640) : resourceDisplayImage(heroImg, 480),
        srcSet: resourceDisplaySrcSet(heroImg, idx === 0 ? [320, 480, 640] : [320, 480]),
        alt: resourceImageAlt(resource),
      };
    });

    while (thumbs.length < 3) {
      thumbs.push({
        src: PLACEHOLDER_IMAGE,
        isPlaceholder: true,
        alt:
          matching.length === 0
            ? `Skill Foundry placeholder preview for ${config.title}; resources are being prepared`
            : `Skill Foundry placeholder preview for upcoming ${config.title} resource`,
      });
    }

    return {
      id: config.id,
      title: config.title,
      href: `/resources/?category=${encodeURIComponent(config.title)}`,
      thumbnails: [thumbs[0], thumbs[1], thumbs[2]],
    };
  });
}

/**
 * Returns metadata for all published resources so the homepage Trending Resources
 * section can map live /api/trending-resources rankings automatically by slug.
 */
export async function getRedesignTrendingCatalog(): Promise<RedesignTrendingResource[]> {
  const published = await getPublishedResources();

  return published.map((resource) => {
    const slug = resourceSlug(resource);

    return {
      slug,
      href: `/resources/${slug}/`,
      title: resource.data.title,
      description: resource.data.description,
      thumbnail: resourceThumbnail(resource),
      srcSet: resourceDisplaySrcSet(resourceHeroImage(resource), [320, 480, 640]) ?? '',
      alt: resourceImageAlt(resource),
      tags: collectTrendingTags(resource),
    };
  });
}

export async function getRedesignLatestResources(): Promise<RedesignLatestResource[]> {
  const published = await getPublishedResources();

  return published.map((resource) => {
    const slug = resourceSlug(resource);
    const displayDate = resourceDisplayDate(resource);

    return {
      slug,
      href: `/resources/${slug}/`,
      category: resource.data.category,
      title: resource.data.title,
      author: formatAuthorDisplayName(resource.data.authorId),
      date: formatResourceDate(displayDate),
      dateIso: displayDate.toISOString(),
      thumbnail: resourceThumbnail(resource),
      srcSet:
        resourceDisplaySrcSet(
          resource.data.heroImage || resource.data.thumbnail || resource.data.inputImage
        ) ?? '',
      alt: resourceImageAlt(resource),
    };
  });
}

export interface RedesignWhyStat {
  value: number;
  label: string;
}

export async function getRedesignWhyStats(): Promise<RedesignWhyStat[]> {
  const published = await getPublishedResources();

  const knownCategoryAliases = new Set(
    SKILL_CATEGORY_CONFIGS.flatMap((config) => config.matchCategories)
  );
  const additionalPublishedCategories = new Set<string>();

  for (const resource of published) {
    const normalized = resource.data.category?.trim().toLowerCase() ?? '';
    if (normalized && !knownCategoryAliases.has(normalized)) {
      additionalPublishedCategories.add(normalized);
    }
  }

  const totalCategories = SKILL_CATEGORY_CONFIGS.length + additionalPublishedCategories.size;

  return [
    {
      value: published.length,
      label: 'Live Resources',
    },
    {
      value: totalCategories,
      label: 'Categories',
    },
  ];
}
