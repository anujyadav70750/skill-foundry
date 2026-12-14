import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_OG_IMAGE } from '../components/seo/SeoMeta.astro';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const ABOUT_OG_IMAGE = '/og/about.jpg';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

function publicFileExists(webPath: string): boolean {
  const clean = String(webPath || '').trim().split(/[?#]/, 1)[0];
  if (!clean.startsWith('/')) return false;
  const fullPath = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ''));
  return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
}

/**
 * Returns the clean, WhatsApp-safe static 1200x630 social share image path for a resource.
 * - Uses the auto-generated `/og/resources/<slug>.jpg` whenever present in `public/`.
 * - Falls back to an external raster HTTPS hero image if a future resource hosts externally.
 * - Falls back to the branded `/og-image.png` if no valid raster hero image is available.
 */
export function getResourceSocialImage(slug: string, rawHeroImage?: string | null): string {
  const cleanSlug = String(slug || '').trim();
  if (cleanSlug) {
    const generatedPath = `/og/resources/${cleanSlug}.jpg`;
    if (publicFileExists(generatedPath)) {
      return generatedPath;
    }
  }

  const raw = String(rawHeroImage || '').trim();
  if (/^https:\/\//i.test(raw) && !/\.svg(?:[?#]|$)/i.test(raw)) {
    return raw;
  }

  return DEFAULT_OG_IMAGE;
}

/**
 * Returns the clean, static 1200x630 social share image path for the About page.
 */
export function getAboutSocialImage(): string {
  return publicFileExists(ABOUT_OG_IMAGE) ? ABOUT_OG_IMAGE : DEFAULT_OG_IMAGE;
}

/**
 * Returns the clean, tailored 1200x630 social share image path for an Author profile page.
 */
export function getAuthorSocialImage(authorId: string): string {
  const cleanId = String(authorId || '').trim();
  if (cleanId) {
    const generatedPath = `/og/authors/${cleanId}.jpg`;
    if (publicFileExists(generatedPath)) {
      return generatedPath;
    }
  }
  return DEFAULT_OG_IMAGE;
}
