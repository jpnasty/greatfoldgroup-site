// Builds /sitemap.xml at build time. Each page's <lastmod> is the date of the last
// commit that changed its source files, so the dates stay right without hand edits.
// Add any new public page to PAGES below (the /introphoto/ ad page stays out on purpose).
import { execFileSync } from 'node:child_process';
import { PACKAGES } from '../lib/packages.mjs';

const SITE = 'https://greatfoldgroup.com';
const SERVICE = ['src/lib/content.mjs'];
const PRICING = ['src/lib/packages.mjs', 'src/components/PackageList.astro'];

const PAGES = [
  ['/', ['src/pages/index.astro']],
  ['/services/', ['src/pages/services.astro']],
  ['/understand/', ['src/pages/understand.astro', ...SERVICE]],
  ['/plan/', ['src/pages/plan.astro', ...SERVICE]],
  ['/grow/', ['src/pages/grow.astro', ...SERVICE]],
  ['/portfolio/', ['src/pages/portfolio.astro']],
  ...PACKAGES.map((p) => [`/pricing/${p.slug}/`, ['src/pages/pricing/[slug].astro', ...PRICING]]),
  ['/pricing/', ['src/pages/pricing.astro', ...PRICING, ...SERVICE]],
  ['/about/', ['src/pages/about.astro']],
  ['/contact/', ['src/pages/contact.astro']],
  ['/privacy/', ['src/pages/privacy.astro']],
  ['/terms/', ['src/pages/terms.astro']],
];

const today = new Date().toISOString().slice(0, 10);
function lastChanged(files) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
    return d || today;
  } catch {
    return today; // no git history available: fall back to the build date
  }
}

export function GET() {
  const urls = PAGES.map(([path, files]) => `  <url><loc>${SITE}${path}</loc><lastmod>${lastChanged(files)}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
