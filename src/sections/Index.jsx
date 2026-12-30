import { ArrowUpRight, Lock } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useState } from 'react';
import { Heading } from '../components/Reveal.jsx';
import Shot from '../components/Shot.jsx';
import { projects } from '../data/projects.js';
import { projectLink, useMedia, useReducedMotion } from '../lib/hooks.js';

const tools = ['PostgreSQL', 'Socket.IO', 'Redis', 'MySQL', 'React', 'Three.js'].map((t) => [t, projects.filter((p) => p.stack.includes(t)).length]);

export default function Index() {
  const [tool, setTool] = useState(null);
  const [over, setOver] = useState(null);
  const fine = useMedia('(hover: hover) and (min-width: 1024px)');
  const still = useReducedMotion();
  const spring = { stiffness: 220, damping: 28 };
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, spring), y = useSpring(my, spring);
  const move = (e) => { mx.set(Math.min(e.clientX + 28, innerWidth - 400)); my.set(Math.min(Math.max(e.clientY - 110, 76), innerHeight - 250)); };
  return (
    <section id="projects" className="bg-white">
      <div className="wrap band">
        <Heading>All fifteen projects</Heading>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Highlight projects by technology">
          {tools.map(([t, n]) => <button key={t} type="button" aria-pressed={tool === t} onClick={() => setTool(tool === t ? null : t)} className="min-h-11 rounded-lg border border-line px-4 text-[15px] font-medium transition-colors hover:border-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white">{t} <span className="tabular-nums opacity-75">{n}</span></button>)}
        </div>
        <p className="sr-only" aria-live="polite">{tool ? `${tools.find(([t]) => t === tool)[1]} projects use ${tool}` : ''}</p>
        <ul className="mt-8 border-t border-ink" onPointerMove={fine ? move : undefined} onPointerLeave={() => setOver(null)}>
          {projects.map((p) => {
            const out = tool && !p.stack.includes(tool);
            return (
              <li key={p.id} className={`flex border-b border-line transition-opacity duration-300 ${out ? 'opacity-30' : ''}`} onPointerEnter={() => setOver(p)}>
                <a {...projectLink(p.id)} className="group grid min-h-16 min-w-0 flex-1 items-baseline gap-x-6 py-4 text-left md:grid-cols-[minmax(0,1.1fr)_9rem_minmax(0,1.5fr)]">
                  <span className="font-display text-[clamp(1.35rem,2.1vw,1.85rem)] leading-tight font-medium tracking-[-0.02em] transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-accent">{p.name}</span>
                  <span className="text-[15px] text-slate">{p.kind}</span>
                  <span className="hidden truncate text-[15px] text-slate md:block">{p.stack.join(', ')}</span>
                </a>
                {p.repo
                  ? <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`} className="grid w-12 shrink-0 place-items-center text-slate transition-colors hover:text-accent"><ArrowUpRight size={20} aria-hidden /></a>
                  : <span className="grid w-12 shrink-0 place-items-center text-slate" title="Private repository"><Lock size={17} aria-label="Private repository" /></span>}
              </li>
            );
          })}
        </ul>
      </div>
      {fine && !still && (
        <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-30 h-[228px] w-[364px]">
          <AnimatePresence>
            {over && <motion.div key={over.id} className="absolute inset-0 overflow-hidden rounded-xl bg-ink shadow-2xl ring-1 ring-ink/15" initial={{ clipPath: 'inset(50% 0 50% 0)' }} animate={{ clipPath: 'inset(0% 0 0% 0)' }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.45 }}><Shot project={over} shot={over.shots[0]} sizes="364px" eager className="size-full object-cover object-top" /></motion.div>}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
