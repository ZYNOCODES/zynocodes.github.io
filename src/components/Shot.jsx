import sizes from '../data/shot-sizes.json';

/** The size comes from shot-sizes.json, so the space is reserved before the file arrives. `--ratio` and `--full` let CSS fit it in a box. */
export default function Shot({ project, shot, eager = false, sizes: s = '(min-width: 900px) 60vw, 100vw', className = '' }) {
  const [file, caption] = shot;
  const name = `${project.id}/${file.split('/').pop()}`;
  const [w, h] = sizes[name];
  return (
    <img className={className} style={{ '--ratio': w / h, '--full': `${w}px` }} src={`/shots/${name}.webp`} srcSet={`/shots/${name}-720.webp ${Math.min(w, 720)}w, /shots/${name}.webp ${w}w`}
      sizes={s} width={w} height={h} alt={`${project.name}: ${caption}`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}
