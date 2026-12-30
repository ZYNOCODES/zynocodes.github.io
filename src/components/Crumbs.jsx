/** The path back to the home page, shown and also described in the structured data. */
export default function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-[15px] text-slate">
        {items.map(([name, href]) => <li key={name} className="flex items-center gap-2">{href ? <><a href={href} className="flex min-h-11 items-center underline decoration-slate/40 underline-offset-4 hover:text-accent">{name}</a><span aria-hidden>/</span></> : <span aria-current="page" className="text-ink">{name}</span>}</li>)}
      </ol>
    </nav>
  );
}
