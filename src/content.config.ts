import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content is stored as paired Markdown files:
 *   ferritin-sirna-delivery.zh.md / ferritin-sirna-delivery.en.md
 *   why-heterochromatin.zh.md / why-heterochromatin.en.md
 *
 * `generateId` keeps the full filename stem, so a route can derive both the
 * slug and the language from `entry.id` without extra frontmatter fields.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.string(),
    role: z.string(),
    context: z.string(),
    status: z.string(),
    order: z.number().default(99),
    figure: z.string(),
    figureAlt: z.string(),
    figureCaption: z.string(),
    methods: z.array(z.string()).default([]),
  }),
});

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, notes };
