// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages serves this repository at https://furanon.github.io/kopem/.
  site: 'https://furanon.github.io',
  base: '/kopem',
  prefetch: true,
  trailingSlash: 'never',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
});
