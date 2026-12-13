export interface LinkableTool {
  name: string;
  url: string;
}

export interface TextSegment {
  text: string;
  url?: string;
  toolName?: string;
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const isSafeToolUrl = (url: string) => /^(?:https?:\/\/|\/)/i.test(url.trim());

/**
 * Splits plain reading prose into safe text and inline external tool-link segments
 * based strictly on the tools used in the current resource (longest name matched first,
 * case-insensitive, word-boundary safe).
 */
export function splitTextWithToolLinks(
  text: string,
  tools: LinkableTool[]
): TextSegment[] {
  const input = String(text ?? '');
  if (!input) return [];

  const uniqueTools = new Map<string, LinkableTool>();
  for (const tool of tools || []) {
    const name = String(tool?.name || '').trim();
    const url = String(tool?.url || '').trim();
    if (!name || !url || !isSafeToolUrl(url)) continue;
    const key = name.toLowerCase();
    if (!uniqueTools.has(key)) {
      uniqueTools.set(key, { name, url });
    }
  }

  if (uniqueTools.size === 0) {
    return [{ text: input }];
  }

  const orderedNames = Array.from(uniqueTools.values())
    .map((item) => item.name)
    .sort((a, b) => b.length - a.length);

  const pattern = new RegExp(
    `(?<![A-Za-z0-9])(${orderedNames.map(escapeRegex).join('|')})(?![A-Za-z0-9])`,
    'gi'
  );

  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    const start = match.index;
    const matchedText = match[0];
    if (start > lastIndex) {
      segments.push({ text: input.slice(lastIndex, start) });
    }
    const found = uniqueTools.get(matchedText.toLowerCase());
    if (found) {
      segments.push({
        text: matchedText,
        url: found.url,
        toolName: found.name,
      });
    } else {
      segments.push({ text: matchedText });
    }
    lastIndex = start + matchedText.length;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text: input }];
}
