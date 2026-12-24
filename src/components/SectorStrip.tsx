import Link from "next/link";
import { SOLUTION_COMPARTMENTS } from "@/lib/site";

export function SectorStrip() {
  return (
    <section id="solutions" className="bg-jet text-white" aria-labelledby="solutions-heading">
      <div className="container-site">
        <div className="flex flex-col gap-3 border-b border-white/12 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="solutions-heading" className="kicker text-white/80">
            Solutions by sector
          </h2>
          <p className="flex items-center gap-2 text-sm text-white/70">
            <span className="inline-block h-2 w-2 bg-cyan-bright" aria-hidden="true" />
            Human review on every exception
          </p>
        </div>

        <div className="grid md:grid-cols-3">
          {SOLUTION_COMPARTMENTS.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group block border-white/12 py-7 md:px-6 md:py-8 ${
                index === 0 ? "border-t-2 border-t-cyan-bright md:border-l-0" : "border-t border-white/12 md:border-t-2 md:border-t-transparent md:border-l"
              } ${index === 0 ? "md:pl-0" : ""} ${index === SOLUTION_COMPARTMENTS.length - 1 ? "md:pr-0" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="kicker text-cyan-bright">{item.eyebrow}</p>
                <span className="text-cyan-bright" aria-hidden="true">
                  ↗
                </span>
              </div>
              <h3 className="display mt-3 text-2xl text-white sm:text-[1.7rem]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                {item.summary}
              </p>
              <p className="mt-5 text-sm font-semibold text-white group-hover:text-cyan-soft">
                {item.cta}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
