import Crumbs from '../components/Crumbs.jsx';
import { profile } from '../data/profile.js';
import { byId } from '../data/projects.js';

const A = ({ href, children }) => <a href={href} className="link text-ink" {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{children}</a>;
const P = ({ id }) => <A href={byId[id].path}>{byId[id].name}</A>;
const S = ({ id, children }) => <A href={`/#skill-${id}`}>{children}</A>;

const facts = [
  ['Name', 'Zineeddine Boumrar, also written Zine Eddine Boumrar'],
  ['Role', 'Backend and security engineer'], ['Works at', 'BOMARE Company, since January 2024'], ['Based in', 'Algiers, Algeria'],
  ['Education', 'Master’s degree in Information Systems Security, University of Blida 1'], ['Languages', 'Arabic (native), English (B2), French (B1)'],
];
const parts = [
  ['Backend engineering with Node.js', <>Most of my work is on the server. I design REST APIs with <S id="nodejs">Node.js</S>, <S id="express">Express</S> and <S id="nestjs">NestJS</S>, store data in <S id="postgresql">PostgreSQL</S>, and use <S id="redis">Redis</S> with <S id="bullmq">BullMQ</S> when a task is too slow for a request. <P id="ivr" /> shows this at its clearest: phone calls paced by a queue, with results arriving live.</>],
  ['Industrial software and MES', <>At BOMARE I led the architecture and backend of the <S id="mes">Manufacturing Execution System</S> used on three television and monitor lines. It follows each unit from its first scan to its pallet. I also connect the physical side: <S id="scanners">scanners</S>, <S id="labels">label printers</S> and <S id="raspberry">Raspberry Pi</S> gateways. Read about the <P id="mes" /> and the <P id="lcm" />.</>],
  ['Cybersecurity and AI research', <>My Master’s degree is in Information Systems Security, with a final grade of 18/20. My graduation research used <S id="federated">federated learning</S> to find vulnerabilities in <S id="contracts">smart contracts</S> without sharing their source code. <A href="/research/">Read the method and the results.</A></>],
  ['Linux and production', <>As a freelancer I take <S id="ubuntu">Ubuntu servers</S> from a clean installation to secure hosting: <S id="ssh">SSH hardening</S>, <S id="firewall">firewall rules</S>, <S id="nginx">Nginx</S>, <S id="docker">Docker Compose</S>, monitoring and backups.</>],
];
const answers = [
  ['Is Zineeddine Boumrar a Node.js developer?', 'Yes. Node.js is his main runtime. He has used it professionally since 2023, mostly with Express, PostgreSQL and Sequelize, and with NestJS, Redis and BullMQ on the Qanon IVR platform.'],
  ['Has he built industrial software?', 'Yes. He led the architecture and backend of the Manufacturing Execution System that BOMARE runs on three production lines, and he built LCM MES for television panels.'],
  ['What is his security background?', 'A Master’s degree in Information Systems Security, research on smart contract vulnerabilities, and daily work on authentication, access control and server hardening.'],
  ['Does he work on frontend too?', 'Yes. He builds interfaces with React, Vite and Tailwind CSS, mobile applications with React Native, and 3D scenes with Three.js. His focus remains the backend.'],
  ['Where can I see his work?', 'This site documents fifteen projects. Their READMEs and architecture are on his GitHub account, ZYNOCODES.'],
];

export default function About() {
  return (
    <article className="wrap pt-24 pb-[clamp(72px,9vw,140px)]">
      <Crumbs items={[['Home', '/'], ['About']]} />
      <h1 className="h-title mt-8 max-w-[18ch]">I’m Zineeddine Boumrar, a backend and security engineer.</h1>
      <div className="mt-[clamp(32px,4vw,56px)] grid gap-x-20 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="max-w-[34em] text-xl leading-relaxed">I build the systems behind factories, call centres, vehicle fleets and payment flows. I work mainly with Node.js, and I care about what happens when two people act at once, a cable fails or a message arrives twice.</p>
          {parts.map(([h, body]) => <section key={h} className="mt-12"><h2 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-semibold tracking-tight">{h}</h2><p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-slate">{body}</p></section>)}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="border-t border-ink">{facts.map(([k, v]) => <div key={k} className="border-b border-line py-4"><dt className="text-[15px] text-slate">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
          <div className="mt-7 flex flex-wrap gap-3"><a className="btn" href={profile.resume}>Read my resume</a><a className="btn btn-line" href="/#skills">See my skills</a></div>
          <p className="mt-6 flex flex-wrap gap-x-7"><a className="link py-2.5" href={profile.github} target="_blank" rel="me noreferrer">GitHub profile</a><a className="link py-2.5" href={profile.linkedin} target="_blank" rel="me noreferrer">LinkedIn profile</a></p>
        </aside>
      </div>
      <section className="mt-[clamp(64px,8vw,120px)]">
        <h2 className="h-item">Short answers</h2>
        <div className="mt-8 grid gap-x-14 md:grid-cols-2">{answers.map(([q, a]) => <div key={q} className="border-t border-line py-6"><h3 className="text-lg font-semibold">{q}</h3><p className="mt-2 max-w-[56ch] text-slate">{a}</p></div>)}</div>
      </section>
    </article>
  );
}
