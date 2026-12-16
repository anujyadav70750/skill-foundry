export const ALLOWED_RESOURCE_CATEGORIES = [
  'AI Video',
  'AI Images',
  'Automation',
  'Video Editing',
  'Prompt Systems',
  'AI Tools',
  'Creative Workflows',
  'Productivity',
];

export const REGISTERED_AUTHOR_IDS = new Set(['skill-foundry']);

export const ALLOWED_FRONTMATTER_KEYS = new Set([
  'title',
  'slug',
  'authorId',
  'description',
  'category',
  'tool',
  'toolUrl',
  'toolAffiliate',
  'date',
  'modifiedDate',
  'thumbnail',
  'thumbnailRatio',
  'thumbnailPositionX',
  'thumbnailPositionY',
  'heroImage',
  'inputImage',
  'inputImages',
  'inputImageRatios',
  'resultImages',
  'resultImageRatios',
  'imageAlt',
  'intro',
  'whatItDoes',
  'whatYouGet',
  'toolsUsed',
  'prompt',
  'videoEmbedUrl',
  'originalVideoUrl',
  'instagramReelUrl',
  'instagramHandle',
  'instagramAudio',
  'finalTitle',
  'finalDescription',
  'steps',
  'tips',
  'relatedResources',
  'tags',
  'seoTitle',
  'seoDescription',
  'featured',
]);

export const TRUSTED_VIDEO_EMBED_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
  'www.instagram.com',
  'instagram.com',
  'www.tiktok.com',
  'drive.google.com',
]);

export function sanitizeControlChars(value) {
  return String(value ?? '').replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim();
}

