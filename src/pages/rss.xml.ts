import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { resourceDisplayDate, resourceSlug } from '../lib/resource';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://hub.skillfoundry-web.workers.dev');
  const origin = base.href.replace(/\/+$/, '');
  const feedUrl = `${origin}/rss.xml`;

  const resources = (await getCollection('resources'))
    .filter((entry) => !('draft' in entry.data && entry.data.draft === true))
    .sort((a, b) => resourceDisplayDate(b).getTime() - resourceDisplayDate(a).getTime());

  const lastBuildDate =
    resources.length > 0
      ? resourceDisplayDate(resources[0]).toUTCString()
      : new Date().toUTCString();

  const itemsXml = resources
    .map((entry) => {
      const slug = resourceSlug(entry);
      const url = `${origin}/resources/${slug}/`;
      const pubDate = resourceDisplayDate(entry).toUTCString();
      const imageUrl = `${origin}/og/resources/${slug}.jpg`;
      const ogDiskPath = path.join(process.cwd(), 'public', 'og', 'resources', `${slug}.jpg`);
      let enclosureLength = 120000;
      try {
        if (fs.existsSync(ogDiskPath)) {
          enclosureLength = fs.statSync(ogDiskPath).size;
        }
      } catch {
        enclosureLength = 120000;
      }
      const tags = [entry.data.category, entry.data.tool, ...(entry.data.tags || [])]
        .filter(Boolean)
        .filter((v, i, arr) => arr.indexOf(v) === i);

      return `    <item>
      <title>${escapeXml(entry.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(entry.data.description)}</description>
      ${tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('\n      ')}
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" length="${enclosureLength}" />
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Skill Foundry — AI Workflows, Prompts &amp; Practical Guides</title>
    <link>${escapeXml(`${origin}/`)}</link>
    <description>Tested step-by-step AI video, image, automation, and creative workflows from Skill Foundry.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <image>
      <url>${escapeXml(`${origin}/og-image.png`)}</url>
      <title>Skill Foundry</title>
      <link>${escapeXml(`${origin}/`)}</link>
    </image>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
