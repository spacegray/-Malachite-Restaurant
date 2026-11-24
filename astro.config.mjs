// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set `site` to the deployed URL (used for canonical URLs, OG tags, sitemap and the JSON-LD url).
export default defineConfig({
  site: 'https://malachite-demo-sigma.vercel.app',
  integrations: [sitemap({ filter: (page) => !page.includes('/host') })],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
