// @ts-check
import { defineConfig } from 'astro/config';
import { sageveilShiki } from './src/lib/shiki-sageveil.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://dgabka.com',
  output: 'static',
  markdown: {
    shikiConfig: {
      theme: sageveilShiki,
      wrap: true,
    },
  },
});
