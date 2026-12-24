const METRICS = [
  ["1,200/mo", "invoices processed"],
  ["7–10 hrs/wk", "saved on documents"],
  ["~95%", "less reporting effort"],
  ["25+ yrs", "IT delivery experience"],
] as const;

export function MetricStrip() {
  return (
    <section className="border-b border-line bg-white" aria-label="Verified outcomes">
      <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
        {METRICS.map(([stat, label], index) => (
          <div
            key={label}
            className={`px-4 py-6 ${index % 2 === 1 ? "border-l border-line" : ""} ${
              index > 1 ? "border-t border-line lg:border-t-0" : ""
            } ${index > 0 ? "lg:border-l lg:border-line" : ""}`}
          >
            <dt className="display text-3xl sm:text-4xl">{stat}</dt>
            <dd className="mt-2 text-sm text-body">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
