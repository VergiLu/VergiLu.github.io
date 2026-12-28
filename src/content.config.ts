import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    status: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    period: z.string(),
    role: z.string(),
    order: z.number().int(),
    page: z.string().optional(),
    tags: z.array(z.string()),
    source: z.url().optional(),
    demo: z.object({ label: z.string(), url: z.url() }).optional(),
    reel: z.object({
      poster: image(),
      video: z.string(),
      captions: z.string(),
      duration: z.string(),
      chapters: z.array(z.object({ start: z.int().nonnegative(), title: z.string() })).min(1),
    }).optional(),
  }),
});

const logs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/logs' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
  }),
});

export const collections = { research, projects, logs };
