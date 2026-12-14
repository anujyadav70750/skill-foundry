import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const MAX_WHATSAPP_OG_BYTES = 260 * 1024; // Safe headroom under WhatsApp's ~300 KB preview cap
const JPEG_QUALITIES = [86, 82, 76, 70, 64, 58, 50];

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLACEHOLDER_IMAGE = '/images/placeholder.svg';

function unquoteYaml(value) {
  const trimmed = String(value || '').trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function parseResourceFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const lines = match[1].split(/\r?\n/);
  const data = {
    draft: false,
    slug: '',
    heroImage: '',
    thumbnail: '',
    inputImage: '',
    resultImages: [],
  };

  let inResultImages = false;
  for (const line of lines) {
    if (inResultImages) {
      const listItem = line.match(/^\s+-\s+(.+)$/);
      if (listItem) {
        const val = unquoteYaml(listItem[1]);
        if (val) data.resultImages.push(val);
        continue;
      }
      if (/^\S/.test(line)) {
        inResultImages = false;
      }
    }

    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const rawVal = kv[2].trim();

    if (key === 'draft') {
      data.draft = rawVal.toLowerCase() === 'true';
    } else if (key === 'slug' || key === 'heroImage' || key === 'thumbnail' || key === 'inputImage') {
      data[key] = unquoteYaml(rawVal);
    } else if (key === 'resultImages') {
      if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
        const items = rawVal
          .slice(1, -1)
          .split(',')
          .map((item) => unquoteYaml(item))
          .filter(Boolean);
        data.resultImages.push(...items);
      } else if (!rawVal) {
        inResultImages = true;
      }
    }
  }

  return data;
}

function firstUsableLocalImage(candidates, publicDir) {
  for (const candidate of candidates) {
    const clean = String(candidate || '').trim().split(/[?#]/, 1)[0];
    if (!clean || clean === PLACEHOLDER_IMAGE || /\.svg$/i.test(clean)) continue;
    if (!clean.startsWith('/images/')) continue;
    const fullPath = path.join(publicDir, clean.replace(/^\/+/, ''));
    if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      return fullPath;
    }
  }
  return null;
}

function unescapeTsString(raw) {
  return String(raw || '')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function parseAuthorProfiles(authorsFilePath) {
  if (!fs.existsSync(authorsFilePath)) return [];
  const source = fs.readFileSync(authorsFilePath, 'utf8');
  const mapStart = source.indexOf('AUTHOR_PROFILES');
  if (mapStart === -1) return [];
  const slice = source.slice(mapStart);

  const authors = [];
  const entryRegex = /['"]([a-z0-9-]+)['"]\s*:\s*\{([\s\S]*?)\n\s*\}(?:,|\s*\n\s*\})/gi;
  let match;
  while ((match = entryRegex.exec(slice)) !== null) {
    const block = match[2];
    const pick = (field) => {
      const m = block.match(new RegExp(`${field}\\s*:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`));
      return m ? unescapeTsString(m[2]) : '';
    };
    const rolesMatch = block.match(/roles\s*:\s*\[([^\]]*)\]/);
    const roles = rolesMatch
      ? [...rolesMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1])
      : [];
    const id = pick('id') || match[1];
    const name = pick('name');
    if (!id || !name) continue;
    authors.push({
      id,
      name,
      role: pick('role') || 'Author',
      roles,
      handle: pick('handle'),
      image: pick('image'),
      description: pick('description'),
    });
  }
  return authors;
}

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapTextLines(text, maxCharsPerLine, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else if (lines.length < maxLines - 1) {
      if (current) lines.push(current);
      current = word;
    } else {
      // On the last allowed line, keep whole words only and append ellipsis cleanly
      const base = current || word.slice(0, maxCharsPerLine - 1);
      const trimmed = base.replace(/[,;:\-—\s]+$/, '');
      lines.push(trimmed + '…');
      return lines;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function encodeWhatsAppSafeJpeg(buildPipeline) {
  let lastBuffer = null;
  for (const quality of JPEG_QUALITIES) {
    const buffer = await buildPipeline()
      .jpeg({
        quality,
        mozjpeg: true,
        progressive: false,
        chromaSubsampling: '4:2:0',
      })
      .toBuffer();
    lastBuffer = buffer;
    if (buffer.byteLength <= MAX_WHATSAPP_OG_BYTES) {
      return buffer;
    }
  }
  return lastBuffer;
}

function writeBufferIfChanged(destPath, buffer) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  if (fs.existsSync(destPath)) {
    const existing = fs.readFileSync(destPath);
    if (existing.equals(buffer)) {
      return false;
    }
  }
  fs.writeFileSync(destPath, buffer);
  return true;
}

function cleanStaleJpgs(dirPath, keepFilenames) {
  if (!fs.existsSync(dirPath)) return;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.jpg') && !keepFilenames.has(entry.name)) {
      fs.unlinkSync(path.join(dirPath, entry.name));
    }
  }
}

