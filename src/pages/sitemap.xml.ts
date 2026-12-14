import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { resourceDisplayDate, resourceHeroImage, resourceSlug } from '../lib/resource';
import { authorPath } from '../lib/author';
import { AUTHOR_PROFILES } from '../data/authors';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const isPublicFile = (webPath: string | null | undefined): string | null => {
  const clean = String(webPath || '').trim().split(/[?#]/, 1)[0];
  if (!clean.startsWith('/') || clean.startsWith('/media/') || /\.svg$/i.test(clean)) return null;
  const fullPath = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ''));
  return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile() ? clean : null;
};

interface SitemapImage {
  loc: string;
  title?: string;
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
  images?: SitemapImage[];
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://hub.skillfoundry-web.workers.dev');
  const resources = (await getCollection('resources'))
    .filter((resource) => !('draft' in resource.data && resource.data.draft === true))
    .sort((a, b) => resourceDisplayDate(b).getTime() - resourceDisplayDate(a).getTime());

  const latestMod =
    resources.length > 0
      ? resourceDisplayDate(resources[0]).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0];

  const staticEntries: Array<{
    path: string;
    lastmod?: string;
    changefreq: string;
    priority: string;
    images?: SitemapImage[];
  }> = [
    {
      path: '/',
      lastmod: latestMod,
      changefreq: 'weekly',
      priority: '1.0',
      images: [{ loc: new URL('/og-image.png', base).href, title: 'Skill Foundry' }],
    },
    {
      path: '/resources/',
      lastmod: latestMod,
      changefreq: 'weekly',
      priority: '0.9',
      images: [{ loc: new URL('/og-image.png', base).href, title: 'Skill Foundry Resources Library' }],
    },
    {
      path: '/guides/',
      lastmod: latestMod,
      changefreq: 'weekly',
      priority: '0.85',
    },
    {
      path: '/faq/',
      lastmod: latestMod,
      changefreq: 'monthly',
      priority: '0.7',
    },
    {
      path: '/about/',
      lastmod: latestMod,
      changefreq: 'monthly',
      priority: '0.7',
      images: [
        ...(isPublicFile('/og/about.jpg')
          ? [{ loc: new URL('/og/about.jpg', base).href, title: 'About Skill Foundry' }]
          : []),
      ],
    },
    {
      path: '/contact/',
      changefreq: 'monthly',
      priority: '0.5',
    },
    {
      path: '/privacy/',
      changefreq: 'yearly',
      priority: '0.3',
    },
    {
      path: '/terms/',
      changefreq: 'yearly',
      priority: '0.3',
    },
  ];

  const authorEntries: SitemapEntry[] = Object.values(AUTHOR_PROFILES).map((profile) => {
    const profileBase = authorPath(profile.id);
    const authorOg = isPublicFile(`/og/authors/${profile.id}.jpg`);
    const authorImages: SitemapImage[] = authorOg
      ? [{ loc: new URL(authorOg, base).href, title: profile.name }]
      : [];

    return {
      loc: new URL(profileBase, base).href,
      lastmod: latestMod,
      changefreq: 'weekly',
      priority: '0.7',
      images: authorImages,
    };
  });

  const resourceEntries: SitemapEntry[] = resources.map((resource) => {
    const slug = resourceSlug(resource);
    const ogCard = isPublicFile(`/og/resources/${slug}.jpg`);
    const hero = isPublicFile(resourceHeroImage(resource));
    const inputFiles = (resource.data.inputImages || [])
      .map((src) => isPublicFile(src))
      .filter((src): src is string => Boolean(src));
    const uniqueImagePaths = [...new Set([ogCard, hero, ...inputFiles].filter((p): p is string => Boolean(p)))];

    return {
      loc: new URL(`/resources/${slug}/`, base).href,
      lastmod: resourceDisplayDate(resource).toISOString().split('T')[0],
      changefreq: 'monthly',
      priority: '0.95',
      images: uniqueImagePaths.map((imgPath) => ({
        loc: new URL(imgPath, base).href,
        title: resource.data.title,
      })),
    };
  });

  const entries: SitemapEntry[] = [
    ...staticEntries.map((entry) => ({
      loc: new URL(entry.path, base).href,
      lastmod: entry.lastmod,
      changefreq: entry.changefreq,
      priority: entry.priority,
      images: entry.images,
    })),
    ...authorEntries,
    ...resourceEntries,
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map((entry) => {
    const imageXml = (entry.images ?? [])
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>${img.title ? `\n      <image:title>${escapeXml(img.title)}</image:title>` : ''}
    </image:image>`
      )
      .join('\n');

    return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ''}${entry.changefreq ? `\n    <changefreq>${entry.changefreq}</changefreq>` : ''}${entry.priority ? `\n    <priority>${entry.priority}</priority>` : ''}${imageXml ? `\n${imageXml}` : ''}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
