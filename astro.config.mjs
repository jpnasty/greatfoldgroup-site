import { defineConfig } from 'astro/config';

// Plain static site: every page builds to /page/index.html, same addresses as before.
export default defineConfig({
  site: 'https://greatfoldgroup.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
  // Old service page addresses (before Understand / Plan / Grow, Dec 2026)
  redirects: { '/strategy/': '/understand/', '/digital-setup/': '/plan/', '/marketing/': '/grow/' },
});
