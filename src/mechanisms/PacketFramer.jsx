import { useState } from 'react';
import { useOnScreen, useTicker } from '../lib/hooks.js';

// Same rule as the gateway: sum every byte before the checksum, keep the lowest one.
const checksum = (text) => ([...text].reduce((a, c) => a + c.charCodeAt(0), 0) & 255).toString(16).toUpperCase().padStart(2, '0');
const route = [[36.7538, 3.0588, 42], [36.7561, 3.0621, 51], [36.7590, 3.0667, 58], [36.7622, 3.0702, 47], [36.7649, 3.0741, 39]];
const build = (i) => {
  const [lat, lon, speed] = route[i % route.length];
  const content = `000000000000001,000,0,,261230101${String(500 + i % 10).slice(1)}5,A,${lat.toFixed(6)},${lon.toFixed(6)},9,0.8,${speed},86,24`;
  const body = `&&A${content.length},${content}`;
  return `${body}${checksum(body)}\r\n`;
};
const cut = (text, i) => {
  const a = 17 + ((i * 7) % 11), b = a + 19 + ((i * 5) % 9);
  return [text.slice(0, a), text.slice(a, b), text.slice(b)];
};
const empty = { n: 0, chunks: cut(build(0), 0), buffer: '', last: null, ok: 0, bad: 0 };

function receive(s, corrupt) {
  let { n, chunks, buffer, last, ok, bad } = s;
  if (buffer.endsWith('\r\n')) buffer = '';
  buffer += chunks[0];
  chunks = chunks.slice(1);
  if (buffer.endsWith('\r\n')) {
    const packet = buffer.slice(0, -2);
    const body = packet.slice(0, -2);
    const valid = checksum(body) === packet.slice(-2);
    const f = body.split(',');
    if (valid) { ok += 1; last = { valid, lat: f[7], lon: f[8], speed: f[11] }; } else { bad += 1; last = { valid }; }
  }
  if (!chunks.length) {
    n += 1;
    let text = build(n);
    if (corrupt) text = text.replace('A,36', 'A,86');
    chunks = cut(text, n);
  }
  return { n, chunks, buffer, last, ok, bad };
}

// Open mid-stream: one position already accepted, the next packet partly received.
const fresh = () => { let s = empty; for (let i = 0; i < 5; i++) s = receive(s, false); return s; };

export default function PacketFramer() {
  const [ref, on] = useOnScreen();
  const [corrupt, setCorrupt] = useState(false);
  const [s, setS] = useState(fresh);
  useTicker(() => setS((v) => receive(v, corrupt)), 850, on);
  const p = s.last;
  return (
    <div ref={ref}>
      <p className="font-semibold">Receive buffer</p>
      <p className="mt-2 h-[5.4em] overflow-hidden text-[clamp(1.05rem,1.9vw,1.7rem)] leading-[1.35] break-all text-sky tabular-nums sm:h-[2.8em]" aria-hidden>{s.buffer.replace('\r\n', ' ↵')}<i className="caret" /></p>
      <dl className="mt-6 grid grid-cols-3 border-y border-white/20">
        {[['Latitude', p?.lat], ['Longitude', p?.lon], ['Speed', p?.speed && `${p.speed} km/h`]].map(([k, v]) => (
          <div key={k} className="border-l border-white/20 px-3 py-4 first:border-0 first:pl-0"><dt className="text-[15px] text-white/70">{k}</dt><dd className="font-display text-[clamp(1.1rem,2vw,1.9rem)] font-medium leading-snug tabular-nums">{v ?? (p ? 'Rejected' : 'Waiting')}</dd></div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-semibold tabular-nums">{s.ok} accepted, {s.bad} rejected</p>
        <button type="button" aria-pressed={corrupt} onClick={() => setCorrupt(!corrupt)} className={`btn ${corrupt ? 'bg-danger text-white hover:bg-danger' : 'btn-line'}`}>{corrupt ? 'Stop damaging packets' : 'Damage the packets'}</button>
      </div>
    </div>
  );
}
