import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    updated: z.string().optional(),
    category: z.string().default('คู่มือ'),
    readingTime: z.string().default('5 นาที'),
    cover: z.string().optional(),
  }),
});

export const collections = { blog };
