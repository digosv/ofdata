import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Toda aula é um arquivo .mdx dentro de src/content/blog/.
// O schema abaixo valida o frontmatter: se faltar campo, o build quebra
// de propósito — assim você não publica aula pela metade.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    flashcards: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { blog };
