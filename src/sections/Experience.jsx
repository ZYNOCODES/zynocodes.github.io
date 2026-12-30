import { ArrowUpRight } from 'lucide-react';
import { Heading } from '../components/Reveal.jsx';
import { certificates, plan } from '../data/profile.js';

const jobs = plan.filter((p) => p.row === 'Work' || p.row === 'Freelance').sort((a, b) => (a.id === 'intern') - (b.id === 'intern'));
const studies = plan.filter((p) => p.row === 'Study');

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap band">
        <Heading>Experience</Heading>
        <p className="mt-6 max-w-[56ch] text-lg text-slate">Backend engineering at a television manufacturer, and Linux systems for clients. <a href="/about/" className="link text-ink">Read more about me</a></p>
        <ol className="mt-[clamp(36px,5vw,72px)]">
          {jobs.map((j) => (
            <li key={j.id} className="grid gap-x-12 gap-y-4 border-t border-ink py-9 lg:grid-cols-12">
              <p className="text-slate lg:col-span-3">{j.dates}<br />{j.place}</p>
              <div className="lg:col-span-9">
                <h3 className="h-item">{j.name}</h3><p className="mt-1.5 text-lg font-medium text-accent">{j.role}</p>
                <ul className="mt-5 grid gap-x-12 gap-y-4 md:grid-cols-2">{j.notes.map((n) => <li key={n} className="text-slate">{n}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-[clamp(32px,5vw,72px)] grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="h-item">Education</h3>
            <ul className="mt-6">{studies.map((s) => <li key={s.id} className="border-t border-line py-5"><p className="text-lg font-semibold">{s.name}</p><p>{s.role}</p><p className="text-slate">{s.dates}. {s.notes[0]}</p></li>)}</ul>
            <h3 className="h-item mt-8">Also</h3>
            <p className="mt-4 text-slate">I <a className="link text-ink" href="https://www.instagram.com/p/CxtSQBlIQ4w/?img_index=2" target="_blank" rel="noreferrer">won the CSCC hackathon</a> in September 2023, leading team Techtitans, and led the same team at JunctionX Algeria and the IsDBI hackathon. I speak Arabic (native), English (B2) and French (B1).</p>
          </div>
          <div>
            <h3 className="h-item">Certificates</h3>
            <ul className="mt-6">
              {certificates.map((c) => {
                const body = <span><span className="block text-lg leading-snug font-semibold">{c.name}</span><span className="text-slate">{c.by}, {c.date}</span></span>;
                return <li key={c.name} className="border-t border-line">{c.href ? <a href={c.href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-6 py-5 transition-colors hover:text-accent">{body}<ArrowUpRight size={20} aria-hidden className="shrink-0" /></a> : <span className="block py-5">{body}</span>}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