async function generateCleanHeroCard(sourcePath, destPath) {
  const buffer = await encodeWhatsAppSafeJpeg(() =>
    sharp(sourcePath, { failOn: 'none' })
      .rotate()
      .resize(OG_WIDTH, OG_HEIGHT, {
        fit: 'cover',
        position: 'centre',
        withoutEnlargement: false,
      })
      .flatten({ background: '#ffffff' })
  );
  writeBufferIfChanged(destPath, buffer);
  return buffer.byteLength;
}

async function generateAuthorShareCard(author, publicDir, destPath) {
  const isOfficialChannel = author.id === 'skill-foundry';
  const eyebrow = isOfficialChannel ? 'OFFICIAL AUTHOR CHANNEL' : 'AUTHOR CHANNEL';
  const displayName = author.name;
  const subtitleLines = wrapTextLines(
    author.description ||
      'Step-by-step guides, tested workflows, and creative AI tutorials built for real-world projects.',
    46,
    3
  );
  const roleChips =
    author.roles && author.roles.length > 0
      ? author.roles.slice(0, 2)
      : [author.role || 'Author'];
  const footerUrl = isOfficialChannel
    ? 'hub.skillfoundry-web.workers.dev/author/'
    : `hub.skillfoundry-web.workers.dev/authors/${author.id}/`;

  // Prepare circular masked author portrait (316x316) if available
  const avatarRel = String(author.image || '').trim().replace(/^\/+/, '');
  const avatarPath = avatarRel ? path.join(publicDir, avatarRel) : '';
  const hasAvatar = Boolean(avatarPath && fs.existsSync(avatarPath) && fs.statSync(avatarPath).isFile());

  const avatarSize = 316;
  const avatarCenterX = 955;
  const avatarCenterY = 326;
  const avatarLeft = Math.round(avatarCenterX - avatarSize / 2);
  const avatarTop = Math.round(avatarCenterY - avatarSize / 2);

  let circularAvatarBuf = null;
  if (hasAvatar) {
    const circleMask = Buffer.from(
      `<svg width="${avatarSize}" height="${avatarSize}" xmlns="http://www.w3.org/2000/svg"><circle cx="${avatarSize / 2}" cy="${avatarSize / 2}" r="${avatarSize / 2}" fill="#ffffff"/></svg>`
    );
    circularAvatarBuf = await sharp(avatarPath, { failOn: 'none' })
      .rotate()
      .resize(avatarSize, avatarSize, { fit: 'cover', position: 'centre' })
      .ensureAlpha()
      .composite([{ input: circleMask, blend: 'dest-in' }])
      .png()
      .toBuffer();
  }

  // Build role chips SVG (dark primary chip + outlined secondary chip matching og-image.png)
  let chipCursorX = 72;
  const chipsSvg = roleChips
    .map((label, idx) => {
      const approxWidth = Math.max(108, Math.round(label.length * 13 + 52));
      const x = chipCursorX;
      chipCursorX += approxWidth + 16;
      const isPrimary = idx === 0;
      return isPrimary
        ? `<g>
             <rect x="${x}" y="458" width="${approxWidth}" height="48" rx="24" fill="#171717"/>
             <text x="${x + approxWidth / 2}" y="489" text-anchor="middle" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="21" font-weight="700" fill="#FFFFFF">${escapeXml(label)}</text>
           </g>`
        : `<g>
             <rect x="${x}" y="458" width="${approxWidth}" height="48" rx="24" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
             <text x="${x + approxWidth / 2}" y="489" text-anchor="middle" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="21" font-weight="700" fill="#171717">${escapeXml(label)}</text>
           </g>`;
    })
    .join('\n');

  const handleChipSvg = author.handle
    ? `<text x="${chipCursorX + 6}" y="489" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="21" font-weight="600" fill="#6B7280">${escapeXml(author.handle)}</text>`
    : '';

  const subtitleSvg = subtitleLines
    .map(
      (line, index) =>
        `<text x="72" y="${336 + index * 34}" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="24" font-weight="400" fill="#4B5563">${escapeXml(line)}</text>`
    )
    .join('\n');

  const titleFontSize = displayName.length > 18 ? 52 : 64;

  const baseSvg = Buffer.from(`
    <svg width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="#FFFFFF"/>
      <rect x="0" y="0" width="${OG_WIDTH}" height="10" fill="#FF5A1F"/>

      <!-- Right-side warm editorial geometric backdrop matching og-image.png -->
      <circle cx="965" cy="595" r="295" fill="#FF5A1F"/>
      <circle cx="955" cy="${avatarCenterY}" r="172" fill="#FFF7F3" stroke="#FFE1D4" stroke-width="2"/>
      <circle cx="955" cy="${avatarCenterY}" r="166" fill="#FFFFFF"/>

      <!-- Subtle decorative 4-point orange sparkle -->
      <path d="M726 168 L733 187 L752 194 L733 201 L726 220 L719 201 L700 194 L719 187 Z" fill="none" stroke="#FF5A1F" stroke-width="2.5" stroke-linejoin="round"/>

      <!-- Top-left Skill Foundry Brand Badge -->
      <rect x="72" y="66" width="54" height="54" rx="14" fill="#FF5A1F"/>
      <text x="99" y="102" text-anchor="middle" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="25" font-weight="800" fill="#FFFFFF">SF</text>
      <text x="144" y="103" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="28" font-weight="700" fill="#171717">Skill Foundry</text>

      <!-- Eyebrow -->
      <text x="72" y="206" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="18" font-weight="700" letter-spacing="2.2" fill="#FF5A1F">${escapeXml(eyebrow)}</text>

      <!-- Author Name -->
      <text x="72" y="290" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="${titleFontSize}" font-weight="800" fill="#171717">${escapeXml(displayName)}</text>

      <!-- Subtitle -->
      ${subtitleSvg}

      <!-- Role Capsules -->
      ${chipsSvg}
      ${handleChipSvg}

      <!-- Footer Domain -->
      <text x="72" y="572" font-family="Noto Sans, Liberation Sans, DejaVu Sans, sans-serif" font-size="20" font-weight="600" fill="#6B7280">${escapeXml(footerUrl)}</text>
    </svg>
  `);

  const buffer = await encodeWhatsAppSafeJpeg(() => {
    const pipeline = sharp(baseSvg).flatten({ background: '#ffffff' });
    if (circularAvatarBuf) {
      pipeline.composite([
        {
          input: circularAvatarBuf,
          left: avatarLeft,
          top: avatarTop,
        },
      ]);
    }
    return pipeline;
  });

  writeBufferIfChanged(destPath, buffer);
  return buffer.byteLength;
}

