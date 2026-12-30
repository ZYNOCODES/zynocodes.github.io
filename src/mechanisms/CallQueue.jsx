import { useState } from 'react';
import { useOnScreen, useTicker } from '../lib/hooks.js';

const NODES = ['Node A', 'Node B', 'Node C'];
const SLOTS = 6;
const RATE = 2; // calls started per tick
let ids = 0;
const make = (n) => Array.from({ length: n }, () => ({ id: ids++, node: null, left: 0 }));
const start = () => ({ queue: make(26), active: [], done: 0 });

function advance(s, limit) {
  const active = s.active.map((c) => ({ ...c, left: c.left - 1 })).filter((c) => c.left > 0);
  const done = s.done + s.active.length - active.length;
  const queue = [...s.queue];
  for (let i = 0; i < RATE && active.length < limit && queue.length; i++) {
    const load = NODES.map((_, n) => active.filter((c) => c.node === n).length);
    const node = load.indexOf(Math.min(...load)); // least-loaded node first
    active.push({ ...queue.shift(), node, left: 5 + Math.floor(Math.random() * 9) });
  }
  return { queue, active, done };
}

export default function CallQueue() {
  const [ref, on] = useOnScreen();
  const [limit, setLimit] = useState(9);
  const [s, setS] = useState(start);
  useTicker(() => setS((v) => (v.queue.length || v.active.length ? advance(v, limit) : v)), 520, on);
  return (
    <div ref={ref} className="@container">
      <div className="grid gap-6 @md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <p className="font-semibold">{s.queue.length} calls waiting</p>
          <div className="mt-3 flex min-h-[66px] flex-wrap content-start gap-1.5" aria-hidden>{s.queue.slice(0, 60).map((c) => <i key={c.id} className="size-3 rounded-[2px] bg-ink" />)}</div>
          <button type="button" className="btn btn-line mt-3" onClick={() => setS((v) => ({ ...v, queue: [...v.queue, ...make(10)] }))}>Add 10 contacts</button>
        </div>
        <div className="grid gap-2.5">
          {NODES.map((n, i) => {
            const calls = s.active.filter((c) => c.node === i);
            return (
              <div key={n} className="grid grid-cols-[4.2rem_minmax(0,1fr)] items-center gap-3">
                <span className="font-semibold">{n}</span>
                <span className="grid h-11 grid-cols-6 gap-1 rounded-lg bg-ink p-1" role="img" aria-label={`${n}: ${calls.length} active calls`}>
                  {Array.from({ length: SLOTS }, (_, k) => <i key={k} className={`rounded-[5px] transition-colors duration-300 ${calls[k] ? 'bg-sky' : 'bg-white/10'}`} />)}
                </span>
              </div>
            );
          })}
          <p className="font-semibold tabular-nums">{s.active.length} in progress, {s.done} finished</p>
        </div>
      </div>
      <label className="mt-6 block font-semibold" htmlFor="call-limit">Worker concurrency: {limit}</label>
      <input id="call-limit" type="range" min="1" max={NODES.length * SLOTS} value={limit} onChange={(e) => setLimit(+e.target.value)} />
    </div>
  );
}
