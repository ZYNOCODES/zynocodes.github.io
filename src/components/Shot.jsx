import sizes from '../data/shot-sizes.json';

export default function Shot({ project, shot, eager = false, sizes: s = '(min-width: 900px) 60vw, 100vw', className = '' }) {
  const [file, caption] = shot;
  const name = `${project.id}/${file.split('/').pop()}`;
  const [w, h] = sizes[name];
  return (
    <img className={className} src={`/shots/${name}.webp`} srcSet={`/shots/${name}-720.webp ${Math.min(w, 720)}w, /shots/${name}.webp ${w}w`}
      sizes={s} width={w} height={h} alt={`${project.name}: ${caption}`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}
