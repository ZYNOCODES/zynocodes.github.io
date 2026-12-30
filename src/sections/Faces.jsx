import { Check, Cpu, Phone, Printer, ScanBarcode, Truck } from 'lucide-react';

// Images on the layers of the opening stack, 520 by 340.
// Only the left and the bottom edge of the lower layers can be seen, so their subject sits there.
const INK = '#101c30', BLUE = '#1f57d6', SKY = '#9dbdff', MIST = '#e3e9f1', LINE = '#c3cedd', SLATE = '#526077';
const Face = ({ bg = '#fff', children }) => <svg viewBox="0 0 520 340" className="size-full"><rect width="520" height="340" fill={bg} />{children}</svg>;
const T = ({ x, y, size = 22, fill = INK, anchor = 'start', children }) => <text x={x} y={y} fontSize={size} fontWeight="600" fill={fill} textAnchor={anchor}>{children}</text>;

const Interface = () => (
  <Face bg="#dbe4f0">
    <rect x="186" y="12" width="322" height="204" rx="9" fill={INK} /><image href="/shots/mes/display-tv-720.webp" x="192" y="18" width="310" height="192" preserveAspectRatio="xMidYMid slice" />
    <rect x="12" y="104" width="296" height="206" rx="9" fill="#fff" stroke={LINE} strokeWidth="1.5" />{[26, 38, 50].map((x) => <circle key={x} cx={x} cy="115" r="3.500" fill={LINE} />)}
    <image href="/shots/mes/product-traceability-720.webp" x="13" y="126" width="294" height="183" preserveAspectRatio="xMidYMin slice" />
    <rect x="326" y="190" width="182" height="138" rx="9" fill={INK} stroke="#dbe4f0" strokeWidth="4" /><image href="/shots/mes/pallet-manager-station-720.webp" x="334" y="198" width="166" height="122" preserveAspectRatio="xMidYMid slice" />
  </Face>
);

/** A queue of calls that runs down the left edge and along the front. */
const calls = [[10, 14], [10, 78], [10, 142], [10, 206], [10, 276], [82, 276], [154, 276], [226, 276], [298, 276], [370, 276], [442, 276]];
const Services = () => (
  <Face bg={MIST}>
    <rect x="96" y="20" width="190" height="104" rx="12" fill={INK} /><T x={191} y={80} fill="#fff" anchor="middle">Main API</T><rect x="306" y="20" width="194" height="104" rx="12" fill="#fff" /><T x={403} y={80} anchor="middle">FreeSWITCH</T>
    <rect x="96" y="142" width="404" height="104" rx="12" fill="#fff" /><T x={298} y={202} anchor="middle">Call queue</T>
    {calls.map(([x, y], i) => { const on = i % 4 === 1; return <g key={i}><rect x={x} y={y} width={i > 3 ? 64 : 50} height="52" rx="10" fill={on ? BLUE : '#fff'} /><Phone x={x + (i > 3 ? 19 : 12)} y={y + 13} width={26} height={26} color={on ? '#fff' : INK} /></g>; })}
  </Face>
);

const rows = [['b71c02e4', '2,400'], ['0f9d61aa', '800'], ['c45e7710', '3,150'], ['683553a9', '1,250']];
const Data = () => (
  <Face>
    <rect width="520" height="60" fill={INK} /><T x={70} y={38} fill="#fff">Payment key</T><T x={496} y={38} fill="#fff" anchor="end">Ledger</T>
    {rows.map(([k, v], i) => {
      const y = 60 + i * 70, on = i === 3;
      return <g key={k}><rect y={y} width="520" height="70" fill={on ? BLUE : '#fff'} stroke={LINE} /><circle cx="34" cy={y + 35} r="17" fill={on ? '#fff' : MIST} /><Check x={22} y={y + 23} width={24} height={24} color={BLUE} strokeWidth={3} /><T x={70} y={y + 43} size={24} fill={on ? '#fff' : INK}>{k}</T><T x={496} y={y + 43} size={24} anchor="end" fill={on ? '#fff' : INK}>+{v} DZD</T></g>;
    })}
  </Face>
);

const devices = [[ScanBarcode, 12, 1], [Cpu, 138, 0], [Printer, 264, 1], [Truck, 390, 2]];
const Machines = () => (
  <Face>
    <rect x="12" y="14" width="50" height="238" rx="8" fill="#1a2a44" />{Array.from({ length: 13 }, (_, i) => <g key={i} fill={SKY}><rect x="22" y={26 + i * 17} width="9" height="9" /><rect x="41" y={26 + i * 17} width="9" height="9" /></g>)}
    <rect x="78" y="14" width="430" height="238" rx="12" fill={MIST} /><T x={293} y={140} anchor="middle" fill={SLATE}>Devices and vehicles</T>
    {devices.map(([Icon, x, tone]) => <g key={x}><rect x={x} y="264" width="118" height="66" rx="10" fill={[INK, MIST, BLUE][tone]} /><Icon x={x + 36} y={274} width={46} height={46} strokeWidth={1.75} color={tone === 1 ? INK : '#fff'} /></g>)}
  </Face>
);

export const faces = { interface: <Interface />, services: <Services />, data: <Data />, machines: <Machines /> };
