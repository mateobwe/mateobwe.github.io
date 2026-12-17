import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A link shown on a project card / page. */
const link = z.object({
  label: z.string(),
  href: z.string(), // absolute URL or site-relative path (e.g. /bubblehunt/)
});

/** Optional per-locale overrides for the human-readable fields. */
const localized = z
  .object({
    title: z.string().optional(),
    summary: z.string().optional(),
  })
  .optional();

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Optional on purpose: never invent a date. Missing dates render as "—". */
    date: z.coerce.date().optional(),
    /** How much of `date` is known: 'year' shows "2022", 'month' shows "Jan 2026". */
    datePrecision: z.enum(['month', 'year']).default('month'),
    tags: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    /** Research paper / report: absolute URL or file under /public. Empty = nothing shown. */
    paper: z.string().default(''),
    /** Path under /public, e.g. /projects/my-project.png */
    cover: z.string().optional(),
    /** Alt text for the cover on the detail page (cards use it as decoration). */
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    /** Lower = shown first. */
    order: z.number().default(100),
    i18n: z.object({ fr: localized, ja: localized }).optional(),
  }),
});

const credentials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/credentials' }),
  schema: z
    .object({
      title: z.string(),
      issuer: z.string(),
      issuedOn: z.coerce.date().optional(),
      type: z.enum(['badge', 'certificate', 'award']),
      verifyUrl: z.url().optional(),
      /** Path under /public, e.g. /credentials/foo.png */
      image: z.string().optional(),
      /** Downloadable file (PDF…) under /public, e.g. /credentials/foo.pdf */
      file: z.string().optional(),
      status: z.enum(['obtained', 'upcoming']).default('obtained'),
      order: z.number().default(100),
      i18n: z.object({ fr: localized, ja: localized }).optional(),
    })
    .refine((c) => c.status === 'upcoming' || c.issuedOn !== undefined, {
      message: 'An obtained credential needs an issuedOn date.',
      path: ['issuedOn'],
    }),
});

export const collections = { projects, credentials };
