import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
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
    sources: z
      .array(z.object({ title: z.string(), url: z.string().url(), publisher: z.string().optional() }))
      .default([]),
  }),
});

const places = defineCollection({
  loader: file('./src/data/places.json'),
  schema: z.object({
    id: z.string(),
    approved: z.boolean().default(false),
    type: z.enum(['coworking', 'cafe', 'study']),
    name: z.object({ en: z.string(), ar: z.string() }),
    area: z.string(),
    address: z.string().optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
    website: z.string().optional(),
    hours: z.string().optional(),
    priceNote: z.string().optional(),
    lastChecked: z.string().optional(),
    sources: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, places };
