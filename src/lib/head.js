import site from '../../site.config.js';
import { profile } from '../data/profile.js';
import { byId, projects } from '../data/projects.js';
import { domains, skills } from '../data/skills.js';
import { meta } from './meta.js';
import { match } from './routes.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (path) => site.url + path;
const me = { '@id': abs('/about/#person') };

// Every statement here is also visible on the site.
const person = () => ({
  '@type': 'Person', ...me, name: profile.name, alternateName: ['Zine Eddine Boumrar', 'ZYNOCODES'], url: abs('/'),
  jobTitle: 'Backend and security engineer',
  description: 'Backend engineer in Algiers who builds Node.js systems and industrial software, with a Master’s degree in Information Systems Security.',
  address: { '@type': 'PostalAddress', addressLocality: 'Algiers', addressCountry: 'DZ' },
  worksFor: { '@type': 'Organization', name: 'BOMARE Company' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Blida 1' },
  knowsLanguage: ['ar', 'en', 'fr'],
  knowsAbout: ['nodejs', 'express', 'nestjs', 'postgresql', 'redis', 'realtime', 'mes', 'traceability', 'appsec', 'contracts', 'vulndetect', 'federated', 'pytorch', 'linux', 'react'].map((id) => skills.find((s) => s.id === id).name),
  sameAs: [profile.github, profile.linkedin],
});
const crumbs = (...items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });

function graph(page, path) {
  if (page.type === 'home') return [{ '@type': 'WebSite', '@id': abs('/#website'), name: profile.name, alternateName: 'ZYNOCODES', url: abs('/'), inLanguage: 'en', publisher: me }, person()];
  if (page.type === 'about') return [{ '@type': 'ProfilePage', '@id': abs(path), url: abs(path), name: meta(page).title, dateModified: site.updated, mainEntity: person() }, crumbs([profile.name, '/'], ['About', path])];
  if (page.type === 'research') return [{ '@type': 'Thesis', '@id': abs(path), url: abs(path), name: 'Federated Smart Contract Vulnerability Detection System', description: meta(page).desc, inSupportOf: 'Master’s degree in Information Systems Security', author: person(), inLanguage: 'en', keywords: 'federated learning, smart contract security, vulnerability detection, CodeBERTa, PyTorch, Flower', sameAs: profile.thesis }, crumbs([profile.name, '/'], ['Research', path])];
  if (page.type === 'project') {
    const p = byId[page.id];
    return [{ '@type': 'CreativeWork', '@id': abs(path), url: abs(path), name: p.name, headline: p.title, description: p.desc, image: abs(`/og/${p.id}.jpg`), author: person(), inLanguage: 'en', keywords: p.stack.join(', '), ...(p.repo && { sameAs: p.repo }) }, crumbs([profile.name, '/'], ['Projects', '/#projects'], [p.name, path])];
  }
  return null;
}

/** The tags of <head> for one address. Without a public address, tags that need one are left out. */
export function head(path) {
  const page = match(path), m = meta(page), found = page.type !== 'missing';
  const tag = (k, n, v) => `<meta ${k}="${n}" content="${esc(v)}" />`;
  const out = [`<title>${esc(m.title)}</title>`, tag('name', 'description', m.desc), tag('name', 'robots', found ? 'index, follow, max-image-preview:large' : 'noindex')];
  if (found) {
    out.push(tag('property', 'og:type', page.type === 'about' ? 'profile' : 'website'), tag('property', 'og:site_name', profile.name), tag('property', 'og:title', m.title), tag('property', 'og:description', m.desc), tag('property', 'og:locale', 'en_US'), tag('name', 'twitter:card', 'summary_large_image'));
    if (site.url) out.push(`<link rel="canonical" href="${abs(path)}" />`, tag('property', 'og:url', abs(path)), tag('property', 'og:image', abs(m.image)), tag('property', 'og:image:width', '1200'), tag('property', 'og:image:height', '630'), tag('property', 'og:image:alt', m.alt), `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph(page, path) }).replace(/</g, '\\u003c')}</script>`);
  }
  if (path === '/' && site.googleVerification) out.push(tag('name', 'google-site-verification', site.googleVerification));
  if (path === '/' && site.bingVerification) out.push(tag('name', 'msvalidate.01', site.bingVerification));
  return out.join('\n    ');
}

/** A plain summary for tools that read llms.txt. Google ignores this file; it repeats what the pages say. */
export const llms = () => `# ${profile.name}

> Backend and security engineer in Algiers. Works mainly with Node.js, PostgreSQL and Redis, leads the backend of a Manufacturing Execution System at BOMARE Company, and holds a Master’s degree in Information Systems Security.

## Pages

- [About](${abs('/about/')}): background, specialities and short answers
- [Research](${abs('/research/')}): federated learning for smart contract vulnerability detection

## Projects

${projects.map((p) => `- [${p.name}](${abs(p.path)}): ${p.desc}`).join('\n')}

## Skills

${domains.map((d) => `- ${d.name}: ${skills.filter((s) => s.domain === d.id).map((s) => s.name).join(', ')}`).join('\n')}

## Profiles

- [GitHub](${profile.github})
- [LinkedIn](${profile.linkedin})
`;
