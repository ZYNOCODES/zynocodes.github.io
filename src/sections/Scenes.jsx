import { Check, Lock, Megaphone, MonitorPlay, Phone, QrCode, ScanLine, UserRound } from 'lucide-react';
import { useId } from 'react';

// One picture per step of the opening story. Each shows only what the linked project's README documents.
const INK = '#101c30', BLUE = '#1f57d6', SKY = '#9dbdff', MIST = '#e3e9f1', LINE = '#c3cedd', SLATE = '#526077';

const Scene = ({ label, children }) => <svg viewBox="0 0 760 700" className="scene size-full" role="img" aria-label={label}>{children}</svg>;
const T = ({ x, y, children, size = 24, weight = 600, fill = INK, anchor = 'start' }) => <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{children}</text>;
const Card = ({ x, y, w, h, fill = '#fff', r = 12, stroke = LINE }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="1.5" className="scene-card" />;
/** A line with something travelling along it. */
function Route({ d, dash = false, dur = 2.6, delay = 0, moving = true, color = SLATE }) {
  return <g><path d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray={dash ? '6 7' : undefined} />{moving && <circle r="6" fill={BLUE} className="scene-run" style={{ offsetPath: `path('${d}')`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />}</g>;
}
const Bars = ({ x, y, h, scale = 3, fill = INK }) => { let at = x; return [2, 1, 1, 2, 3, 1, 1, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2].map((w, i) => { const r = i % 2 === 0 && <rect key={i} x={at} y={y} width={w * scale} height={h} fill={fill} />; at += w * scale; return r; }); };

function Screens() {
  return (
    <Scene label="Three real screens of the MES: a wall display, the web application and a desktop pallet station.">
      <path d="M400 0V44M540 0V44" stroke={SLATE} strokeWidth="8" />
      <rect x="196" y="40" width="548" height="352" rx="12" fill={INK} className="scene-card" />
      <image href="/shots/mes/display-tv-720.webp" x="206" y="50" width="528" height="330" />
      <T x={736} y={428} anchor="end">Wall display</T>

      <g className="scene-card"><rect x="8" y="316" width="420" height="290" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.5" /></g>
      {[28, 46, 64].map((x) => <circle key={x} cx={x} cy="333" r="5" fill={LINE} />)}
      <image href="/shots/mes/product-traceability-720.webp" x="9" y="348" width="418" height="257" preserveAspectRatio="xMidYMin slice" />
      <T x={8} y={644}>Web application</T>

      <path d="M600 630v34M530 668h140" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <rect x="474" y="450" width="256" height="190" rx="14" fill={INK} className="scene-card" />
      <image href="/shots/mes/pallet-manager-station-720.webp" x="486" y="461" width="232" height="168" preserveAspectRatio="xMidYMid slice" />
      <T x={458} y={694} anchor="end">Desktop station</T>
    </Scene>
  );
}

function Calls() {
  const lane = useId();
  const nodes = [0, 1, 2], load = [4, 3, 3];
  return (
    <Scene label="A call campaign: the API accepts the request at once, a queue paces the calls, FreeSWITCH nodes place them and signed callbacks bring the answers back.">
      <Route d="M250 84H450" /><Route d="M450 116H250" dash moving={false} color={BLUE} />
      <Card x={10} y={40} w={240} h={120} /><Megaphone x={32} y={62} width={34} height={34} color={BLUE} /><T x={80} y={88} size={26}>Campaign</T><T x={32} y={134} fill={SLATE} weight={500}>350 contacts</T>
      <T x={350} y={150} anchor="middle" fill={BLUE} size={22}>Accepted</T>
      <Card x={450} y={40} w={240} h={120} fill={INK} stroke={INK} /><T x={570} y={94} anchor="middle" fill="#fff" size={27}>Main API</T><T x={570} y={130} anchor="middle" fill={SKY} weight={500}>NestJS</T>

      <Route d="M570 160V232" dur={1.6} />
      <Card x={10} y={232} w={680} h={112} fill={MIST} stroke={MIST} />
      <T x={32} y={268}>Queue</T><T x={668} y={268} anchor="end" fill={SLATE} weight={500}>Redis and BullMQ</T>
      <clipPath id={lane}><rect x="26" y="284" width="648" height="46" rx="6" /></clipPath>
      <g clipPath={`url(#${lane})`}><g className="scene-lane">{Array.from({ length: 13 }, (_, i) => <g key={i}><rect x={28 + i * 54} y="284" width="44" height="44" rx="8" fill="#fff" stroke={LINE} strokeWidth="1.5" /><Phone x={40 + i * 54} y={296} width={20} height={20} color={INK} /></g>)}</g></g>

      {nodes.map((n) => {
        const x = 10 + n * 236;
        return (
          <g key={n}>
            <Route d={`M${x + 104} 344V408`} dur={1.8} delay={n * 0.5} />
            <Card x={x} y={408} w={208} h={112} /><T x={x + 18} y={444} size={23}>FreeSWITCH</T>
            {[0, 1, 2, 3, 4, 5].map((s) => <rect key={s} x={x + 18 + s * 29} y="466" width="23" height="34" rx="5" fill={s < load[n] ? BLUE : MIST} />)}
            <path d={`M${x + 104} 520v44`} stroke={SLATE} strokeWidth="2" />
            <rect x={x + 32} y="564" width="144" height="96" rx="12" fill={n === 0 ? BLUE : '#fff'} stroke={n === 0 ? BLUE : LINE} strokeWidth="1.5" />
            <Phone x={x + 90} y={580} width={28} height={28} color={n === 0 ? '#fff' : INK} />
            <T x={x + 104} y={642} anchor="middle" size={22} fill={n === 0 ? '#fff' : INK}>{['Confirmed', 'Declined', 'Call back'][n]}</T>
          </g>
        );
      })}
      <Route d="M690 464H734V100H690" dur={3.4} color={BLUE} dash />
      <T x={735} y={694} anchor="end" fill={BLUE} size={22}>Signed callbacks return to the API</T>
    </Scene>
  );
}

function Payment() {
  const phone = useId();
  const Req = ({ y, first }) => (
    <g>
      <Card x={262} y={y} w={210} h={122} fill={first ? '#fff' : '#f5f7fa'} />
      <T x={282} y={y + 38}>{first ? 'Pay' : 'Pay, again'}</T><T x={282} y={y + 70} fill={SLATE} weight={500} size={23}>1,250 DZD</T><T x={282} y={y + 102} fill={BLUE} size={23}>key 683553a9</T>
    </g>
  );
  return (
    <Scene label="A customer sends the same payment twice. Both requests carry one key, so the database writes a single ledger entry and returns the first receipt to the repeat.">
      <rect x="6" y="112" width="222" height="464" rx="30" fill={INK} className="scene-card" />
      <clipPath id={phone}><rect x="17" y="123" width="200" height="442" rx="20" /></clipPath>
      <image href="/shots/qrpay/mobile-customer-home-720.webp" x="17" y="123" width="200" height="442" preserveAspectRatio="xMidYMin slice" clipPath={`url(#${phone})`} />
      <Route d="M228 241H262" moving={false} /><Route d="M228 441H262" moving={false} />
      <Route d="M472 241H516" dur={2} /><Route d="M472 441H516" dur={2} delay={1} dash />
      <Req y={180} first /><Req y={380} />
      <Card x={516} y={112} w={236} h={464} /><path d="M516 170V124a12 12 0 0 1 12-12h212a12 12 0 0 1 12 12v46z" fill={INK} /><T x={634} y={151} anchor="middle" fill="#fff" size={25}>PostgreSQL</T>
      <circle cx="550" cy="241" r="17" fill={BLUE} /><Check x={539} y={230} width={22} height={22} color="#fff" strokeWidth={3} /><T x={578} y={236}>Written</T><T x={578} y={266} fill={SLATE} weight={500} size={22}>+1,250.00</T>
      <path d="M534 312H734M534 372H734" stroke={LINE} strokeWidth="1.5" /><T x={534} y={350} size={22}>One entry</T>
      <circle cx="550" cy="441" r="16" fill="none" stroke={SLATE} strokeWidth="2.500" /><T x={550} y={449} anchor="middle" fill={SLATE}>=</T><T x={578} y={436}>Same key</T><T x={578} y={466} fill={SLATE} weight={500} size={22}>first receipt</T>
      <path d="M534 508H734" stroke={LINE} strokeWidth="1.5" /><T x={534} y={546} fill={BLUE} size={22}>No second debit</T>
    </Scene>
  );
}

function Devices() {
  return (
    <Scene label="A barcode scanner reading a label, a label printer, a Raspberry Pi gateway, and a truck whose GPS tracker reports to a TCP gateway.">
      {/* scanner reading a carton */}
      <path d="M176 110 40 208h196z" fill={SKY} opacity="0.45" className="scene-beam" />
      <g transform="rotate(-14 180 80)"><path d="M120 44h104a24 24 0 0 1 24 24v16a18 18 0 0 1-18 18h-14l16 84a13 13 0 0 1-13 15h-26a14 14 0 0 1-14-11l-17-88h-42a14 14 0 0 1-14-14V58a14 14 0 0 1 14-14z" fill={INK} /><rect x="104" y="54" width="18" height="38" rx="4" fill={BLUE} /><path d="M170 110l10 18h14" fill="none" stroke={SKY} strokeWidth="5" strokeLinecap="round" /></g>
      <rect x="16" y="200" width="150" height="86" rx="6" fill="#fff" stroke={LINE} strokeWidth="2" className="scene-card" /><Bars x={36} y={216} h={54} scale={3.3} />
      <T x={16} y={324}>Barcode scanner</T>
      {/* printer */}
      <g className="scene-card"><rect x="500" y="66" width="230" height="134" rx="16" fill={INK} /></g><rect x="522" y="84" width="118" height="30" rx="6" fill="#1a2a44" /><circle cx="700" cy="99" r="8" fill={SKY} /><rect x="530" y="156" width="170" height="12" rx="4" fill="#000" />
      <g className="scene-label"><rect x="548" y="162" width="134" height="112" rx="4" fill="#fff" stroke={LINE} strokeWidth="2" /><Bars x={565} y={182} h={48} scale={2.9} /><rect x="565" y="242" width="76" height="8" rx="4" fill={LINE} /></g>
      <T x={732} y={324} anchor="end">Label printer</T>
      {/* raspberry pi */}
      <Route d="M250 200C300 200 300 176 326 176" dur={1.8} moving={false} />
      <g className="scene-card"><rect x="326" y="100" width="136" height="166" rx="12" fill="#1a2a44" /></g>
      {Array.from({ length: 11 }, (_, i) => <g key={i} fill={SKY}><rect x="336" y={116 + i * 12} width="6" height="6" /><rect x="346" y={116 + i * 12} width="6" height="6" /></g>)}
      <rect x="374" y="140" width="46" height="46" rx="4" fill={INK} stroke={SKY} strokeWidth="1.5" /><rect x="374" y="204" width="34" height="24" rx="3" fill={SLATE} />
      {[116, 160, 210].map((y) => <rect key={y} x="436" y={y} width="34" height="32" rx="3" fill="#d3dbe6" />)}
      <T x={394} y={56} anchor="middle">Raspberry Pi</T><T x={394} y={84} anchor="middle" size={22} fill={SLATE} weight={500}>gateway</T>
      <path d="M16 366H744" stroke={LINE} strokeWidth="1.5" />
      {/* truck and its tracker */}
      <path d="M0 640H760" stroke={SLATE} strokeWidth="3" /><path d="M20 660H740" stroke={LINE} strokeWidth="3" strokeDasharray="34 26" className="scene-road" />
      <g className="scene-card"><rect x="26" y="456" width="272" height="150" rx="8" fill="#fff" stroke={LINE} strokeWidth="2" /></g><path d="M80 456v150M134 456v150M188 456v150M242 456v150" stroke={MIST} strokeWidth="3" />
      <path d="M306 492h62a16 16 0 0 1 14 8l30 50v56H306z" fill={BLUE} /><path d="M326 508h38a8 8 0 0 1 7 4l20 36h-65z" fill="#fff" /><rect x="26" y="598" width="386" height="14" rx="4" fill={INK} />
      {[88, 152, 356].map((x) => <g key={x}><circle cx={x} cy="614" r="26" fill={INK} /><circle cx={x} cy="614" r="10" fill={LINE} /></g>)}
      <rect x="228" y="434" width="52" height="24" rx="5" fill={INK} /><circle cx="254" cy="446" r="5" fill={SKY} />
      {[18, 31, 44].map((r) => <path key={r} d={`M${254 - r * 0.7} ${430 - r * 0.7}A${r} ${r} 0 0 1 ${254 + r * 0.7} ${430 - r * 0.7}`} fill="none" stroke={BLUE} strokeWidth="3.500" strokeLinecap="round" className="scene-wave" style={{ animationDelay: `${r * 8}ms` }} />)}
      <T x={26} y={420}>GPS tracker</T>
      {/* packets */}
      <Route d="M304 420H560" dur={2.2} /><Route d="M304 420H560" dur={2.2} delay={1.1} />
      <rect x="326" y="446" width="24" height="24" rx="5" fill="none" stroke={SLATE} strokeWidth="2.500" strokeDasharray="5 4" /><path d="M332 452l12 12M344 452l-12 12" stroke={SLATE} strokeWidth="2.500" /><T x={360} y={466} size={22} fill={SLATE} weight={500}>broken: rejected</T>
      <Card x={560} y={384} w={184} h={72} fill={INK} stroke={INK} /><T x={652} y={428} anchor="middle" fill="#fff" size={25}>TCP gateway</T>
      <T x={652} y={520} anchor="middle" fill={SLATE} weight={500}>Live position</T><T x={652} y={554} anchor="middle" size={26}>51 km/h</T><path d="M652 456v36" stroke={SLATE} strokeWidth="2" />
    </Scene>
  );
}

function Access() {
  const cols = ['Create units', 'Record quality', 'Read dashboards'];
  const who = [[QrCode, 'Start station', 'Station', [1, 0, 0]], [ScanLine, 'End station', 'Station', [0, 1, 0]], [MonitorPlay, 'Wall display', 'Display', [0, 0, 1]], [UserRound, 'Manager', 'Person', [0, 0, 1]]];
  return (
    <Scene label="Four identities and their limits: the start station can only create units, the end station can only record quality, the wall display and the manager can only read dashboards here.">
      <rect x="292" y="20" width="456" height="664" rx="20" fill="none" stroke={BLUE} strokeWidth="2.500" strokeDasharray="9 9" />
      {cols.map((c, i) => c.split(' ').map((w, l) => <T key={w} x={374 + i * 146} y={62 + l * 28} anchor="middle" size={23}>{w}</T>))}
      {who.map(([Icon, name, kind, can], r) => {
        const y = 116 + r * 142;
        return (
          <g key={name}>
            <path d={`M250 ${y + 58}H${334 + can.indexOf(1) * 146}`} stroke={BLUE} strokeWidth="3" />
            <Card x={10} y={y} w={240} h={116} /><rect x="104" y={y + 10} width="52" height="9" rx="4.500" fill={MIST} />
            <rect x="26" y={y + 34} width="58" height="58" rx="12" fill={kind === 'Person' ? BLUE : INK} /><Icon x={40} y={y + 48} width={30} height={30} color="#fff" />
            <T x={98} y={y + 60} size={23}>{name}</T><T x={98} y={y + 88} size={21} fill={SLATE} weight={500}>{kind}</T>
            {can.map((ok, i) => {
              const x = 374 + i * 146;
              return <g key={i}><rect x={x - 40} y={y + 18} width="80" height="80" rx="14" fill={ok ? BLUE : '#edf1f6'} />{ok ? <Check x={x - 20} y={y + 38} width={40} height={40} color="#fff" strokeWidth={2.75} /> : <Lock x={x - 14} y={y + 44} width={28} height={28} color={SLATE} />}</g>;
            })}
          </g>
        );
      })}
    </Scene>
  );
}

export const scenes = { interface: Screens, services: Calls, data: Payment, machines: Devices, security: Access };
