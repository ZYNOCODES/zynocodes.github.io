export default function Missing() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-start justify-center pt-28 pb-20">
      <h1 className="h-title">This page does not exist.</h1>
      <p className="mt-6 max-w-[46ch] text-lg text-slate">The address may be old or mistyped. The projects are all on the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href="/#projects" className="btn">See all projects</a><a href="/" className="btn btn-line">Go to the home page</a></div>
    </section>
  );
}
