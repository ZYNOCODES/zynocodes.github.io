import { useRef, useState } from 'react';
import { useOnScreen, useTicker } from '../lib/hooks.js';

const LIFE = 30;
const key = () => Math.random().toString(16).slice(2, 10);
// The first code is fixed, so the built page and the browser draw the same picture.
const code = (first = key()) => ({ key: first, left: LIFE, paid: false, sent: [] });

/** A 13-cell drawing derived from the key. Decorative: the real app issues a scannable QR code. */
function Matrix({ value, left, dead }) {
  const cells = [];
  let seed = parseInt(value, 16) || 1;
  const N = 13;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const corner = (cx, cy) => x >= cx && x < cx + 4 && y >= cy && y < cy + 4;
    if (corner(0, 0) || corner(N - 4, 0) || corner(0, N - 4)) continue;
    if (seed % 100 < 50) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" opacity={(x * 31 + y * 17) % LIFE < left ? 1 : 0.13} />);
  }
  return (
    <svg viewBox="-1 -1 15 15" className={`w-full max-w-[230px] transition-opacity ${dead ? 'opacity-30' : ''}`} aria-hidden>
      {cells}{[[0, 0], [9.5, 0], [0, 9.5]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="3.5" height="3.5" /><rect x={x + 0.6} y={y + 0.6} width="2.3" height="2.3" fill="#fff" /><rect x={x + 1.1} y={y + 1.1} width="1.3" height="1.3" /></g>)}
    </svg>
  );
}

export default function PayOnce() {
  const [ref, on] = useOnScreen();
  const [c, setC] = useState(() => code('683553a9'));
  const [ledger, setLedger] = useState([]);
  const n = useRef(0);
  useTicker(() => setC((v) => ({ ...v, left: v.left - 1 })), 1000, on && !c.paid && c.left > 0);
  const expired = !c.paid && c.left === 0;
  const pay = () => {
    const first = !c.paid && !expired;
    n.current += 1;
    if (first) setLedger((l) => [{ key: c.key, id: n.current }, ...l].slice(0, 3));
    setC({ ...c, paid: c.paid || first, sent: [{ id: n.current, text: expired ? 'Refused, the code expired' : first ? 'Paid, one entry written' : 'Same key, first receipt returned' }, ...c.sent].slice(0, 4) });
  };
  return (
    <div ref={ref} className="@container"><div className="grid gap-6 @md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
      <div>
        <Matrix value={c.key} left={c.left} dead={c.paid || expired} />
        <p className="mt-3 font-semibold tabular-nums">{c.paid ? 'Used once, now closed' : expired ? 'Expired' : `Expires in ${c.left} s`}</p>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn grow" onClick={pay}>Pay 1,250 DZD</button>
          <button type="button" className="btn btn-line grow" onClick={() => setC(code())}>New code</button>
        </div>
        <div>
          <p className="font-semibold">Requests sent</p>
          <ul className="mt-1 h-[8.2rem] overflow-hidden" aria-live="polite">{c.sent.length ? c.sent.map((r) => <li key={r.id} className="py-0.5">{r.text}</li>) : <li>None yet. Press pay several times.</li>}</ul>
        </div>
        <div className="mt-auto border-t border-line pt-3">
          <p className="font-semibold">Ledger</p>
          <ul className="h-[4.6rem] tabular-nums overflow-hidden ">{ledger.length ? ledger.map((l) => <li key={l.id} className="flex justify-between"><span>{l.key}</span><span>1,250.00</span></li>) : <li>Empty</li>}</ul>
        </div>
      </div>
    </div></div>
  );
}
