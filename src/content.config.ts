import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang: z.enum(['en', 'ar']),
    urlSlug: z.string(),
    key: z.string(), // shared between the EN and AR versions of a guide
    category: z.string(),
    updated: z.coerce.date(),
    order: z.number().default(100),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z
      .array(z.object({ title: z.string(), url: z.string().url(), publisher: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { guides };
