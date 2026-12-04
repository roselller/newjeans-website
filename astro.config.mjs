import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// SITE_URL placeholder: set the real production URL before deploying (canonical, OG, sitemap).
export default defineConfig({
  site: 'https://newjeans-down-memory-lane.example',
  integrations: [react(), sitemap()],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  vite: { build: { target: 'es2022' } },
});
