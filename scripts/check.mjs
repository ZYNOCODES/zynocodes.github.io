// Checks the built files: titles, descriptions, headings, canonical links, structured data, internal links and pictures.
// Usage: npm run check (after npm run build)
import { access, readFile } from 'node:fs/promises';
import site from '../site.config.js';
import { byId } from '../src/data/projects.js';
import { paths } from '../src/lib/routes.js';
import { skills } from '../src/data/skills.js';

const dist = new URL('../dist/', import.meta.url);
const read = (p) => readFile(new URL(`.${p}`, dist), 'utf8');
const pages = new Map(await Promise.all(paths.map(async (p) => [p, await read(`${p}index.html`)])));
const bad = [];
const check = (ok, text) => { if (!ok) bad.push(text); };
const one = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const seen = { title: new Map(), desc: new Map() };
let links = 0;

for (const [path, html] of pages) {
  const head = html.slice(0, html.indexOf('</head>')), body = html.slice(html.indexOf('<body'));
  const title = one(head, /<title>(.*?)<\/title>/g), desc = one(head, /name="description" content="(.*?)"/g);
  check(title.length === 1 && title[0].length >= 20 && title[0].length <= 75, `${path} title: ${title.join(' | ')} (${title[0]?.length})`);
  check(desc.length === 1 && desc[0].length >= 90 && desc[0].length <= 175, `${path} description length ${desc[0]?.length}`);
  for (const [k, v] of [['title', title[0]], ['desc', desc[0]]]) { check(!seen[k].has(v), `${path} repeats the ${k} of ${seen[k].get(v)}`); seen[k].set(v, path); }
  check(/<html lang="en"/.test(html), `${path} has no language`);
  check(one(body, /<(h1)[\s>]/g).length === 1, `${path} needs exactly one h1`);
  const levels = one(body, /<h([1-6])[\s>]/g).map(Number);
  levels.forEach((l, i) => check(i === 0 || l <= levels[i - 1] + 1, `${path} jumps from h${levels[i - 1]} to h${l}`));
  check(!/<img(?![^>]*\salt=)[^>]*>/.test(body), `${path} has a picture without alt text`);
  check(!/noindex/.test(head), `${path} is set to noindex`);
  const canonical = one(head, /rel="canonical" href="(.*?)"/g), data = one(head, /<script type="application\/ld\+json">(.*?)<\/script>/g);
  if (site.url) {
    check(canonical.length === 1 && canonical[0] === site.url + path, `${path} canonical: ${canonical}`);
    check(data.length === 1, `${path} has ${data.length} blocks of structured data`);
    const text = body.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
    for (const node of data.flatMap((d) => JSON.parse(d)['@graph'])) {
      check(node['@type'] && (node.name || node.itemListElement), `${path} structured data without type or name`);
      if (node['@type'] === 'BreadcrumbList') node.itemListElement.forEach((x, i) => check(x.position === i + 1 && x.name && x.item.startsWith(site.url), `${path} breadcrumb ${i + 1}`));
      if (node['@type'] === 'CreativeWork') check(text.includes(node.name) && text.includes(node.headline), `${path} describes something the page does not show`);
      if (node['@type'] === 'Person') node.knowsAbout.forEach((k) => check(text.includes(k), `${path} claims ${k} without showing it`));
    }
    const image = one(head, /property="og:image" content="(.*?)"/g)[0];
    await access(new URL(`.${image?.replace(site.url, '')}`, dist)).catch(() => bad.push(`${path} sharing picture is missing: ${image}`));
  } else check(!canonical.length && !data.length, `${path} has absolute addresses without a public address`);

  for (const href of new Set([...one(body, /<a[^>]*\shref="([^"]*)"/g), ...one(html, /(?:src|href)="(\/[^"]*)"/g)])) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    links += 1;
    const [to, hash] = href.split('#'), target = to || path;
    if (pages.has(target)) { if (hash) check(pages.get(target).includes(`id="${hash}"`), `${path} links to a missing section: ${href}`); }
    else await access(new URL(`.${target}`, dist)).catch(() => bad.push(`${path} links to a missing file: ${href}`));
  }
}
const home = pages.get('/');
for (const s of skills) check(home.includes(`id="skill-${s.id}"`) && home.includes(s.name), `The skill ${s.name} is not in the HTML`);
for (const p of Object.values(byId)) check(home.includes(`href="${p.path}"`), `The home page does not link to ${p.name}`);
const missing = await read('/404.html');
check(/noindex/.test(missing) && !/canonical/.test(missing), '404.html must be noindex');
const robots = await read('/robots.txt');
check(!/Disallow: \/\S*/.test(robots), 'robots.txt blocks something');
if (site.url) {
  const locs = one(await read('/sitemap.xml'), /<loc>(.*?)<\/loc>/g);
  check(locs.length === paths.length && locs.every((l) => pages.has(l.replace(site.url, ''))), 'The sitemap does not match the pages');
  check(robots.includes(`${site.url}/sitemap.xml`), 'robots.txt does not name the sitemap');
}
console.log(bad.length ? `${bad.length} problems:\n- ${bad.join('\n- ')}` : `${pages.size} pages, ${links} internal links and files, ${skills.length} skills: no problems.${site.url ? '' : ' The public address is still empty.'}`);
process.exit(bad.length ? 1 : 0);
