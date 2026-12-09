import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { formatResourceDate, resourceDisplayDate, resourceSlug } from '../lib/resource';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.href ?? 'https://hub.skillfoundry-web.workers.dev/').replace(/\/+$/, '');
  const resources = (await getCollection('resources'))
    .filter((entry) => !('draft' in entry.data && entry.data.draft === true))
    .sort((a, b) => resourceDisplayDate(b).getTime() - resourceDisplayDate(a).getTime());

  const resourceLines = resources.map((entry) => {
    const slug = resourceSlug(entry);
    const url = `${origin}/resources/${slug}/`;
    const updated = formatResourceDate(resourceDisplayDate(entry));
    const category = entry.data.category?.trim() || 'Workflow';
    const description = entry.data.description?.trim() || '';
    return `- [${entry.data.title}](${url}) (${category}, updated ${updated}): ${description}`;
  });

  const body = `# Skill Foundry

> Skill Foundry is a free, practical learning platform and resource library offering step-by-step guides, tested AI workflows, prompts, and real-world creative tutorials.

Canonical site: ${origin}/
Sitemap: ${origin}/sitemap.xml

## Core Pages

- [Homepage](${origin}/): Overview of Skill Foundry, learning approach, featured resources, and frequently asked questions.
- [Resources Library](${origin}/resources/): Searchable and filterable catalog of all published step-by-step workflows and tutorials.
- [Practical Guides & Skill Areas](${origin}/guides/): Skill categories and structured learning pathways.
- [About Skill Foundry](${origin}/about/): Mission, hands-on testing process, and how resources are prepared.
- [Frequently Asked Questions](${origin}/faq/): Answers on free access, tool requirements, testing standards, and usage rights.
- [Author Profile — Skill Foundry](${origin}/author/): Creator profile, expertise areas, and published resources.
- [Contact](${origin}/contact/): Contact form for resource questions, feedback, issue reports, and collaborations.

## Published Resources

${resourceLines.join('\n')}

## Policies

- [Terms of Use](${origin}/terms/): Permitted personal and educational use of Skill Foundry materials.
- [Privacy Policy](${origin}/privacy/): Information handling, Cloudflare infrastructure, and browser storage details.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
