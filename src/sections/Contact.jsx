import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Magnet } from '../components/ProjectButton.jsx';
import { Heading } from '../components/Reveal.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  const [copied, setCopied] = useState('');
  useEffect(() => { if (!copied) return undefined; const t = setTimeout(() => setCopied(''), 2500); return () => clearTimeout(t); }, [copied]);
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied('yes'); } catch { setCopied('no'); } };
  return (
    <footer id="contact" className="bg-[#dfe7f3]">
      <div className="wrap band pb-10">
        <Heading className="h-title max-w-[16ch]">Have a system that has to keep working?</Heading>
        <p className="mt-6 max-w-[48ch] text-lg text-slate">Write a few lines about the problem: a backend role, a production system, or a server that needs someone careful.</p>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-flex min-h-11 items-center font-display text-[clamp(1.35rem,4.2vw,3.4rem)] font-medium tracking-[-0.03em] underline decoration-accent/50 decoration-1 underline-offset-[0.18em] transition-colors hover:text-accent">{profile.email}</a>
        <div className="mt-9 flex flex-wrap gap-3">
          <Magnet><a className="btn bg-accent hover:bg-ink" href={`mailto:${profile.email}`}>Write an email</a></Magnet>
          <button type="button" className="btn btn-line min-w-[12rem]" onClick={copy}>{copied === 'yes' ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}<span aria-live="polite">{copied === 'yes' ? 'Copied' : copied === 'no' ? 'Select it above' : 'Copy the address'}</span></button>
        </div>
        <div className="mt-[clamp(64px,9vw,128px)] flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-ink/20 pt-6">
          <p>{profile.name}, Algiers</p>
          <ul className="flex flex-wrap gap-x-7">{[['About', '/about/'], ['Research', '/research/']].map(([n, h]) => <li key={n} className="flex min-h-11 items-center"><a className="link py-2.5" href={h}>{n}</a></li>)}{[['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['Resume', profile.resume]].map(([n, h]) => <li key={n} className="flex min-h-11 items-center"><a className="link py-2.5" href={h} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
