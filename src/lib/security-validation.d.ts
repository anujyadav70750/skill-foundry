export const ALLOWED_RESOURCE_CATEGORIES: string[];
export const REGISTERED_AUTHOR_IDS: Set<string>;
export const ALLOWED_FRONTMATTER_KEYS: Set<string>;
export const TRUSTED_VIDEO_EMBED_HOSTS: Set<string>;

export function sanitizeControlChars(value: unknown): string;
export function isSafeLocalAssetPath(value: unknown): boolean;
export function isSafeHttpsUrl(value: unknown): boolean;
export function isSafeMediaUrl(value: unknown): boolean;
export function isSafeVideoEmbedUrl(value: unknown): boolean;
export function sanitizeHrefUrl(value: unknown, fallback?: string): string;
export function sanitizeMediaSrc(value: unknown, fallback?: string): string;
export function sanitizeEmbedSrc(value: unknown, fallback?: string): string;
export function validatePublishedResourceMarkdown(content: string, expectedSlug?: string): string | null;
export function validateUploadedImageBytes(
  bytes: Uint8Array,
  declaredMime?: string
): { ok: true; mimeType: string; extension: string; width?: number; height?: number } | { ok: false; error: string };
export function validateIconImageBytes(bytes: Uint8Array): boolean;
