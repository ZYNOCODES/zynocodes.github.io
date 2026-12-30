// Writes one complete HTML file per address, plus robots.txt, sitemap.xml and llms.txt. Runs after both Vite builds.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import site from '../site.config.js';

const root = new URL('../', import.meta.url), dist = new URL('dist/', root);
const { render, head, llms, paths } = await import(new URL('.ssr/entry-server.js', root));
const template = await readFile(new URL('index.html', dist), 'utf8');
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) throw new Error('index.html has lost its <!--head--> or <!--app--> marker');
if (site.url && !/^https:\/\/[^/]+$/.test(site.url)) throw new Error(`site.config.js: "${site.url}" is not a public https address without a path`);

const page = (path) => template.replace('<!--head-->', () => head(path)).replace('<!--app-->', () => render(path));
for (const path of paths) {
  await mkdir(new URL(`.${path}`, dist), { recursive: true });
  await writeFile(new URL(`.${path}index.html`, dist), page(path));
}
await writeFile(new URL('404.html', dist), page('/404/'));
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : ''}`);
if (site.url) {
  const urls = paths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${site.updated}</lastmod></url>`).join('\n');
  await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(new URL('llms.txt', dist), llms());
  if (site.indexNowKey && !/^[A-Za-z0-9-]{8,128}$/.test(site.indexNowKey)) throw new Error('INDEXNOW_KEY must be 8 to 128 letters, digits or dashes');
  if (site.indexNowKey) await writeFile(new URL(`${site.indexNowKey}.txt`, dist), site.indexNowKey);
}
await rm(new URL('.ssr/', root), { recursive: true, force: true });
console.log(`${paths.length} pages and 404.html written.`);
if (!site.url) console.warn('\nNo public address is set: canonical links, sitemap.xml, structured data and sharing pictures were left out.\nSet SITE_URL in .env before you publish.\n');
