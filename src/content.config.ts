import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docsCollection = defineCollection({
  // Se especifica el loader para leer tus archivos Markdown/MDX dentro de src/content/docs/
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  docs: docsCollection,
};
