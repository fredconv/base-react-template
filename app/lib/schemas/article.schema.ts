import { z } from 'zod';

export const ArticleAuthorSchema = z.object({
  name: z.string().min(1, 'Author name is required'),
  avatar: z.string().url().optional(),
});

export const ArticleCTASchema = z
  .object({
    text: z.string(),
    url: z.string().url(),
  })
  .optional();

export const ArticleSponsorSchema = z
  .object({
    name: z.string(),
    logo: z.string().url().optional(),
    url: z.string().url(),
  })
  .optional();

export const ArticleMetadataSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().optional(),
  summary: z.string().min(1, 'Summary is required'),
  dateCreated: z.coerce.date(),
  author: ArticleAuthorSchema,
  labels: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  featured: z.boolean().default(false),
  headerImage: z.string().optional(),
  cta: ArticleCTASchema,
  sponsor: ArticleSponsorSchema,
});

export const ArticleSchema = z.object({
  metadata: ArticleMetadataSchema,
  content: z.string(),
  slug: z.string(),
});

export type ArticleMetadata = z.infer<typeof ArticleMetadataSchema>;
export type Article = z.infer<typeof ArticleSchema>;
export type ArticleAuthor = z.infer<typeof ArticleAuthorSchema>;
