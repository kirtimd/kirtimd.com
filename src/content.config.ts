import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// sample notes for reviewing layouts while the garden is empty: `npm run dev:fixtures`.
// never part of a normal build.
const withFixtures = process.env.GARDEN_FIXTURES === '1';

// one file per note; the file name is the slug (hello-garden.md → /garden/hello-garden)
const garden = defineCollection({
  loader: glob({
    base: './src',
    pattern: ['content/garden/*.md', ...(withFixtures ? ['fixtures/garden/*.md'] : [])],
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    planted: z.coerce.date(), // first published, never changes; sorts the garden
    tended: z.coerce.date(),  // last meaningful edit
    type: z.enum(['note', 'log', 'exp', 'dead']),
    project: reference('projects'),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    started: z.string().regex(/^\d{4}-\d{2}$/, 'started is YYYY-MM'),
    order: z.number().int(),
  }),
});

// a single entry: src/content/readme.md
const readme = defineCollection({
  loader: glob({ base: './src/content', pattern: 'readme.md' }),
  schema: z.object({
    title: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string(), text: z.string() })),
  }),
});

export const collections = { garden, projects, readme };
