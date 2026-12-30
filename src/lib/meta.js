import { byId } from '../data/projects.js';

const NAME = 'Zineeddine Boumrar';
/** Title and description of every page. */
export function meta({ type, id }) {
  if (type === 'project') { const p = byId[id]; return { title: `${p.name}: ${p.title}`, desc: p.desc, image: `/og/${p.id}.jpg`, alt: `${p.name}, ${p.shots[0][1].toLowerCase()}` }; }
  const image = '/og/home.jpg', alt = `${NAME}, backend and security engineer`;
  if (type === 'about') return { title: `About ${NAME}, backend and security engineer`, desc: `Who ${NAME} is: a Node.js backend engineer in Algiers who builds industrial software and holds a Master’s degree in Information Systems Security.`, image, alt };
  if (type === 'research') return { title: 'Federated learning for smart contract vulnerability detection', desc: `Research by ${NAME}: detecting smart contract vulnerabilities with CodeBERTa and federated learning, without sharing source code. Methods and results.`, image, alt };
  if (type === 'missing') return { title: `Page not found | ${NAME}`, desc: 'This page does not exist.', image, alt };
  return { title: `${NAME} | Node.js Backend and Security Engineer`, desc: 'Backend engineer in Algiers: Node.js, PostgreSQL and Redis, industrial MES software, and a Master’s degree in Information Systems Security. See 15 projects.', image, alt };
}
