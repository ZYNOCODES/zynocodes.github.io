import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile.js';

const stops = [['work', 'Selected work'], ['projects', 'All projects'], ['skills', 'Skills'], ['research', 'Research'], ['experience', 'Experience'], ['contact', 'Contact']];

/** `home` is false on the separate pages, where the links lead back to the sections of the home page. */
export default function Nav({ home = true, here = null }) {
  const to = (id) => (home ? `#${id}` : `/#${id}`);
  const [active, setActive] = useState(here);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef(null), toggle = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      setScrolled(scrollY > 12);
      if (!home) return;
      const passed = stops.filter(([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4);
      setActive(end ? 'contact' : passed.at(-1)?.[0] ?? null);
    };
    const ask = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); cancelAnimationFrame(raf); };
  }, [home]);
  useEffect(() => {
    if (!open) return undefined;
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const away = (e) => { if (!nav.current.contains(e.target)) setOpen(false); };
    addEventListener('keydown', key); addEventListener('pointerdown', away);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', away); };
  }, [open]);

  return (
    <header ref={nav} className={`fixed inset-x-0 top-0 z-40 border-b bg-paper transition-colors duration-300 ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href={home ? '#top' : '/'} className="flex min-h-11 items-center font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>{profile.name}</a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {stops.map(([id, name]) => (
              <li key={id}>
                <a href={to(id)} aria-current={active === id ? 'location' : undefined} className="relative flex h-16 items-center px-3 xl:px-4 text-[15px] font-medium text-slate transition-colors hover:text-ink aria-[current]:text-ink">
                  {name}
                  {active === id && <motion.span layoutId="here" className="absolute inset-x-3 -bottom-px xl:inset-x-4 h-0.5 bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="-mr-3 grid size-12 place-items-center lg:hidden">{open ? <X aria-hidden /> : <Menu aria-hidden />}</button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="swap wrap pb-6 lg:hidden">
          <ul>{stops.map(([id, name]) => <li key={id} className="border-t border-line"><a href={to(id)} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} className="flex min-h-14 items-center font-display text-2xl font-medium aria-[current]:text-accent">{name}</a></li>)}</ul>
        </nav>
      )}
    </header>
  );
}
