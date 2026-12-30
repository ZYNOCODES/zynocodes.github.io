import { projects } from '../data/projects.js';

/** Every address of the site. The build writes one HTML file for each. */
export const paths = ['/', '/about/', '/research/', ...projects.map((p) => p.path)];
export function match(pathname) {
  const path = pathname.replace(/\/*$/, '/');
  if (path === '/') return { type: 'home' };
  if (path === '/about/') return { type: 'about' };
  if (path === '/research/') return { type: 'research' };
  const p = projects.find((x) => x.path === path);
  return p ? { type: 'project', id: p.id } : { type: 'missing' };
}
