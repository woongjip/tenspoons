import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tenspoons.kr',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
