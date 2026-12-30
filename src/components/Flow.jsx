import { Fragment } from 'react';

/** The documented architecture, column by column. `at` lights one column. */
export default function Flow({ columns, at = -1, dark = false }) {
  const box = dark ? 'border-white/20 text-white' : 'border-line bg-white text-ink';
  const lit = dark ? 'border-sky bg-sky text-ink' : 'border-accent bg-accent text-white';
  return (
    <div className="@container">
      <ol className="flex flex-col @2xl:flex-row @2xl:items-center">
        {columns.map((nodes, i) => (
          <Fragment key={nodes.join()}>
            {i > 0 && <li aria-hidden className={`mx-auto h-4 w-px shrink-0 transition-colors duration-300 @2xl:h-px @2xl:w-5 ${i <= at ? (dark ? 'bg-sky' : 'bg-accent') : dark ? 'bg-white/35' : 'bg-slate/50'}`} />}
            <li className="flex min-w-0 flex-row gap-2 @2xl:flex-1 @2xl:flex-col">
              {nodes.map((n) => <span key={n} className={`grid min-h-11 flex-1 place-items-center rounded-lg border px-2 py-2 text-center text-[15px] leading-tight font-semibold transition-colors duration-300 ${i === at ? lit : box}`}>{n}</span>)}
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
