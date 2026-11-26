import { defineCollection, reference } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour like #2563EB");

/* Categories — one JSON file, editable as a list in the CMS later. */
const categories = defineCollection({
  loader: file("src/content/categories.json"),
  schema: z.object({
    name: z.string(),
    subTag: z.string(),
    introText: z.string(),
  }),
});

/* Buyer guides — the original catalogue entries migrated from products.js. */
const guides = defineCollection({
  loader: glob({ pattern: "*.json", base: "src/content/guides" }),
  schema: z.object({
    title: z.string(),
    category: reference("categories"),
    shape: z.enum(["bottle", "jar", "dropper", "pouch"]).default("bottle"),
    accentColor: hex.default("#1F3D2E"),
    image: z.string().optional(),
    badge: z.string().nullable().optional(),
    verification: z.string().default("Official-source verified"),
    description: z.string(),
    subdomain: z.string().optional(),
    affiliateUrl: z.string().url(),
  }),
});

/* Product sales landing pages — one Markdown file per product.
   Front-matter drives every section of the shared template; the Markdown
   body is the long-form "What is …" sales copy. */
const products = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/products" }),
  schema: z.object({
    title: z.string(),
    sample: z.boolean().default(false),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    category: reference("categories"),
    themeColor: hex,
    shape: z.enum(["bottle", "jar", "dropper", "pouch"]).default("bottle"),
    image: z.string().optional(),
    format: z.string(),
    cardSummary: z.string(),
    affiliateUrl: z.string().url(),
    subdomain: z.string().optional(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
      noindex: z.boolean().default(false),
    }),
    announcement: z.string(),
    hero: z.object({
      eyebrow: z.string(),
      headline: z.string(),
      subheadline: z.string(),
      rating: z.number().min(0).max(5),
      ratingLabel: z.string().default("SupplStore Editor Score"),
      bullets: z.array(z.string()).min(1),
      ctaText: z.string(),
      ctaNote: z.string(),
    }),
    badges: z.array(z.string()).default([]),
    storyHeading: z.string(),
    highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    ingredientsHeading: z.string().default("What's inside every serving"),
    ingredientsIntro: z.string().optional(),
    ingredients: z.array(z.object({ name: z.string(), amount: z.string(), text: z.string() })),
    pricing: z.object({
      enabled: z.boolean().default(true),
      heading: z.string().default("Choose your package"),
      note: z.string().optional(),
      packages: z.array(
        z.object({
          label: z.string(),
          supply: z.string(),
          bottles: z.number().int().min(1).max(12),
          pricePerBottle: z.number(),
          total: z.number(),
          compareAt: z.number().optional(),
          shipping: z.string(),
          badge: z.string().optional(),
          highlight: z.boolean().default(false),
          bonus: z.string().optional(),
          url: z.string().url().optional(),
        })
      ),
    }),
    guarantee: z.object({
      days: z.number().int(),
      heading: z.string(),
      text: z.string(),
    }),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    finalCta: z.object({ heading: z.string(), text: z.string() }),
  }),
});

/* Simple content pages — About, legal & policy pages, etc. */
const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/pages" }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { categories, guides, products, pages };
