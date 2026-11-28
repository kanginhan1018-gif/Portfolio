import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['en', 'ko']).default('en'),
    domain: z.string(),
    data_source: z.object({ name: z.string(), url: z.string().url().optional(), license: z.string() }),
    methods: z.array(z.string()).min(1),
    solver: z.string(),
    tags: z.array(z.string()),
    repo: z.string().url().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    charts: z.array(z.enum(['gap', 'time', 'tradeoff'])).default([]),
  }),
});

// Korean translations, keyed by the same id as the English entry. Only translated fields;
// data_source/solver/repo/date/charts always come from the English entry.
const projectsKo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects-ko' }),
  schema: z.object({
    title: z.string(),
    domain: z.string(),
    methods: z.array(z.string()).min(1),
    tags: z.array(z.string()),
  }),
});

// Paper reviews: Korean-only blog-style posts, optionally with a slide deck served from public/.
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    date: z.coerce.date(),
    slides: z.string().optional(),
    part: z.number().optional(), // order inside a series posted on the same day
    draft: z.boolean().default(false),
  }),
});

// Packing series: Korean-only posts. `algorithms/` has one page per algorithm, `project/` is the chronological record of the 3D container loading project.
// `part` is the reading order inside each folder.
const packing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/packing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    date: z.coerce.date(),
    part: z.number(),
    draft: z.boolean().default(false),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    order: z.number().int().positive(),
  }),
});

export const collections = { projects, projectsKo, papers, packing, activities };
