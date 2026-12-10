import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per post. The file name is the URL.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    image: image().optional(),
    imageAlt: z.string().default(''),
  }),
});

// One Markdown file per event. The text below the header is the detail shown on the right.
const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    tag: z.enum(['Event', 'Career', 'Learning']),
    image: image().optional(),
    imageAlt: z.string().default(''),
    isLogo: z.boolean().default(false),
  }),
});

export const collections = { posts, events };
