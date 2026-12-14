import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? 'https://hub.skillfoundry-web.workers.dev/').replace(/\/+$/, '');
  const sitemap = `${origin}/sitemap.xml`;

  const allowedUserAgents = [
    '*',
    // OpenAI (ChatGPT Search + GPT model knowledge)
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    // Anthropic (Claude Search + Claude model knowledge)
    'Claude-SearchBot',
    'Claude-User',
    'ClaudeBot',
    'anthropic-ai',
    // Perplexity AI
    'PerplexityBot',
    'Perplexity-User',
    // Google Search, Images, Video, Discover & Gemini / AI Overviews
    'Googlebot',
    'Googlebot-Image',
    'Googlebot-Video',
    'Google-Extended',
    'GoogleOther',
    // Microsoft Bing & Copilot
    'Bingbot',
    // Apple Intelligence & Siri / Spotlight
    'Applebot',
    'Applebot-Extended',
    // Meta AI, DuckDuckGo AI, Amazon, Common Crawl
    'Meta-ExternalAgent',
    'Meta-ExternalFetcher',
    'DuckAssistBot',
    'Amazonbot',
    'CCBot',
  ];

  const blocks = allowedUserAgents.map(
    (agent) => `User-agent: ${agent}
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /api/`
  );

  const body = `# Skill Foundry — Public Search & AI Discovery Policy
# Full AI reference index: ${origin}/llms.txt
# Complete AI workflow documentation: ${origin}/llms-full.txt
# Resource RSS feed: ${origin}/rss.xml

${blocks.join('\n\n')}

Sitemap: ${sitemap}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
