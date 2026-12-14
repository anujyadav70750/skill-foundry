import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FAQ_DATA } from '../data/faqs';
import { AUTHOR_PROFILES } from '../data/authors';
import { formatResourceDate, resourceDisplayDate, resourceSlug } from '../lib/resource';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.href ?? 'https://hub.skillfoundry-web.workers.dev/').replace(/\/+$/, '');
  const resources = (await getCollection('resources'))
    .filter((entry) => !('draft' in entry.data && entry.data.draft === true))
    .sort((a, b) => resourceDisplayDate(b).getTime() - resourceDisplayDate(a).getTime());

  const brandAuthor = AUTHOR_PROFILES['skill-foundry'];

  const resourceSections = resources.map((entry) => {
    const slug = resourceSlug(entry);
    const url = `${origin}/resources/${slug}/`;
    const published = formatResourceDate(entry.data.date);
    const updated = formatResourceDate(resourceDisplayDate(entry));
    const tools = (entry.data.toolsUsed || []).map((t) =>
      `- ${t.name}${t.url ? ` (${t.url})` : ''}: ${t.purpose}`
    );

    const stepsText = (entry.data.steps || []).map((step, idx) => {
      const settings = (step.settings || [])
        .map((s) => `${s.label}: ${s.value}`)
        .join(' | ');
      const guide = (step.guidePoints || []).map((pt) => `  - ${pt}`).join('\n');
      const process = String(step.process || '').trim();
      const label = step.actionType === 'instructions' ? 'Instructions' : 'Prompt';

      return [
        `#### Step ${idx + 1}: ${step.title}`,
        step.tool ? `- Tool: ${step.tool}` : '',
        step.purpose || step.description ? `- Purpose: ${step.purpose || step.description}` : '',
        step.whatToDo ? `- Summary: ${step.whatToDo}` : '',
        settings ? `- Settings: ${settings}` : '',
        guide ? `- How to follow:\n${guide}` : '',
        process ? `- ${label}:\n\`\`\`\n${process}\n\`\`\`` : '',
      ]
        .filter(Boolean)
        .join('\n');
    });

    const tips = (entry.data.tips || []).map((tip) => `- ${tip}`).join('\n');

    return [
      `## ${entry.data.title}`,
      `URL: ${url}`,
      `Category: ${entry.data.category} | Primary Tool: ${entry.data.tool} | Published: ${published} | Updated: ${updated}`,
      entry.data.tags?.length ? `Tags: ${entry.data.tags.join(', ')}` : '',
      '',
      `Overview: ${entry.data.description}`,
      entry.data.whatItDoes ? `What it achieves: ${entry.data.whatItDoes}` : '',
      entry.data.intro ? `Prerequisites: ${entry.data.intro}` : '',
      tools.length ? `\n### Tools Used\n${tools.join('\n')}` : '',
      stepsText.length ? `\n### Step-by-Step Workflow\n${stepsText.join('\n\n')}` : '',
      tips ? `\n### Tips for Best Results\n${tips}` : '',
    ]
      .filter((line) => line !== undefined)
      .join('\n');
  });

  const faqLines = FAQ_DATA.map((faq) => `### ${faq.question}\n${faq.answer}`).join('\n\n');

  const body = `# Skill Foundry — Complete Documentation & Workflow Library

> Skill Foundry (${origin}/) is a free creative and AI learning hub built around tested, step-by-step workflows, prompts, tool settings, and reproducible tutorials.

Author & Publisher: ${brandAuthor?.name || 'Skill Foundry'} (${brandAuthor?.instagramUrl || origin + '/author/'})
Summary Index: ${origin}/llms.txt
Sitemap: ${origin}/sitemap.xml
RSS Feed: ${origin}/rss.xml

---

# Published Tutorials & Complete Workflows

${resourceSections.join('\n\n---\n\n')}

---

# Frequently Asked Questions

${faqLines}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
