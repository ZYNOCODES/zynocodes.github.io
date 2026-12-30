import { ArrowUpRight } from 'lucide-react';
import Crumbs from '../components/Crumbs.jsx';
import { profile } from '../data/profile.js';
import { repos, skillsOf } from '../data/skills.js';

const results = [['Centralized', 'CodeBERTa', '90.00%', '91.00%'], ['Federated', 'FedDyn, with clients selected by performance', '88.56%', '89.33%']];
const H = ({ children }) => <h2 className="h-item">{children}</h2>;
const T = ({ children }) => <p className="mt-4 max-w-[64ch] text-lg leading-relaxed text-slate">{children}</p>;

export default function ResearchPage() {
  return (
    <article className="wrap pt-24 pb-[clamp(72px,9vw,140px)]">
      <Crumbs items={[['Home', '/'], ['Research']]} />
      <h1 className="h-title mt-8 max-w-[24ch]">Federated learning for smart contract vulnerability detection</h1>
      <p className="mt-7 max-w-[60ch] text-xl leading-relaxed">Eight clients can train one vulnerability detector without showing each other their code, and lose less than two points of accuracy. This was my graduation research at the University of Blida 1, from January to June 2025.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a className="btn" href={profile.thesis} target="_blank" rel="noreferrer">Read the thesis (PDF) <ArrowUpRight size={18} aria-hidden /></a><a className="btn btn-line" href={repos.notebook[1]} target="_blank" rel="noreferrer">Classification notebook on GitHub <ArrowUpRight size={18} aria-hidden /></a></div>
      <div className="mt-[clamp(56px,7vw,104px)] grid gap-16">
        <section><H>The problem</H><T>A smart contract cannot easily be corrected after it is deployed, so vulnerabilities have to be found before. Models can learn to recognise them, but they need many examples, and companies do not want to hand over private source code.</T></section>
        <section><H>Step one: the best centralized model</H><T>I first trained every model on all the data in one place, to know what was possible. I compared classical machine learning, CNN and LSTM networks, and three Transformers trained on code: CodeBERT, PLBart and CodeBERTa. CodeBERTa gave the best result.</T></section>
        <section><H>Step two: training without sharing code</H><T>In horizontal federated learning, each client trains on its own contracts and sends only model updates. A server combines them and returns an improved model. I built this with Python, PyTorch and the Flower framework, simulated eight clients, and compared three ways to combine their work: FedAvg, FedProx and FedDyn.</T></section>
        <section>
          <H>Results</H>
          <div className="mt-6 overflow-x-auto"><table className="w-full max-w-[860px] text-left">
            <caption className="pb-3 text-left text-slate">Best configuration of each approach</caption>
            <thead><tr className="border-b border-ink">{['Training', 'Best setup', 'Accuracy', 'Macro F1'].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{results.map((r) => <tr key={r[0]} className="border-b border-line">{r.map((c, i) => i ? <td key={c} className={`py-4 pr-6 ${i > 1 ? 'font-display text-xl font-semibold tabular-nums' : ''}`}>{c}</td> : <th key={c} scope="row" className="py-4 pr-6 font-semibold">{c}</th>)}</tr>)}</tbody>
          </table></div>
          <T>The federated model stays 1.44 points behind in accuracy and 1.67 points behind in macro F1. That is the price of never moving the code. The clients were simulated, so a deployment between real organisations would still have to be tested.</T>
        </section>
        <section><H>Skills behind this work</H><ul className="mt-6 flex max-w-[860px] flex-wrap gap-x-7">{skillsOf('research').map((s) => <li key={s.id}><a href={`/#skill-${s.id}`} className="link inline-flex min-h-11 items-center">{s.name}</a></li>)}</ul></section>
      </div>
    </article>
  );
}
