import { defineConfig } from 'astro/config';

// SITE and BASE_PATH come from the GitHub Pages workflow.
// Locally they default to the root of kavearhasi.github.io.
export default defineConfig({
  site: process.env.SITE_URL || 'https://kavearhasi.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
