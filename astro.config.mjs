import { defineConfig } from 'astro/config';

// Plain static site: every page builds to /page/index.html, same addresses as before.
export default defineConfig({
  site: 'https://greatfoldgroup.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
});
