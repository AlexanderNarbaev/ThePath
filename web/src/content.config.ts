import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { LOCALES } from '@/constants';
import { glob } from 'astro/loaders';

const modules = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/modules' }),
  schema: z.object({
    module_number: z.number().min(0).max(99),
    title: z.string(),
    subtitle: z.string().optional(),
    version: z.string().optional(),
    lang: z.enum(LOCALES),
    audience: z.string().optional(),
    path: z.enum(['quickstart', 'mentor', 'coordinator', 'statesman', 'deep']).optional(),
    topics: z.array(z.string()).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(LOCALES),
    description: z.string().optional(),
  }),
});

export const collections = { modules, pages };
