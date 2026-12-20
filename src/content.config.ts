import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['mysli', 'teksty', 'muzyka', 'stati']),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
    angle: z.number().default(135),
    coverText: z.string().optional(),
    audio: z.string().optional(),
  }),
});
export const collections = { posts };
