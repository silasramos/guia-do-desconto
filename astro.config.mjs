import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://achoubaratou.com.br',
  trailingSlash: 'always',
  build: {
    assets: 'assets',
  },
  integrations: [],
});