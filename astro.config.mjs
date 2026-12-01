// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // A kanonikus URL, az Open Graph kép és a sitemap ebből készül.
  site: 'https://lakasfelujitasdebrecen.hu',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
