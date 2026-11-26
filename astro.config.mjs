// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Main production domain. Product landing pages can later be served
  // from subdomains (e.g. serenova-night.supplstore.com) via Netlify rewrites.
  site: "https://supplstore.com",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
