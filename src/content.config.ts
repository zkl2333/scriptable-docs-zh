import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        source: z.string().optional(),
        upstreamLastModified: z.union([z.string(), z.date()]).optional(),
        upstreamHash: z.string().optional(),
        translationStatus: z.enum(['source', 'pending', 'draft', 'reviewed']).optional(),
      }),
    }),
  }),
};
