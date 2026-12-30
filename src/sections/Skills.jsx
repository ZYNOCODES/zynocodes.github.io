import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Heading } from '../components/Reveal.jsx';
import { byId } from '../data/projects.js';
import { domains, repos, skillById, skills } from '../data/skills.js';
import { projectLink, useMedia } from '../lib/hooks.js';

const places = { work: ['BOMARE Company', '#experience'], freelance: ['Freelance work', '#experience'], study: ['Education', '#experience'], research: ['Graduation research', '/research/'] };
const plain = (s) => s.toLowerCase().replace(/[.\-/]/g, '');
const index = Object.fromEntries(skills.map((s) => [s.id, plain([s.name, s.also, s.text, domains.find((d) => d.id === s.domain).name, ...s.proof.map((p) => byId[p]?.name ?? '')].join(' '))]));
const finds = (s, q) => plain(q).split(/\s+/).every((w) => index[s.id].includes(w));

/** Where a skill was used: a project, a job, the research or a public repository. */
function Proof({ s, className }) {
  return s.proof.length > 0 && (
    <ul className={className}>
      {s.proof.map((p) => {
        const [name, href] = byId[p] ? [byId[p].name] : places[p] ?? repos[p];
        const props = byId[p] ? projectLink(p) : { href, ...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' }) };
        return <li key={p}><a {...props} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-current/35 underline-offset-4 hover:decoration-current">{name}{href?.startsWith('http') && <ArrowUpRight size={15} aria-label="on GitHub" />}</a></li>;
      })}
    </ul>
  );
}

function Skill({ s, on, near, dim, shown, full, onPick }) {
  return (
    <li id={`skill-${s.id}`} className={`skill scroll-mt-28 break-inside-avoid ${shown ? '' : 'hidden'}`} data-link={on ? 'on' : near ? 'near' : undefined}>
      <button type="button" data-row={s.id} aria-pressed={on} onClick={() => onPick(s.id)} className={`flex min-h-11 w-full items-center justify-between gap-4 rounded text-left text-[17px] leading-tight lg:min-h-9 ${on ? 'font-bold text-white' : near ? 'font-semibold text-white' : dim ? 'text-white/75 hover:text-white' : 'text-white/90 hover:text-white'}`}>
        <span className="relative z-10">{s.name}</span><i aria-hidden className="port" />
      </button>
      <div className={`note pb-4 text-[15px] leading-relaxed text-white/85 ${full ? '' : on ? 'lg:hidden' : 'hidden'}`}>
        <p className="max-w-[60ch]">{s.text}</p>
        <Proof s={s} className="mt-1 flex flex-wrap gap-x-5 text-white" />
      </div>
    </li>
  );
}

/** Curves from the chosen skill to the skills it works with, measured from the real rows. */
function useWires(board, id, key, wide) {
  const [wires, setWires] = useState([]);
  useEffect(() => {
    if (!wide) { setWires([]); return undefined; }
    const draw = () => {
      const b = board.current.getBoundingClientRect();
      // Each row can be reached from its port on the right, or just before its name on the left.
      const at = (n) => { const r = board.current.querySelector(`[data-row="${n}"]`)?.getBoundingClientRect(); return r?.width ? { left: r.left - b.left - 15, right: r.right - b.left - 5, y: r.top - b.top + r.height / 2 } : null; };
      const from = at(id);
      setWires(!from ? [] : skillById[id].near.flatMap((n) => {
        const to = at(n);
        if (!to) return [];
        const side = Math.sign(Math.round((to.left - from.left) / 20)); // -1 left, 0 same column, 1 right
        const x1 = side < 0 ? from.left : from.right, x2 = side > 0 ? to.left : to.right;
        const reach = side ? Math.max(30, Math.abs(x2 - x1) * 0.5) : Math.min(40, 14 + Math.abs(to.y - from.y) * 0.06);
        const c2 = side > 0 ? x2 - reach : x2 + reach;
        return [{ n, x: x2, y: to.y, start: side < 0 && [x1, from.y], d: `M${x1} ${from.y}C${side < 0 ? x1 - reach : x1 + reach} ${from.y} ${c2} ${to.y} ${x2} ${to.y}` }];
      }));
    };
    draw();
    const o = new ResizeObserver(draw); o.observe(board.current);
    return () => o.disconnect();
  }, [board, id, key, wide]);
  return wires;
}

export default function Skills() {
  const wide = useMedia('(min-width: 1024px)');
  const [id, setId] = useState('nodejs');
  const [domain, setDomain] = useState(null);
  const [text, setText] = useState('');
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(['backend']); // small screens: groups that are unfolded
  const board = useRef(null);
  const q = text.trim();
  const hits = useMemo(() => new Set(skills.filter((s) => (!domain || s.domain === domain) && (!q || finds(s, q))).map((s) => s.id)), [domain, q]);
  const full = all || Boolean(domain);
  const chosen = skillById[id];
  const wires = useWires(board, id, `${domain}|${q}|${all}`, wide);

  const pick = (n) => { setId(n); if (!hits.has(n)) { setDomain(null); setText(''); } setOpen((o) => [...new Set([...o, skillById[n].domain])]); };
  // A link such as /#skill-redis opens that skill.
  useEffect(() => {
    const read = () => {
      const n = location.hash.replace('#skill-', '');
      if (!location.hash.startsWith('#skill-') || !skillById[n]) return;
      setId(n); setDomain(null); setText(''); setOpen((o) => [...o, skillById[n].domain]);
      setTimeout(() => document.getElementById(`skill-${n}`)?.scrollIntoView({ block: 'center' }), 80);
    };
    read(); addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  const chip = 'min-h-11 shrink-0 rounded-lg border border-white/35 px-3.5 text-[15px] font-medium transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink';
  const filter = (d) => { setDomain(d); if (d) setId(skills.find((s) => s.domain === d && (!q || finds(s, q)))?.id ?? id); };

  return (
    <section id="skills" className="on-dark bg-board text-white">
      <div className="wrap band">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
          <Heading className="h-title max-w-[17ch]">Skills, wired to the work that proves them.</Heading>
          <p className="max-w-[46ch] text-lg text-white/85">Choose a skill to see how I use it, what it works with and which project shows it. I left out ratings: the projects say more.</p>
        </div>

        <div className="mt-[clamp(32px,4vw,56px)] flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search size={19} aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
            <input type="search" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && hits.size) pick([...hits][0]); if (e.key === 'Escape') setText(''); }} aria-label="Search skills" placeholder="Search, like Redis" className="h-12 w-full rounded-lg border border-white/45 bg-transparent pr-12 pl-11 text-white placeholder:text-white/75 [&::-webkit-search-cancel-button]:hidden" />
            {text && <button type="button" onClick={() => setText('')} aria-label="Clear the search" className="absolute top-0 right-0 grid size-12 place-items-center"><X size={18} aria-hidden /></button>}
          </div>
          <div role="group" aria-label="Filter skills by field" className="-mx-5 flex max-w-[100vw] gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <button type="button" aria-pressed={!domain} onClick={() => filter(null)} className={chip}>All fields</button>
            {domains.map((d) => <button key={d.id} type="button" aria-pressed={domain === d.id} onClick={() => filter(domain === d.id ? null : d.id)} aria-label={d.name} className={chip}>{d.short}</button>)}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{q || domain ? `${hits.size} ${hits.size === 1 ? 'skill' : 'skills'} shown` : ''}</p>

        <div className="mt-[clamp(32px,4vw,56px)] grid items-start gap-x-16 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
          <div ref={board} className="relative">
            {wires.length > 0 && <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">{wires.map((w, i) => <g key={`${id}-${w.n}`}><path d={w.d} pathLength="1" className="wire" style={{ animationDelay: `${i * 60}ms` }} /><circle cx={w.x} cy={w.y} r="4" fill="#9dbdff" />{w.start && <circle cx={w.start[0]} cy={w.start[1]} r="4" fill="#fff" />}</g>)}</svg>}
            <div className={domain ? '' : 'lg:columns-2 lg:gap-x-16 xl:columns-3'}>
              {domains.map((d) => {
                const own = skills.filter((s) => s.domain === d.id), some = own.some((s) => hits.has(s.id)), unfolded = Boolean(q || domain || all || open.includes(d.id));
                return (
                  <section key={d.id} className={`border-t border-white/30 pt-4 lg:mb-10 lg:break-inside-avoid ${some ? '' : 'hidden'}`}>
                    <h3 className="font-display text-[1.45rem] leading-tight font-semibold tracking-tight">
                      <span className="hidden lg:block">{d.name}</span>
                      <button type="button" aria-expanded={unfolded} onClick={() => setOpen(open.includes(d.id) ? open.filter((x) => x !== d.id) : [...open, d.id])} className="flex min-h-12 w-full items-center justify-between text-left lg:hidden">{d.name}<ChevronDown size={22} aria-hidden className={`transition-transform ${unfolded ? 'rotate-180' : ''}`} /></button>
                    </h3>
                    <p className="mt-1.5 max-w-[46ch] pb-3 text-[15px] text-white/80">{d.line}</p>
                    <ul className={`pb-5 lg:pb-0 ${domain ? 'gap-x-14 md:columns-2' : ''} ${unfolded ? '' : 'fold hidden lg:block'}`}>
                      {own.map((s) => <Skill key={s.id} s={s} on={s.id === id} near={chosen.near.includes(s.id)} dim shown={hits.has(s.id)} full={full} onPick={pick} />)}
                    </ul>
                  </section>
                );
              })}
            </div>
            {hits.size === 0 && <div className="border-t border-white/30 py-10"><p className="text-xl font-semibold">No skill matches “{q}”.</p><p className="mt-2 text-white/85">I list only what I have used or studied.</p><button type="button" className="btn mt-6 bg-white text-ink hover:bg-sky" onClick={() => { setText(''); setDomain(null); }}>Show all skills</button></div>}
          </div>

          <aside aria-live="polite" aria-label="Chosen skill" className="sticky top-24 hidden rounded-xl bg-white p-7 text-ink shadow-2xl lg:block">
            <div key={id} className="swap">
              <p className="text-[15px] font-medium text-accent">{domains.find((d) => d.id === chosen.domain).name}</p>
              <p className="mt-1 font-display text-[1.9rem] leading-tight font-semibold tracking-tight">{chosen.name}</p>
              <p className="mt-4 text-lg leading-normal">{chosen.text}</p>
              <p className="mt-6 text-[15px] text-slate">Works with</p>
              <ul className="mt-2 flex flex-wrap gap-2">{chosen.near.map((n) => <li key={n}><button type="button" onClick={() => pick(n)} className="min-h-10 rounded-lg bg-mist px-3.5 text-[15px] font-semibold transition-colors hover:bg-accent hover:text-white">{skillById[n].name}</button></li>)}</ul>
              {chosen.proof.length > 0 && <><p className="mt-6 text-[15px] text-slate">Where it shows</p><Proof s={chosen} className="mt-1 grid justify-items-start" /></>}
            </div>
          </aside>
        </div>
        <button type="button" aria-pressed={all} onClick={() => setAll(!all)} className="btn btn-line mt-8 lg:mt-2">{all ? 'Hide the descriptions' : 'Show every description'}</button>
      </div>
    </section>
  );
}
