import { motion } from 'motion/react';
import { Heading } from '../components/Reveal.jsx';
import { useOnScreen } from '../lib/hooks.js';

const R = 215, C = 300;
const clients = Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * Math.PI * 2; return [C + R * Math.cos(a), C + R * Math.sin(a)]; });
const measures = [{ name: 'Accuracy', central: 90, federated: 88.56, gap: '1.44' }, { name: 'Macro F1', central: 91, federated: 89.33, gap: '1.67' }];
const LOW = 84, HIGH = 94;
const x = (v) => `${((v - LOW) / (HIGH - LOW)) * 100}%`;

function Network() {
  const [ref, on] = useOnScreen();
  return (
    <svg ref={ref} data-run={on} viewBox="30 30 540 540" className="network w-full max-w-[560px] justify-self-center" role="img" aria-label="Eight clients keep their code. Only model updates travel to and from the shared model in the centre.">
      {clients.map(([cx, cy], i) => <line key={i} x1={C} y1={C} x2={cx} y2={cy} stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />)}
      {clients.map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <rect x="-44" y="-33" width="88" height="66" rx="8" fill="#1a2a44" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((l) => <rect key={l} x={-30 + (l % 2) * 9} y={-19 + l * 11} width={30 + ((i * 13 + l * 17) % 24)} height="4" rx="2" fill={l === 2 && i % 3 === 0 ? '#9dbdff' : '#fff'} fillOpacity={l === 2 && i % 3 === 0 ? 1 : 0.45} />)}
        </g>
      ))}
      {clients.map(([cx, cy], i) => <circle key={i} className="update" r="7" fill="#9dbdff" style={{ '--x': `${cx}px`, '--y': `${cy}px`, '--cx': `${C}px`, '--cy': `${C}px`, animationDelay: `${(i % 4) * 0.12}s` }} />)}
      <circle cx={C} cy={C} r="68" fill="#fff" />
      <text x={C} y={C - 3} textAnchor="middle" fontSize="23" fontWeight="600" fill="#101c30">Shared</text><text x={C} y={C + 24} textAnchor="middle" fontSize="23" fontWeight="600" fill="#101c30">model</text>
    </svg>
  );
}

export default function Research() {
  return (
    <section id="research" className="on-dark bg-ink text-white">
      <div className="wrap band">
        <Heading className="h-title max-w-[26ch]">Finding vulnerabilities without sharing the code.</Heading>
        <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-x-20 gap-y-14 lg:grid-cols-2">
          <Network />
          <div>
            <p className="max-w-[52ch] text-lg text-white/85">My graduation research detects vulnerabilities in smart contracts. Companies won’t share that code, so each client trains on its own and sends only model updates. I compared classical models, CNN, LSTM and Transformers centrally, then FedAvg, FedProx and FedDyn across eight simulated clients.</p>
            <div className="mt-10 grid gap-12">
              {measures.map((m) => (
                <div key={m.name}>
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="font-display text-xl font-semibold">{m.name}</span><span className="text-white/75">{m.gap} points apart</span></p>
                  <div className="relative mt-11 h-px bg-white/35">
                    <motion.span className="absolute -top-[3px] h-[7px] origin-left rounded-full bg-sky" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} style={{ left: x(m.federated), width: `calc(${x(m.central)} - ${x(m.federated)})` }} />
                    {[[m.federated, 'Federated', '-translate-x-full pr-3'], [m.central, 'Centralized', 'pl-3']].map(([v, n, side]) => (
                      <span key={n}><span className={`absolute -top-10 font-display text-2xl font-semibold tabular-nums ${side}`} style={{ left: x(v) }}>{v.toFixed(2)}</span><span className={`absolute top-2.5 text-[15px] text-white/75 ${side}`} style={{ left: x(v) }}>{n}</span></span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-16 max-w-[56ch] text-[15px] text-white/70">Percent, drawn on a scale from {LOW} to {HIGH}. Best federated setup: FedDyn with performance-based client selection. Best centralized model: CodeBERTa.</p>
            <a href="/research/" className="link mt-6 inline-block py-2.5">Read how the research was done</a>
          </div>
        </div>
      </div>
    </section>
  );
}
