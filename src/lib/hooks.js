import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { byId } from '../data/projects.js';
import { match } from './routes.js';

export function useMedia(query) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); },
    () => matchMedia(query).matches,
    () => false,
  );
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** True while the element is on screen; mechanisms only run when someone can see them. */
export function useOnScreen(margin = '0px') {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [margin]);
  return [ref, on];
}

export function useTicker(fn, ms, active) {
  const saved = useRef(fn);
  useEffect(() => { saved.current = fn; });
  useEffect(() => {
    if (!active) return undefined;
    const t = setInterval(() => saved.current(), ms);
    return () => clearInterval(t);
  }, [ms, active]);
}

const overlay = { on: false };
/** On the home page a project opens above the page. Everywhere else its link is an ordinary link. */
export const enableOverlay = () => { overlay.on = true; };
const readPath = () => { const r = match(location.pathname); return r.type === 'project' ? r.id : null; };
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

/** The open project is a real address, so it can be linked, reloaded and closed with Back. */
export function useOpenProject() {
  return useSyncExternalStore((cb) => {
    listeners.add(cb); addEventListener('popstate', cb);
    return () => { listeners.delete(cb); removeEventListener('popstate', cb); };
  }, readPath, () => null);
}
let opener = null;
/** Give the keyboard back to whatever opened the sheet. */
export const returnFocus = () => { opener?.focus?.({ preventScroll: true }); opener = null; };
export function openProject(id) {
  const replace = readPath() !== null;
  if (!replace) opener = document.activeElement;
  history[replace ? 'replaceState' : 'pushState']({ sheet: true }, '', byId[id].path);
  emit();
}
export function closeProject() {
  if (history.state?.sheet) history.back();
  else { history.replaceState(null, '', '/'); emit(); }
}
/** Props for a link to a project. A new tab, a crawler or a page without JavaScript follows the address. */
export const projectLink = (id) => ({
  href: byId[id].path,
  onClick: (e) => {
    if (!overlay.on || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault(); e.currentTarget.focus({ preventScroll: true }); openProject(id);
  },
});
