import { ScanLine } from 'lucide-react';
import { useState } from 'react';
import Flow from '../components/Flow.jsx';
import { byId } from '../data/projects.js';
import { useTicker } from '../lib/hooks.js';

const said = ['Barcode read at the station', 'Daemon checks the station and the unit', 'Row locked, unit and counters updated together', 'Signed notification reaches the main API', 'Displays refresh for everyone'];

/** Follow one scan through the documented architecture of the MES. */
export default function ScanTrace() {
  const [at, setAt] = useState(-1);
  const running = at >= 0 && at < said.length;
  useTicker(() => setAt((v) => v + 1), 950, running);
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-semibold" aria-live="polite">{at < 0 ? 'Where does one scan go?' : said[Math.min(at, said.length - 1)]}</p>
        <button type="button" onClick={() => setAt(0)} disabled={running} className="btn disabled:opacity-60"><ScanLine size={18} aria-hidden />Scan a unit</button>
      </div>
      <Flow columns={byId.mes.flow} at={at} />
    </div>
  );
}