export function isSafeLocalAssetPath(value) {
  const text = String(value ?? '').trim();
  if (!text || text.length > 512) return false;
  if (!text.startsWith('/') || text.startsWith('//')) return false;
  if (/[\u0000-\u001F\u007F\\]/.test(text)) return false;
  const cleanPath = text.split(/[?#]/, 1)[0];
  const segments = cleanPath.split('/');
  if (segments.some((seg) => seg === '..' || seg === '.')) return false;
  if (/^\/(?:images|media\/images|videos|pdfs|logos)\/[A-Za-z0-9._/-]+$/.test(cleanPath)) return true;
  if (/^\/[A-Za-z0-9._-]+\.(?:png|jpe?g|webp|svg|gif|mp4|webm|mov|m4v|pdf)$/i.test(cleanPath)) return true;
  return false;
}

export function isSafeHttpsUrl(value) {
  const text = String(value ?? '').trim();
  if (!text || text.length > 2048) return false;
  if (/[\u0000-\u001F\u007F]/.test(text)) return false;
  let parsed;
  try {
    parsed = new URL(text);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password) return false;
  const host = parsed.hostname.toLowerCase();
  if (!host || host.includes(':')) return false;
  return true;
}

export function isSafeMediaUrl(value) {
  return isSafeLocalAssetPath(value) || isSafeHttpsUrl(value);
}

export function isSafeVideoEmbedUrl(value) {
  const text = String(value ?? '').trim();
  if (isSafeLocalAssetPath(text)) return true;
  if (!isSafeHttpsUrl(text)) return false;
  try {
    const parsed = new URL(text);
    const host = parsed.hostname.toLowerCase();
    return TRUSTED_VIDEO_EMBED_HOSTS.has(host);
  } catch {
    return false;
  }
}

export function sanitizeHrefUrl(value, fallback = '#') {
  const text = String(value ?? '').trim();
  if (!text) return fallback;
  if (text.startsWith('#') && /^#[A-Za-z0-9_-]+$/.test(text)) return text;
  if (text.startsWith('/') && !text.startsWith('//') && !/[\u0000-\u001F\u007F\\]/.test(text)) {
    const clean = text.split(/[?#]/, 1)[0];
    if (!clean.split('/').some((seg) => seg === '..' || seg === '.')) return text;
  }
  if (isSafeHttpsUrl(text)) return text;
  return fallback;
}

export function sanitizeMediaSrc(value, fallback = '') {
  const text = String(value ?? '').trim();
  if (!text) return fallback;
  return isSafeMediaUrl(text) ? text : fallback;
}

export function sanitizeEmbedSrc(value, fallback = '') {
  const text = String(value ?? '').trim();
  if (!text) return fallback;
  return isSafeVideoEmbedUrl(text) ? text : fallback;
}

function unquoteYamlScalar(rawValue) {
  const raw = String(rawValue ?? '').trim();
  if (!raw || raw === 'null' || raw === '~') return '';
  if (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) {
    try {
      return String(JSON.parse(raw));
    } catch {
      return raw.slice(1, -1);
    }
  }
  if (raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2) {
    return raw.slice(1, -1).replace(/''/g, "'");
  }
  return raw;
}

function extractInlineArrayItems(rawArray) {
  const trimmed = String(rawArray ?? '').trim();
  if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) return null;
  try {
    const parsed = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed.map((item) => String(item ?? '')) : null;
  } catch {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => unquoteYamlScalar(item));
  }
}

function parseTopLevelYamlEntries(yaml) {
  const entries = new Map();
  const lines = String(yaml || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const match = line.match(/^([A-Za-z0-9_]+):(.*)$/);
    if (!match) continue;
    const key = match[1];
    const rest = match[2].trim();
    if (!entries.has(key)) entries.set(key, []);
    entries.get(key).push({ lineNumber: i + 1, rawValue: rest });
  }
  return entries;
}

function containsActiveHtmlPayload(text) {
  const sample = String(text || '');
  if (/<\s*script\b/i.test(sample)) return true;
  if (/<\s*iframe\b/i.test(sample)) return true;
  if (/<\s*(?:object|embed|applet|meta|base)\b/i.test(sample)) return true;
  if (/(?:^|[\s"'`(])javascript\s*:/i.test(sample)) return true;
  if (/(?:^|[\s"'`(])vbscript\s*:/i.test(sample)) return true;
  if (/(?:^|[\s"'`(])data\s*:\s*text\/html/i.test(sample)) return true;
  if (/\son(?:error|load|click|mouseover|focus|mouseenter)\s*=/i.test(sample)) return true;
  return false;
}

export function validatePublishedResourceMarkdown(content, expectedSlug = '') {
  const raw = String(content || '');
  const match = raw.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return 'Resource content is missing valid YAML frontmatter.';
  const yaml = match[1];
  const body = match[2] || '';

  if (containsActiveHtmlPayload(raw)) {
    return 'Resource content contains disallowed active HTML or script URLs.';
  }

  const lines = yaml.split(/\r?\n/);
  const topKeys = parseTopLevelYamlEntries(yaml);

  for (const key of topKeys.keys()) {
    if (!ALLOWED_FRONTMATTER_KEYS.has(key)) {
      return `Unsupported resource field "${key}".`;
    }
  }

  const getScalar = (key) => {
    const list = topKeys.get(key);
    return list && list.length ? unquoteYamlScalar(list[0].rawValue) : '';
  };

  const title = getScalar('title').trim();
  const fmSlug = getScalar('slug').trim();
  const authorId = getScalar('authorId').trim();
  const description = getScalar('description').trim();
  const category = getScalar('category').trim();
  const date = getScalar('date').trim();
  const modifiedDate = getScalar('modifiedDate').trim();
  const featuredRaw = topKeys.get('featured')?.[0]?.rawValue?.trim() || '';
  const affiliateRaw = topKeys.get('toolAffiliate')?.[0]?.rawValue?.trim() || '';

  if (!title || title.length > 200) return 'Resource frontmatter must include a valid title (1-200 characters).';
  if (fmSlug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fmSlug)) return 'Resource frontmatter slug is invalid.';
  if (expectedSlug && fmSlug && fmSlug !== expectedSlug) return 'Resource frontmatter slug must match the URL slug.';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(authorId)) return 'Resource frontmatter must include a valid authorId.';
  if (!REGISTERED_AUTHOR_IDS.has(authorId)) {
    return `Unknown authorId "${authorId}". Registered authors: ${[...REGISTERED_AUTHOR_IDS].join(', ')}.`;
  }
  if (!description || description.length > 500) return 'Resource frontmatter must include a valid description (1-500 characters).';
  if (!ALLOWED_RESOURCE_CATEGORIES.includes(category)) return 'Resource frontmatter must use a supported category.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    return 'Resource frontmatter must include a valid YYYY-MM-DD date.';
  }
  if (modifiedDate && (!/^\d{4}-\d{2}-\d{2}$/.test(modifiedDate) || Number.isNaN(Date.parse(modifiedDate)))) {
    return 'Resource modifiedDate must use YYYY-MM-DD format.';
  }
  if (featuredRaw && !['true', 'false'].includes(featuredRaw)) {
    return 'Resource featured flag must be true or false.';
  }
  if (affiliateRaw && !['true', 'false'].includes(affiliateRaw)) {
    return 'Resource toolAffiliate flag must be true or false.';
  }

  // Validate all scalar and nested URL-bearing fields in frontmatter
  const mediaKeys = new Set([
    'thumbnail',
    'heroImage',
    'inputImage',
    'outputSrc',
    'outputPreviewSrc',
    'src',
  ]);
  const httpsKeys = new Set([
    'toolUrl',
    'originalVideoUrl',
    'instagramReelUrl',
    'downloadUrl',
    'url',
  ]);
  const embedKeys = new Set(['videoEmbedUrl']);
  const mediaArrayKeys = new Set(['inputImages', 'resultImages']);

  let activeArrayKey = '';
  for (const line of lines) {
    const topArrayMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (topArrayMatch) {
      activeArrayKey = topArrayMatch[1];
      const val = topArrayMatch[2].trim();
      if (mediaArrayKeys.has(activeArrayKey) && val.startsWith('[')) {
        const items = extractInlineArrayItems(val);
        if (!items) return `Invalid array syntax for ${activeArrayKey}.`;
        for (const item of items) {
          if (item && !isSafeMediaUrl(item)) {
            return `Unsafe image URL in ${activeArrayKey}. Use an uploaded /images/ path or https:// URL.`;
          }
        }
        activeArrayKey = '';
      }
    } else if (/^\s+-\s+/.test(line) && mediaArrayKeys.has(activeArrayKey)) {
      const item = unquoteYamlScalar(line.replace(/^\s+-\s+/, ''));
      if (item && !isSafeMediaUrl(item)) {
        return `Unsafe image URL in ${activeArrayKey}. Use an uploaded /images/ path or https:// URL.`;
      }
    }

    const kvMatch = line.match(/^\s*(?:-\s*)?([A-Za-z0-9_]+):\s*(.+)$/);
    if (!kvMatch) continue;
    const field = kvMatch[1];
    const value = unquoteYamlScalar(kvMatch[2]).trim();
    if (!value) continue;

    if (mediaKeys.has(field) && !isSafeMediaUrl(value)) {
      return `Unsafe media path or URL in "${field}". Use an uploaded /images/ path or https:// URL.`;
    }
    if (httpsKeys.has(field) && !isSafeHttpsUrl(value)) {
      return `Unsafe external URL in "${field}". Only https:// URLs are allowed.`;
    }
    if (embedKeys.has(field) && !isSafeVideoEmbedUrl(value)) {
      return 'Unsafe tutorial URL in "videoEmbedUrl". Only trusted https:// video embeds or local /videos/ paths are allowed.';
    }
  }

  if (body.length > 100 * 1024) {
    return 'Resource markdown body is too large.';
  }

  return null;
}

function readUint32BE(bytes, offset) {
  return (
    ((bytes[offset] << 24) >>> 0) |
    (bytes[offset + 1] << 16) |
    (bytes[offset + 2] << 8) |
    bytes[offset + 3]
  ) >>> 0;
}

function readUint32LE(bytes, offset) {
  return (
    bytes[offset] |
    (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) |
    ((bytes[offset + 3] << 24) >>> 0)
  ) >>> 0;
}

function readUint16BE(bytes, offset) {
  return (bytes[offset] << 8) | bytes[offset + 1];
}

function hasEmbeddedCodeSnippet(bytes) {
  const sample = new TextDecoder('latin1').decode(bytes);
  return /<\s*script\b|<\?\s*php\b/i.test(sample);
}

export function validateUploadedImageBytes(bytes, declaredMime = '') {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 12) {
    return { ok: false, error: 'Image file is empty or too small.' };
  }

  // PNG validation: signature + IHDR dimensions + chunk walk + IEND boundary
  if (
    bytes.length >= 33 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4E &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0D &&
    bytes[5] === 0x0A &&
    bytes[6] === 0x1A &&
    bytes[7] === 0x0A
  ) {
    if (declaredMime && !['multipart/form-data', 'image/png'].includes(declaredMime)) {
      return { ok: false, error: 'The image file type does not match its contents.' };
    }
    const ihdrLen = readUint32BE(bytes, 8);
    const ihdrType = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
    if (ihdrType !== 'IHDR' || ihdrLen !== 13) {
      return { ok: false, error: 'Invalid PNG header structure.' };
    }
    const width = readUint32BE(bytes, 16);
    const height = readUint32BE(bytes, 20);
    if (width < 1 || height < 1 || width > 12000 || height > 12000) {
      return { ok: false, error: 'PNG dimensions are out of allowed bounds.' };
    }

    let offset = 8;
    let foundIend = false;
    while (offset + 12 <= bytes.length) {
      const chunkLen = readUint32BE(bytes, offset);
      const chunkType = String.fromCharCode(
        bytes[offset + 4],
        bytes[offset + 5],
        bytes[offset + 6],
        bytes[offset + 7]
      );
      if (!/^[A-Za-z]{4}$/.test(chunkType)) {
        return { ok: false, error: 'Corrupt PNG chunk structure.' };
      }
      const nextOffset = offset + 12 + chunkLen;
      if (nextOffset > bytes.length || nextOffset <= offset) {
        return { ok: false, error: 'Truncated or malformed PNG chunk.' };
      }
      if (['tEXt', 'zTXt', 'iTXt', 'eXIf'].includes(chunkType) && hasEmbeddedCodeSnippet(bytes.subarray(offset + 8, offset + 8 + Math.min(chunkLen, 65536)))) {
        return { ok: false, error: 'Disallowed active content found in PNG metadata.' };
      }
      offset = nextOffset;
      if (chunkType === 'IEND') {
        foundIend = true;
        break;
      }
    }
    if (!foundIend || bytes.length - offset > 64) {
      return { ok: false, error: 'Invalid PNG end marker or trailing payload detected.' };
    }
    return { ok: true, mimeType: 'image/png', extension: 'png', width, height };
  }

  // JPEG validation: SOI + valid marker framing + SOF dimensions + EOI boundary
  if (bytes.length >= 16 && bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) {
    if (declaredMime && !['multipart/form-data', 'image/jpeg', 'image/jpg'].includes(declaredMime)) {
      return { ok: false, error: 'The image file type does not match its contents.' };
    }
    let offset = 2;
    let width = 0;
    let height = 0;
    let foundEoi = false;
    let reachedSos = false;
    while (offset < bytes.length) {
      while (offset < bytes.length && bytes[offset] === 0xFF) offset++;
      if (offset >= bytes.length) break;
      const marker = bytes[offset];
      offset++;
      if (marker === 0xD9) {
        foundEoi = true;
        break;
      }
      if (marker === 0x00 || (marker >= 0xD0 && marker <= 0xD7) || marker === 0x01) {
        continue;
      }
      if (offset + 2 > bytes.length) {
        return { ok: false, error: 'Malformed JPEG segment.' };
      }
      const segLen = readUint16BE(bytes, offset);
      if (segLen < 2 || offset + segLen > bytes.length) {
        return { ok: false, error: 'Malformed JPEG segment length.' };
      }
      if ((marker >= 0xC0 && marker <= 0xCF) && ![0xC4, 0xC8, 0xCC].includes(marker) && segLen >= 7) {
        height = readUint16BE(bytes, offset + 3);
        width = readUint16BE(bytes, offset + 5);
      }
      if ((marker === 0xFE || (marker >= 0xE0 && marker <= 0xEF)) &&
          hasEmbeddedCodeSnippet(bytes.subarray(offset + 2, offset + Math.min(segLen, 65536)))) {
        return { ok: false, error: 'Disallowed active content found in JPEG metadata.' };
      }
      offset += segLen;
      if (marker === 0xDA) {
        reachedSos = true;
        break;
      }
    }
    if (reachedSos) {
      let eoiPos = -1;
      for (let i = bytes.length - 2; i >= offset; i--) {
        if (bytes[i] === 0xFF && bytes[i + 1] === 0xD9) {
          eoiPos = i + 2;
          break;
        }
      }
      if (eoiPos > 0) {
        foundEoi = true;
        offset = eoiPos;
      }
    }
    if (!foundEoi || bytes.length - offset > 64) {
      return { ok: false, error: 'Invalid JPEG end marker or trailing payload detected.' };
    }
    if (width < 1 || height < 1 || width > 12000 || height > 12000) {
      return { ok: false, error: 'JPEG image dimensions are missing or out of bounds.' };
    }
    return { ok: true, mimeType: 'image/jpeg', extension: 'jpg', width, height };
  }

  // WebP validation: RIFF size match + WEBP + valid chunk fourcc
  if (
    bytes.length >= 20 &&
    String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) === 'RIFF' &&
    String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]) === 'WEBP'
  ) {
    if (declaredMime && !['multipart/form-data', 'image/webp'].includes(declaredMime)) {
      return { ok: false, error: 'The image file type does not match its contents.' };
    }
    const riffSize = readUint32LE(bytes, 4);
    const expectedTotal = riffSize + 8;
    if (expectedTotal > bytes.length || bytes.length - expectedTotal > 2) {
      return { ok: false, error: 'Malformed WebP container size or trailing payload detected.' };
    }
    const chunkFourCC = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
    if (!['VP8 ', 'VP8L', 'VP8X'].includes(chunkFourCC)) {
      return { ok: false, error: 'Unsupported WebP codec chunk.' };
    }
    if (hasEmbeddedCodeSnippet(bytes.subarray(0, Math.min(bytes.length, 65536)))) {
      return { ok: false, error: 'Disallowed active content found in WebP file.' };
    }
    return { ok: true, mimeType: 'image/webp', extension: 'webp' };
  }

  return { ok: false, error: 'Use a valid PNG, JPEG or WebP image.' };
}

export function validateIconImageBytes(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 6) return false;
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4E &&
    bytes[3] === 0x47
  ) return true;
  if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return true;
  if (
    bytes.length >= 12 &&
    String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) === 'RIFF' &&
    String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]) === 'WEBP'
  ) return true;
  const sig6 = String.fromCharCode(...bytes.subarray(0, 6));
  if (sig6 === 'GIF87a' || sig6 === 'GIF89a') return true;
  // ICO (00 00 01 00) or CUR (00 00 02 00)
  if (bytes[0] === 0x00 && bytes[1] === 0x00 && (bytes[2] === 0x01 || bytes[2] === 0x02) && bytes[3] === 0x00) {
    return true;
  }
  return false;
}
