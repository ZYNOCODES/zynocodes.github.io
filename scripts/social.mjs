// Sharing pictures, 1200 by 630, from the real screenshots. Run after changing the first screenshot of a project.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { projects } from '../src/data/projects.js';

const pub = new URL('../public/', import.meta.url).pathname;
await mkdir(`${pub}og`, { recursive: true });
await Promise.all(projects.map(async (p) => {
  const tall = await sharp(`${pub}shots/${p.id}/${p.shots[0][0].split('/').pop()}.webp`).resize({ width: 1040, height: 540, fit: 'inside' }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#101c30' } }).composite([{ input: tall, gravity: 'centre' }]).jpeg({ quality: 84 }).toFile(`${pub}og/${p.id}.jpg`);
}));
