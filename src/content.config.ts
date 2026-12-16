import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  REGISTERED_AUTHOR_IDS,
  isSafeHttpsUrl,
  isSafeMediaUrl,
  isSafeVideoEmbedUrl,
} from './lib/security-validation.js';

const safeMediaUrl = z
  .string()
  .refine((val) => !val.trim() || isSafeMediaUrl(val), {
    message: 'Media paths must start with /images/, /videos/, /pdfs/, or https://',
  });

const safeHttpsUrl = z
  .string()
  .refine((val) => !val.trim() || isSafeHttpsUrl(val), {
    message: 'External URLs must use https://',
  });

const safeEmbedUrl = z
  .string()
  .refine((val) => !val.trim() || isSafeVideoEmbedUrl(val), {
    message: 'Video embeds must use a trusted https:// video provider or local /videos/ path',
  });

const workflowInput = z.object({
  type: z.enum(['image', 'video', 'audio', 'text', 'document']).default('text'),
  label: z.string().default(''),
  role: z.string().default(''),
  value: z.string().default(''),
  src: safeMediaUrl.default('')
});

const workflowSetting = z.object({
  label: z.string(),
  value: z.string()
});

const workflowDetail = z.object({
  label: z.string(),
  value: z.string(),
  icon: z.string().optional()
});

const workflowStep = z.object({
  title: z.string(),
  tool: z.string().default(''),
  toolPurpose: z.string().default(''),
  input: z.string().default(''),
  inputs: z.array(workflowInput).default([]),
  settings: z.array(workflowSetting).default([]),
  process: z.string().default(''),
  output: z.string().default(''),
  next: z.string().default(''),
  description: z.string().default(''),
  whatToDo: z.string().optional(),
  guidePoints: z.array(z.string()).default([]),
  details: z.array(workflowDetail).default([]),
  purpose: z.string().optional(),
  actionType: z.enum(['prompt','instructions']).optional(),
  outputType: z.enum(['image','video','audio','text','document']).optional(),
  outputLabel: z.string().optional(),
  outputDescription: z.string().optional(),
  outputSrc: safeMediaUrl.optional(),
  outputPreviewSrc: safeMediaUrl.optional(),
  handoff: z.string().optional(),
  downloadUrl: safeHttpsUrl.optional(),
  downloadLabel: z.string().optional(),
  detailsNote: z.string().optional()
});

const resourceTool = z.object({
  name: z.string(),
  purpose: z.string(),
  url: safeHttpsUrl.optional(),
  affiliate: z.boolean().default(false)
});

const resources = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    authorId: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .refine((val) => REGISTERED_AUTHOR_IDS.has(val), {
        message: 'authorId must match a registered Skill Foundry author profile',
      }),
    description: z.string(),
    category: z.string(),
    tool: z.string(),
    toolUrl: safeHttpsUrl.optional(),
    toolAffiliate: z.boolean().default(false),
    date: z.coerce.date(),
    modifiedDate: z.coerce.date().optional(),
    thumbnail: safeMediaUrl.nullish(),
    thumbnailRatio: z.string().default('16:9'),
    thumbnailPositionX: z.number().min(0).max(100).default(50),
    thumbnailPositionY: z.number().min(0).max(100).default(50),
    heroImage: safeMediaUrl.nullish(),
    inputImage: safeMediaUrl.nullish(),
    inputImages: z.array(safeMediaUrl).default([]),
    inputImageRatios: z.array(z.string()).default([]),
    resultImages: z.array(safeMediaUrl).default([]),
    resultImageRatios: z.array(z.string()).default([]),
    imageAlt: z.string().nullish(),
    intro: z.string().optional(),
    whatItDoes: z.string().optional(),
    whatYouGet: z.array(z.string()).optional(),
    toolsUsed: z.array(resourceTool).default([]),
    prompt: z.string(),
    videoEmbedUrl: safeEmbedUrl.nullish(),
    originalVideoUrl: safeHttpsUrl.nullish(),
    instagramReelUrl: safeHttpsUrl.nullish(),
    instagramHandle: z.string().optional(),
    instagramAudio: z.string().optional(),
    finalTitle: z.string().optional(),
    finalDescription: z.string().optional(),
    steps: z.array(workflowStep).default([]),
    tips: z.array(z.string()).default([]),
    relatedResources: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    featured: z.boolean().default(false)
  })
});

export const collections = { resources };
