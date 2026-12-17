// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the real domain once it is bought.
export default defineConfig({
  site: 'https://drgagandentalcare.in',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
