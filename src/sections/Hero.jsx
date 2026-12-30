import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Magnet } from '../components/ProjectButton.jsx';
import { profile } from '../data/profile.js';
import { byId } from '../data/projects.js';
import { projectLink, useMedia, useOnScreen, useReducedMotion } from '../lib/hooks.js';
import { faces } from './Faces.jsx';
import { scenes } from './Scenes.jsx';

// Each step has its own picture and project. The opening view is one system, taken apart into its first four.
const steps = [
  { id: 'interface', name: 'Interface', title: 'What people see', text: 'Web applications, wall displays and desktop stations. I build the full product, so the screen and the system behind it agree.', projects: ['mes'] },
  { id: 'services', name: 'Services', title: 'What does the work', text: 'APIs, queues and real-time events in Node.js. Slow work leaves the request: a queue paces every call and the answers come back live.', projects: ['ivr'] },
  { id: 'data', name: 'Data', title: 'What must stay true', text: 'PostgreSQL with transactions, constraints and idempotency keys. A payment can arrive twice and the ledger still records it once.', projects: ['qrpay'] },
  { id: 'machines', name: 'Machines', title: 'What touches the real world', text: 'Scanners, label printers, Raspberry Pi gateways and vehicle trackers. Industrial software has to survive bad cables and broken packets.', projects: ['gps', 'mes'] },
  { id: 'security', name: 'Security', title: 'What surrounds all of it', text: 'I hold a Master’s degree in Information Systems Security. People, stations and displays each get their own identity, limited to what they need.', projects: ['lcm'] },
];
const layers = steps.slice(0, 4);

const REST = 58, OPEN = 128;

/** The exploded view. `gap` is the distance between planes. */
function Stack({ gap, onPick, scale, named = true }) {
  const reach = useTransform(gap, (g) => g * 3);
  const line = useTransform(gap, (g) => 350 + 21 - g * 1.5);
  const right = useTransform(gap, (g) => 350 - 21 - g * 1.5);
  return (
    <div style={{ width: (named ? 760 : 660) * scale, height: 700 * scale }} className="shrink-0">
      <div className="stack" style={{ transform: `scale(${scale})` }}>
        <motion.i aria-hidden className="absolute left-[22px] w-px bg-slate/50" style={{ top: line, height: reach }} />
        <motion.i aria-hidden className="absolute left-[638px] w-px bg-slate/50" style={{ top: right, height: reach }} />
        {[3, 2, 1, 0].map((i) => <Plane key={i} i={i} gap={gap} />)}
        <motion.i aria-hidden className="absolute left-[634px] top-0 w-[9px]" style={{ y: right, height: reach }}><i className="pulse absolute left-0 block size-[9px] rounded-full bg-accent" /></motion.i>
        {named && layers.map((l, i) => <Label key={l.id} l={l} i={i} gap={gap} onPick={onPick} />)}
      </div>
    </div>
  );
}
function Plane({ i, gap }) {
  const y = useTransform(gap, (g) => (i - 1.5) * g);
  return (
    <motion.div className="plane-slot" style={{ y }} aria-hidden>
      <div className="plane-edge" /><div className="plane">{faces[layers[i].id]}</div>
    </motion.div>
  );
}
function Label({ l, i, gap, onPick }) {
  const y = useTransform(gap, (g) => 350 - 21 - 22 + (i - 1.5) * g);
  const cls = 'flex h-11 items-center gap-2 text-lg font-semibold transition-colors';
  return (
    <motion.div className="absolute top-0 left-[640px]" style={{ y }}>
      {onPick ? <button type="button" onClick={() => onPick(i)} className={`${cls} hover:text-accent`}><i aria-hidden className="h-px w-5 bg-current" />{l.name}</button> : <span className={cls}><i aria-hidden className="h-px w-5 bg-current" />{l.name}</span>}
    </motion.div>
  );
}

function Intro({ tab = 0 }) {
  return (
    <div>
      <h1 className="text-[clamp(3.4rem,7.3vw,7.6rem)] leading-[0.94] font-semibold tracking-[-0.045em]" aria-label={profile.name}>
        {profile.name.split(' ').map((w, i) => (
          <span key={w} aria-hidden className="-mb-[0.1em] block overflow-clip pb-[0.1em]"><span className="rise block" style={{ animationDelay: `${0.08 * i}s` }}>{w}</span></span>
        ))}
      </h1>
      <p className="mt-7 max-w-[25ch] font-display text-[clamp(1.35rem,2vw,1.9rem)] leading-[1.25] font-medium tracking-[-0.015em]">I engineer the systems <span className="text-accent">beneath the interface</span>.</p>
      <p className="mt-4 max-w-[46ch] text-slate">Backend and security engineer in Algiers. Factories, call centres, vehicle fleets and payment flows run on this kind of software.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Magnet><a href="#work" tabIndex={tab} className="btn">See selected work <ArrowDown size={18} aria-hidden /></a></Magnet>
        <a href="#contact" tabIndex={tab} className="btn btn-line">Get in touch</a>
      </div>
      <p className="mt-8 flex items-center gap-3 text-[15px] text-slate"><i aria-hidden className="size-2 rounded-full bg-accent" />Full stack engineer at BOMARE Company, and freelance</p>
    </div>
  );
}
const Links = ({ s, tab = 0, className }) => <div className={`flex flex-wrap gap-x-7 ${className}`}>{s.projects.map((id) => <a key={id} tabIndex={tab} {...projectLink(id)} className="link inline-flex min-h-11 items-center gap-1.5">See it in {byId[id].name}<ArrowUpRight size={17} aria-hidden /></a>)}</div>;

