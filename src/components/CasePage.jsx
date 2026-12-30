import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { byId, projects } from '../data/projects.js';
import sizes from '../data/shot-sizes.json';
import { closeProject, projectLink, returnFocus, useOnScreen, useOpenProject, useReducedMotion } from '../lib/hooks.js';
import { skillsOf } from '../data/skills.js';
import { meta } from '../lib/meta.js';
import Crumbs from './Crumbs.jsx';
import Flow from './Flow.jsx';
import Shot from './Shot.jsx';

const EVERY = 5000;

/** `page` is true on the project's own address; otherwise the same content opens as a sheet over the home page. */
function Body({ project, page = false }) {
  const [at, setAt] = useState(0);
  const count = project.shots.length;
  const still = useReducedMotion();
  const [choice, setPlaying] = useState(null);
  const playing = choice ?? !still;
  const [held, setHeld] = useState(false);
  const [stageRef, visible] = useOnScreen();
  // The screens change by themselves. Choosing one restarts the wait; the pointer on the picture holds it.
  useEffect(() => {
    if (!playing || held || !visible || count < 2) return undefined;
    const t = setTimeout(() => setAt((at + 1) % count), EVERY);
    return () => clearTimeout(t);
  }, [at, playing, held, visible, count]);
  const top = useRef(null);
  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length], prev = projects[(i - 1 + projects.length) % projects.length];
  useEffect(() => { if (!page) top.current?.closest('[role=dialog]')?.scrollTo(0, 0); }, [page]);
  const H = page ? 'h2' : 'h3';
  const shot = project.shots[at];
  // One stage height per project, so changing screen never moves the page. Phone screens need the tall one.
  const tall = project.shots.some(([file]) => { const [w, h] = sizes[`${project.id}/${file.split('/').pop()}`]; return h > w; });
  const stage = tall ? 'min(clamp(320px,72vh,760px),112vw)' : 'min(clamp(230px,72vh,760px),62vw)';
  return (
    <div ref={top}>
      {!page && <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <div className="wrap flex h-16 items-center justify-between"><p className="text-slate">{project.kind}</p><Dialog.Close className="-mr-3 flex h-12 items-center gap-2 px-3 font-semibold hover:text-accent">Close <X size={20} aria-hidden /></Dialog.Close></div>
      </header>}
      <div className={`wrap py-[clamp(32px,5vw,72px)] ${page ? 'pt-24' : 'swap'}`}>
        {page && <div className="mb-8"><Crumbs items={[['Home', '/'], ['Projects', '/#projects'], [project.name]]} /></div>}
        <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.25fr_1fr]">
          <div>{page ? <h1 className="h-title">{project.name}</h1> : <Dialog.Title className="h-title">{project.name}</Dialog.Title>}<p className="mt-3 text-lg font-medium text-accent">{project.title}</p></div>
          {page ? <p className="max-w-[46ch] text-xl leading-normal">{project.line}</p> : <Dialog.Description className="max-w-[46ch] text-xl leading-normal">{project.line}</Dialog.Description>}
        </div>
        <figure className="mt-10">
          <div ref={stageRef} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); }} onPointerLeave={() => setHeld(false)} className="grid place-items-center rounded-xl bg-mist p-3 md:p-6" style={{ height: stage, '--stage': stage }}>
            <Shot key={shot[0]} project={project} shot={shot} eager sizes="(min-width: 1200px) 1150px, 95vw" className="swap h-auto w-[min(100%,var(--full),calc((var(--stage)-24px)*var(--ratio)))] rounded-lg shadow-xl md:w-[min(100%,var(--full),calc((var(--stage)-48px)*var(--ratio)))]" />
          </div>
          <div className="mt-1 flex min-h-13 items-center justify-between gap-4"><figcaption className="leading-snug text-slate">{shot[1]}</figcaption>
            {count > 1 && <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the screens' : 'Play the screens'} className="-mr-3 grid size-11 shrink-0 place-items-center text-slate hover:text-accent">{playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}</button>}
          </div>
        </figure>
        <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Screens">
          {project.shots.map((s, n) => <button key={s[0]} type="button" aria-pressed={n === at} aria-label={s[1]} onClick={() => setAt(n)} className="h-14 w-[88px] overflow-hidden rounded-md opacity-60 outline-offset-2 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-accent"><Shot project={project} shot={s} sizes="88px" className="size-full object-cover object-top" /></button>)}
        </div>
        <section className="mt-[clamp(48px,6vw,88px)]"><H className="h-item mb-7">Beneath the interface</H><Flow columns={project.flow} /></section>
        <div className="mt-[clamp(48px,6vw,88px)] grid gap-x-14 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
          <div><H className="h-item mb-6">How it works</H>{[project.body, ...project.text].map((t) => <p key={t} className="mb-5 max-w-[58ch] text-lg">{t}</p>)}
            {project.repo ? <a className="btn mt-4" href={project.repo} target="_blank" rel="noreferrer">Documentation on GitHub <ArrowUpRight size={18} aria-hidden /></a> : <p className="mt-6 text-slate">The repository is private. Screens show fictional demo data.</p>}
          </div>
          <div><ul className="border-t border-ink">{project.points.map((p) => <li key={p} className="border-b border-line py-3.5 leading-snug font-medium">{p}</li>)}</ul><p className="mt-5 text-slate">{project.stack.join(', ')}</p>
            <H className="mt-10 mb-3 font-display text-xl font-semibold">What it does</H><ul className="grid list-disc gap-1.5 pl-5 text-slate marker:text-accent">{project.features.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
        <section className="mt-[clamp(48px,6vw,88px)] border-t border-ink pt-8"><H className="font-display text-xl font-semibold">Skills used in {project.name}</H><ul className="mt-3 flex flex-wrap gap-x-7">{skillsOf(project.id, project.stack).map((s) => <li key={s.id}><a href={`/#skill-${s.id}`} className="link inline-flex min-h-11 items-center">{s.name}</a></li>)}</ul></section>
      </div>
      <nav className="on-dark bg-ink text-white" aria-label="Other projects">
        <div className="wrap grid grid-cols-2">
          <a {...projectLink(prev.id)} className="group flex items-center gap-4 py-9 text-left font-display text-[clamp(1.05rem,2vw,1.7rem)] font-medium hover:text-sky"><ArrowLeft className="shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden />{prev.name}</a>
          <a {...projectLink(next.id)} className="group flex items-center justify-end gap-4 py-9 text-right font-display text-[clamp(1.05rem,2vw,1.7rem)] font-medium hover:text-sky">{next.name}<ArrowRight className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></a>
        </div>
      </nav>
    </div>
  );
}

export const ProjectPage = ({ id }) => <Body project={byId[id]} page />;

export default function CasePage() {
  const project = byId[useOpenProject()];
  useEffect(() => { document.title = meta(project ? { type: 'project', id: project.id } : { type: 'home' }).title; }, [project]);
  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(open) => { if (!open) closeProject(); }}>
      <Dialog.Portal>
        <Dialog.Content onCloseAutoFocus={(e) => { e.preventDefault(); returnFocus(); }} className="case fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-paper outline-none">
          {project && <Body key={project.id} project={project} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
