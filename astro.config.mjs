// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Troque pelo domínio real quando publicar.
export default defineConfig({
  site: 'https://ofdata.example.com',
  integrations: [mdx()],
});