function StepText({ s, tab = 0 }) {
  return (
    <div>
      <h2 className="h-title max-w-[12ch]">{s.title}</h2>
      <p className="mt-6 max-w-[42ch] text-xl leading-normal text-slate">{s.text}</p>
      <Links s={s} tab={tab} className="mt-6" />
    </div>
  );
}

function StepPicture({ id }) {
  const [ref, on] = useOnScreen('200px');
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (on) setSeen(true); }, [on]);
  const Picture = scenes[id];
  return <div ref={ref} className={`mx-auto aspect-[760/700] w-full max-w-[560px] ${on ? '' : 'scene-off'}`}>{seen && <Picture />}</div>;
}

const STORY = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

/**
 * On a large screen the hero stays in place and the scroll tells the story. Elsewhere the steps follow as a list.
 * The `story:` classes hold the same condition as STORY, so the first paint has the right layout before any script runs.
 */
export default function Hero() {
  const pinned = useMedia(STORY);
  const still = useReducedMotion();
  const root = useRef(null), box = useRef(null);
  const [at, setAt] = useState(-1);
  const [fit, setFit] = useState(null);
  const [seen, setSeen] = useState(false); // step pictures load once the visitor starts scrolling
  const { scrollYProgress: p } = useScroll({ target: root, offset: ['start start', 'end end'] });
  const { scrollYProgress: near } = useScroll({ target: box, offset: ['start end', 'center center'] });
  const intro = useMotionValue(0);
  const lean = useSpring(0, { stiffness: 80, damping: 18 });
  const storyGap = useTransform([p, intro, lean], ([v, a, l]) => (REST + (OPEN - REST) * Math.min(1, v / 0.14)) * a + l);
  const listGap = useTransform(near, [0.35, 1], [REST, OPEN]);
  const fixed = useMotionValue(OPEN);
  useEffect(() => { const c = animate(intro, 1, { duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }); return () => c.stop(); }, [intro]);
  useMotionValueEvent(p, 'change', (v) => { if (!pinned) return; if (v > 0.01) setSeen(true); setAt(v < 0.1 ? -1 : Math.min(4, Math.floor((v - 0.1) / 0.18))); });
  useEffect(() => { if (!pinned) setAt(-1); }, [pinned]);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => { const w = e.contentRect.width, named = w >= 560; setFit({ named, scale: w / (named ? 760 : 660) }); });
    o.observe(box.current); return () => o.disconnect();
  }, []);
  const go = (i) => { const r = root.current.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (0.1 + 0.18 * i + 0.09) * (r.height - innerHeight) }); };
  const texts = [<Intro key="i" tab={at === -1 ? 0 : -1} />, ...(pinned ? steps.map((s, i) => <StepText key={s.id} s={s} tab={at === i ? 0 : -1} />) : [])];
  return (
    <section id="top" ref={root} className="story:h-[480vh]" onPointerMove={(e) => { if (pinned && e.pointerType === 'mouse') lean.set((0.5 - e.clientY / innerHeight) * 16); }}>
      <div className="story-pin story:sticky story:top-0 story:h-screen story:overflow-clip">
        <div className="wrap grid items-center gap-x-10 gap-y-6 pt-28 md:pt-36 lg:grid-cols-[1fr_1.15fr] story:h-full story:grid-cols-[minmax(0,1fr)_auto] story:gap-4 story:pt-16">
          <div className="grid items-center">
            {texts.map((t, i) => (
              <motion.div key={i} className={`col-start-1 row-start-1 ${i === at + 1 ? '' : 'pointer-events-none'}`} initial={false} animate={i === at + 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: i < at + 1 ? -28 : 28 }} transition={{ duration: 0.45, delay: i === at + 1 ? 0.12 : 0 }}>{t}</motion.div>
            ))}
          </div>
          <div ref={box} className="stack-box relative">
            {fit && <motion.div initial={{ opacity: 0 }} animate={at < 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }} style={{ pointerEvents: at < 0 ? 'auto' : 'none' }} inert={at >= 0}><Stack gap={pinned ? storyGap : still ? fixed : listGap} onPick={pinned ? go : undefined} scale={fit.scale} named={fit.named} /></motion.div>}
            {pinned && seen && steps.map((s, i) => {
              const Picture = scenes[s.id];
              return <motion.div key={s.id} className={`pointer-events-none absolute inset-0 ${i === at ? '' : 'scene-off'}`} aria-hidden={i !== at} initial={false} animate={i === at ? { opacity: 1, y: 0 } : { opacity: 0, y: i < at ? -44 : 44 }} transition={{ duration: 0.55, delay: i === at ? 0.12 : 0 }}><Picture /></motion.div>;
            })}
          </div>
        </div>
        {pinned && <ol className={`wrap absolute inset-x-0 bottom-7 flex gap-6 transition-opacity duration-300 ${at < 0 ? 'pointer-events-none opacity-0' : ''}`} aria-label="Layers of the system">
          {steps.map((s, i) => <li key={s.id}><button type="button" tabIndex={at < 0 ? -1 : 0} onClick={() => go(i)} aria-current={at === i ? 'step' : undefined} className="min-h-11 border-b-2 border-line text-[15px] font-medium text-slate transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:text-ink">{s.name}</button></li>)}
        </ol>}
      </div>
      {!pinned && <div className="story-list wrap story:hidden"><ol className="mt-10 border-t border-line">
        {steps.map((s) => (
          <li key={s.id} className="grid items-center gap-x-12 gap-y-8 border-b border-line py-10 md:grid-cols-2">
            <div><h2 className="h-item">{s.title}</h2><div className="mt-3"><p className="max-w-[56ch] text-slate">{s.text}</p><Links s={s} className="mt-2" /></div></div>
            <StepPicture id={s.id} />
          </li>
        ))}
      </ol></div>}
    </section>
  );
}
