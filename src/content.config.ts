import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    draft: z.boolean().default(true),
    review: z.boolean().default(false),
    noteLayout: z.enum(['standard', 'feature']).default('standard'),
    subtitle: z.string().optional(),
    title: z.string(),
    description: z.string(),
    // One or two sentences that answer the title question outright.
    answer: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    category: z.string().optional(),
    applies: z.array(z.string()),
    // Name of a photo in src/data/photos.mjs.
    cover: z.string().optional(),
    coverCaption: z.string().optional(),
  }),
});

export const collections = { notes };
