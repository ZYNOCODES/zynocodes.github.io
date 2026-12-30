// Converts the documentation screenshots in ../projects into the WebP files used by the site.
// Usage: npm run images
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { projects } from '../src/data/projects.js';

const root = path.resolve(import.meta.dirname, '..');
const source = path.resolve(root, '../projects');
const out = path.join(root, 'public/shots');
fs.rmSync(out, { recursive: true, force: true });

const sizes = {};
const jobs = projects.flatMap((p) => p.shots.map(async ([file]) => {
  const src = path.join(source, p.folder, 'docs/screenshots', `${file}.png`);
  const name = `${p.id}/${path.basename(file)}`;
  fs.mkdirSync(path.join(out, p.id), { recursive: true });
  const img = sharp(src);
  const { width, height } = await img.metadata();
  const w = Math.min(width, 1440);
  sizes[name] = [w, Math.round((height * w) / width)];
  await img.clone().resize({ width: w }).webp({ quality: 80 }).toFile(path.join(out, `${name}.webp`));
  await img.clone().resize({ width: Math.min(width, 720) }).webp({ quality: 76 }).toFile(path.join(out, `${name}-720.webp`));
}));
// Full-bleed pictures, cropped clear of the interface that was on screen.
const views = path.join(root, 'public/views');
fs.mkdirSync(views, { recursive: true });
const view = async (from, name, box) => {
  const img = sharp(path.join(source, from));
  const { width: w, height: h } = await img.metadata();
  const area = { left: Math.round(w * box[0]), top: Math.round(h * box[1]), width: Math.round(w * box[2]), height: Math.round(h * box[3]) };
  await img.extract(area).webp({ quality: 82 }).toFile(path.join(views, `${name}.webp`));
};
jobs.push(view('maqam-echahid-3d/docs/screenshots/scene-1.png', 'maqam', [0, 0.18, 0.93, 0.82]), view('hotel-3d-experience/docs/screenshots/sea.png', 'vellmare', [0, 0, 1, 1]));
await Promise.all(jobs);
const sorted = Object.fromEntries(Object.entries(sizes).sort());
fs.writeFileSync(path.join(root, 'src/data/shot-sizes.json'), JSON.stringify(sorted, null, 1));
console.log(`${jobs.length} pictures converted`);
