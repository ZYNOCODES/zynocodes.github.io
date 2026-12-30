import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { projectLink, useMedia, useReducedMotion } from '../lib/hooks.js';

/** Leans a few pixels toward the pointer. Mouse only. */
export function Magnet({ children }) {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  if (!fine || still) return <span className="inline-block">{children}</span>;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.14); y.set((e.clientY - r.top - r.height / 2) * 0.22);
  };
  return <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>;
}

export default function ProjectButton({ project, children, className = 'btn' }) {
  return (
    <a className={`group ${className}`} {...projectLink(project.id)} aria-label={children ? undefined : `Read the project: ${project.name}`}>
      {children ?? 'Read the project'}
      <ArrowUpRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
