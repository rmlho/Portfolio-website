// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const siteBase = '/Portfolio-website';

// https://astro.build/config
export default defineConfig({
  site: 'https://rmlho.github.io',
  base: siteBase,
  vite: {
    plugins: [tailwindcss()]
  }
});