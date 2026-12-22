# greatfoldgroup.com

The Great Fold Group website, built with [Astro](https://astro.build) and published to GitHub Pages.

## Where things live

| What | File |
|---|---|
| Header and menu | `src/components/Header.astro` |
| Footer | `src/components/Footer.astro` |
| "Let's talk" band above the footer | `src/components/CtaBand.astro` |
| Sticky Call / Book bar on phones | `src/components/CallBar.astro` |
| Page shell (`<head>`, fonts, Tag Manager, site script) | `src/layouts/Base.astro` |
| Each page's own content and SEO tags | `src/pages/*.astro` (`about.astro` builds `/about/`, and so on) |
| Service pages, pricing table, process steps, contact form | `src/lib/content.mjs` |
| Styles shared by every page | `public/css/site.css` |
| Site behavior (menu, forms, carousels, tracking events) | `public/js/site.js` |
| Images, icons, résumé, robots.txt, CNAME | `public/` |
| Sitemap (built from the page list and git history) | `src/pages/sitemap.xml.js` |

Pages keep their old addresses (`/pricing/`, `/introphoto/`, ...). `/introphoto/` is the ad landing page:
it is `noindex`, and it stays out of the menu and `sitemap.xml`. Add any new public page to the list in `src/pages/sitemap.xml.js`, which builds `sitemap.xml` and dates each page by its last commit.

## Working on it

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # writes the finished site to dist/
```

The contact forms only send for real on greatfoldgroup.com; anywhere else they show a preview message.

## Publishing

Merging to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages
(Settings > Pages > Source must be "GitHub Actions"). Pull requests run the build as a check.
