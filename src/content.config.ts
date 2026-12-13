import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Maqolalar: src/content/blog/en/*.md va src/content/blog/uz/*.md
// Bir maqolaning ikki tildagi versiyasi bir xil fayl nomiga ega bo'lsin.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** LinkedIn'dagi asl post havolasi (bo'lsa) */
    linkedin: z.string().url().optional(),
  }),
});

export const collections = { blog };