export async function generateOgImages({ rootDir = DEFAULT_ROOT, silent = false } = {}) {
  const publicDir = path.join(rootDir, 'public');
  const resourcesDir = path.join(rootDir, 'src', 'content', 'resources');
  const ogResourcesDir = path.join(publicDir, 'og', 'resources');
  const ogAuthorsDir = path.join(publicDir, 'og', 'authors');

  const summary = {
    resources: [],
    about: null,
    authors: [],
  };

  // 1. Automatically generate clean 1200x630 hero cards for every published resource
  const keepResourceFiles = new Set();
  if (fs.existsSync(resourcesDir)) {
    const entries = fs.readdirSync(resourcesDir).filter((name) => name.endsWith('.md')).sort();
    for (const filename of entries) {
      const fullPath = path.join(resourcesDir, filename);
      const markdown = fs.readFileSync(fullPath, 'utf8');
      const fm = parseResourceFrontmatter(markdown);
      if (fm.draft) continue;

      const slug = (fm.slug || filename.replace(/\.md$/, '')).trim();
      if (!slug) continue;

      const sourceImage = firstUsableLocalImage(
        [fm.heroImage, fm.thumbnail, fm.inputImage, ...(fm.resultImages || [])],
        publicDir
      );
      if (!sourceImage) continue;

      const outFilename = `${slug}.jpg`;
      const destPath = path.join(ogResourcesDir, outFilename);
      const bytes = await generateCleanHeroCard(sourceImage, destPath);
      keepResourceFiles.add(outFilename);
      summary.resources.push({ slug, path: `/og/resources/${outFilename}`, bytes });
    }
  }
  cleanStaleJpgs(ogResourcesDir, keepResourceFiles);

  // 2. Generate tailored 1200x630 About share card from the About studio visual
  const aboutSource = path.join(
    rootDir,
    'src',
    'assets',
    'images',
    'about_mission_studio_1796655293677.jpg'
  );
  if (fs.existsSync(aboutSource)) {
    const aboutDest = path.join(publicDir, 'og', 'about.jpg');
    const bytes = await generateCleanHeroCard(aboutSource, aboutDest);
    summary.about = { path: '/og/about.jpg', bytes };
  }

  // 3. Automatically generate tailored 1200x630 Author share cards for every author profile
  const authorsFile = path.join(rootDir, 'src', 'data', 'authors.ts');
  const authors = parseAuthorProfiles(authorsFile);
  const keepAuthorFiles = new Set();
  for (const author of authors) {
    const outFilename = `${author.id}.jpg`;
    const destPath = path.join(ogAuthorsDir, outFilename);
    const bytes = await generateAuthorShareCard(author, publicDir, destPath);
    keepAuthorFiles.add(outFilename);
    summary.authors.push({ id: author.id, path: `/og/authors/${outFilename}`, bytes });
  }
  cleanStaleJpgs(ogAuthorsDir, keepAuthorFiles);

  if (!silent) {
    const total = summary.resources.length + (summary.about ? 1 : 0) + summary.authors.length;
    console.log(
      `[og-images] Ready (${total} WhatsApp-safe 1200x630 cards: ${summary.resources.length} resources, ${summary.about ? 1 : 0} about, ${summary.authors.length} authors)`
    );
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  generateOgImages().catch((err) => {
    console.error('[og-images] Generation failed:', err);
    process.exit(1);
  });
}
