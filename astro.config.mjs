import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The repository is yvesgodson/yves.akoto, so GitHub Pages serves the site at
// https://yvesgodson.github.io/yves.akoto/. Internal links go through url() in
// src/data/site.ts, which adds this base. If the repository is renamed
// yvesgodson.github.io, set base to '/'.
export default defineConfig({
  site: 'https://yvesgodson.github.io',
  base: '/yves.akoto',
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
