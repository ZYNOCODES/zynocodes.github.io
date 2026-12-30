import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import ProjectButton from '../components/ProjectButton.jsx';
import { Heading, Shutter } from '../components/Reveal.jsx';
import Shot from '../components/Shot.jsx';
import { byId } from '../data/projects.js';
import CallQueue from '../mechanisms/CallQueue.jsx';
import FirstExpired from '../mechanisms/FirstExpired.jsx';
import PacketFramer from '../mechanisms/PacketFramer.jsx';
import PayOnce from '../mechanisms/PayOnce.jsx';
import ScanTrace from '../mechanisms/ScanTrace.jsx';

function Facts({ p, dark = false, children }) {
  return (
    <div>
      <h3 className="h-item">{p.name}</h3>
      <p className="mt-4 max-w-[44ch] text-lg leading-normal">{p.line}</p>
      <ul className={`mt-6 border-t ${dark ? 'border-white/20' : 'border-ink/15'}`}>{p.points.slice(0, 2).map((t) => <li key={t} className={`border-b py-2.5 ${dark ? 'border-white/20 text-white/80' : 'border-ink/15'}`}>{t}</li>)}</ul>
      <p className={`mt-4 text-[15px] ${dark ? 'text-white/70' : 'text-slate'}`}>{p.stack.join(', ')}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ProjectButton project={p} className={dark ? 'btn bg-white text-ink hover:bg-sky' : 'btn'} />
        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-line">Documentation</a>}
      </div>
      {children}
    </div>
  );
}
const Shotframe = ({ p, n = 0, className = '', delay }) => <Shutter className={className} delay={delay}><div className="shot-frame"><Shot project={p} shot={p.shots[n]} className="w-full" /></div></Shutter>;

/** The working part of a project slides over its screenshot a little faster than the page. */
function Under({ title, dark = false, className = '', children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [36, -36]);
  return (
    <motion.div ref={ref} style={{ y }} className={`relative p-5 sm:p-7 ${dark ? 'on-dark rounded-xl bg-ink text-white' : 'panel'} ${className}`}>
      <h4 className={`mb-5 font-display text-xl font-semibold tracking-tight ${dark ? 'text-sky' : 'text-accent'}`}>{title}</h4>
      {children}
    </motion.div>
  );
}

export default function Work() {
  const { mes, ivr, gps, qrpay, perimo, maqam, vellmare } = byId;
  return (
    <section id="work">
      <div className="wrap band pb-[clamp(48px,6vw,88px)]">
        <Heading>Selected work, with the working parts showing.</Heading>
        <p className="mt-6 max-w-[56ch] text-lg text-slate">Each screenshot comes with a small model of the logic behind it. Try them: the data is invented, the rules are the ones in the project.</p>
      </div>

      {/* Industrial: the whole width, because it is the largest system here. */}
      <article className="bg-[#dfe7f3]">
        <div className="wrap py-[clamp(48px,7vw,112px)]">
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:self-center"><Facts p={mes} /></div>
            <Shotframe p={mes} className="lg:col-span-8 lg:-mr-[clamp(20px,4.4vw,64px)]" />
          </div>
          <Under title="Beneath the display" className="mt-10 lg:mr-[6%] lg:-mt-10 lg:ml-[20%]"><ScanTrace /></Under>
        </div>
      </article>

      {/* Telephony: dark, like its console. */}
      <article className="on-dark bg-ink text-white">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-[clamp(48px,7vw,112px)] lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:order-2 lg:col-span-5"><Facts p={ivr} dark /></div>
          <div className="lg:col-span-7">
            <Shotframe p={ivr} n={1} />
            <Under title="Beneath the campaign" className="mt-8 text-ink lg:-mt-20 lg:-ml-[4%] lg:mr-[14%]"><CallQueue /></Under>
          </div>
        </div>
      </article>

      {/* Telematics: the map runs edge to edge. */}
      <article className="bg-[#dfe9ef]">
        <div className="wrap pt-12 pb-10 lg:hidden"><Facts p={gps} /></div>
        <div>
          <Shutter><Shot project={gps} shot={gps.shots[0]} sizes="100vw" className="h-[clamp(240px,48vw,900px)] w-full object-cover object-top" /></Shutter>
          <div className="wrap grid gap-x-14 pb-[clamp(48px,7vw,112px)] lg:grid-cols-12">
            <div className="lg:col-span-7"><Under dark title="Beneath the map" className="-mt-16 lg:-mt-36"><PacketFramer /></Under></div>
            <div className="hidden pt-14 lg:col-span-5 lg:block"><Facts p={gps} /></div>
          </div>
        </div>
      </article>

      {/* Payments: two phones and the operations desk behind them. */}
      <article className="bg-paper">
        <div className="wrap grid items-center gap-x-12 gap-y-12 py-[clamp(56px,8vw,128px)] lg:grid-cols-12">
          <div className="lg:col-span-6"><Facts p={qrpay} /></div>
          <div className="relative pb-[8%] lg:col-span-6">
            <Shotframe p={qrpay} className="ml-[16%]" />
            <Shotframe p={qrpay} n={3} delay={0.15} className="absolute bottom-0 left-0 w-[27%]" />
          </div>
          <Under title="Beneath the payment" className="lg:col-span-8 lg:col-start-5 lg:-mt-6"><PayOnce /></Under>
        </div>
      </article>

      {/* Desktop software: a tall column of screens beside the model. */}
      <article className="bg-mist">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-[clamp(48px,7vw,112px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Facts p={perimo} />
            <Under title="Beneath the delivery" className="mt-10 lg:mt-14 lg:-mr-[22%] lg:z-10"><FirstExpired /></Under>
          </div>
          <div className="grid gap-6 lg:col-span-7"><Shotframe p={perimo} n={2} /><Shotframe p={perimo} n={1} className="lg:ml-[14%]" /></div>
        </div>
      </article>

      <div className="grid lg:grid-cols-[1.55fr_1fr]"><World p={vellmare} crop="object-top" alt="3D hotel tower on a cliff, seen from the sea" /><World p={maqam} alt="3D view of the Maqam Echahid memorial with the city and bay of Algiers behind it" /></div>
    </section>
  );
}

function World({ p, alt, crop = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <article ref={ref} className="on-dark flex flex-col bg-ink text-white">
      <div className="h-[clamp(260px,44vw,620px)] overflow-clip"><motion.img style={{ y }} src={`/views/${p.id}.webp`} alt={alt} loading="lazy" decoding="async" className={`-mt-[6%] h-[114%] w-full max-w-none object-cover ${crop}`} /></div>
      <div className="flex flex-1 flex-col items-start gap-4 px-[clamp(20px,4.4vw,64px)] py-10">
        <h3 className="h-item">{p.name}</h3><p className="max-w-[44ch] flex-1 text-white/80">{p.line}</p><ProjectButton project={p} className="btn bg-white text-ink hover:bg-sky" />
      </div>
    </article>
  );
}
