import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, '') }),
  schema: ({ image }) => z.object({
    title: z.string().min(5).max(110),
    description: z.string().min(20).max(220),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Prakash Kumar Sah'),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    country: z.string().optional(),
    destination: z.string().optional(),
    cruiseLine: z.string().optional(),
    cruiseShip: z.string().optional(),
    cover: image(),
    coverAlt: z.string().min(5),
    coverCredit: z.string().optional(),
    draft: z.boolean().default(true),
    sample: z.boolean().default(false),
  }),
});
export const collections = { posts };
