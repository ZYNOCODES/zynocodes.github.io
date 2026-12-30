import { useState } from 'react';

const lots = [['13 Jan 2027', 3], ['19 Mar 2027', 35], ['10 Apr 2027', 65], ['16 Nov 2027', 30], ['3 Jan 2028', 75], ['18 Feb 2028', 35]];
const total = lots.reduce((a, l) => a + l[1], 0);

export default function FirstExpired() {
  const [want, setWant] = useState(70);
  let rest = want;
  return (
    <div>
      <label htmlFor="fefo" className="block font-semibold">Deliver <span className="font-display mx-1 inline-block min-w-[2.1em] text-center text-5xl font-semibold tabular-nums">{want}</span> of {total} boxes</label>
      <input id="fefo" type="range" min="1" max={total} value={want} onChange={(e) => setWant(+e.target.value)} />
      <ul className="mt-3 grid gap-2">
        {lots.map(([date, qty]) => {
          const take = Math.min(rest, qty);
          rest -= take;
          return (
            <li key={date} className="grid grid-cols-[6.4rem_minmax(0,1fr)_4.4rem] items-center gap-3">
              <span className="tabular-nums text-slate">{date}</span>
              <span className="block h-8" style={{ width: `${Math.max(5, (qty / 75) * 100)}%` }}>
                <span className="relative block h-full overflow-hidden rounded-md bg-mist"><span className="absolute inset-0 origin-left bg-accent transition-transform duration-300" style={{ transform: `scaleX(${take / qty})` }} /></span>
              </span>
              <span className="text-right font-semibold tabular-nums">{take} / {qty}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
