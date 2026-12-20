import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    // Short topic tags shown as #tag, e.g. ["ai", "mobile"]
    tags: z.array(z.string()).default([]),
    // Optional "built with" line, e.g. "Expo, TypeScript · Claude Code"
    builtWith: z.string().optional(),
    // Optional project folder name this post is about, e.g. "guitar-journal"
    project: z.string().optional(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
});

const projects = defineCollection({
  // Only treat each project's `index.md(x)` as a content entry.
  // This prevents demo folders (README/package.json/etc) from being parsed as entries.
  loader: glob({ pattern: "**/index.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    // "in progress" shows instead of the date on cards
    status: z.enum(["in progress", "done"]).optional(),
    // Short stack label for cards, e.g. "Unity" or "Expo · TypeScript"
    stack: z.string().optional(),
    // Card thumbnail, relative to index.md, e.g. "./preview.gif" (gifs stay animated)
    thumbnail: image().optional(),
  }),
});

// Game dev and graphics side projects ("Play" section).
const play = defineCollection({
  loader: glob({ pattern: "**/index.{md,mdx}", base: "./src/content/play" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      // Screenshot that sits next to index.md, e.g. "./cover.png"
      cover: image().optional(),
      date: z.coerce.date(),
      link: z.string().optional(),
      draft: z.boolean().optional(),
    }),
});

// Movie and book reviews ("Watched & read" page).
const reviews = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/reviews" }),
  schema: ({ image }) =>
    z.object({
      kind: z.enum(["movie", "book"]),
      title: z.string(),
      // Director for movies, author for books
      creator: z.string().optional(),
      year: z.number().optional(),
      // 0.5 to 5 in half-star steps
      rating: z.number().min(0.5).max(5).multipleOf(0.5),
      date: z.coerce.date(),
      cover: image().optional(),
      draft: z.boolean().optional(),
    }),
});

export const collections = { blog, work, projects, play, reviews };
