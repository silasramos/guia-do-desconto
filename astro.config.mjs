import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://achoubaratou.com.br',
  trailingSlash: 'always',
  build: {
    assets: 'assets',
  },
  integrations: [sitemap()],
});