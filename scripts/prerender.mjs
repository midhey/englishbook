// После vite build: robots.txt и sitemap.xml в dist/. Страницы справочника грамматики добавляются отдельно.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://english.midhey.ru';

export const APP_ROUTES = ['/', '/test', '/course', '/vocab', '/tutor', '/about', '/privacy'];

function write(rel, content) {
  const file = join(DIST, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

const extra = globalThis.__extraSitemap ?? [];
const urls = [...APP_ROUTES, ...extra];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerender: sitemap (${urls.length} urls), robots.txt`);
