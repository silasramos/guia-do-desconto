import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://oguiadodesconto.com.br',
  trailingSlash: 'always',
  build: {
    assets: 'assets',
  },
  integrations: [sitemap()],
  adapter: cloudflare({
    imageService: 'compile',
  }),
  output: 'static',
});