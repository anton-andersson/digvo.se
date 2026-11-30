import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Entries live in `src/content/<collection>/<lang>/<slug>.md`.
 * The language and URL slug are derived from the file path (see features/*\/api).
 * Translations are paired by filename (e.g. `sv/launch.md` ↔ `en/launch.md`).
 * Set the same `translationKey` in both files when their filenames differ.
 */
const base = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date(),
  translationKey: z.string().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    base.extend({ cover: image().optional(), coverAlt: z.string().optional() }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    base.extend({
      client: z.string(),
      services: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      url: z.url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { news, projects };
