import Link from "next/link";
import { SOLUTION_INDEX } from "@/lib/site";

export function SolutionsIndex() {
  return (
    <section className="border-b border-line bg-wash py-14" aria-labelledby="all-solutions-heading">
      <div className="container-site">
        <p className="kicker">All solutions</p>
        <h2 id="all-solutions-heading" className="display mt-3 text-3xl sm:text-4xl">
          Choose the sector, then see what is on offer.
        </h2>
        <ul className="mt-8 divide-y divide-line border-y border-line bg-white">
          {SOLUTION_INDEX.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="grid gap-2 px-4 py-5 hover:bg-tint sm:grid-cols-[7.5rem_1fr_auto] sm:items-center sm:gap-6 sm:px-5"
              >
                <span className="kicker">{item.eyebrow}</span>
                <span>
                  <span className="block text-base font-semibold text-ink">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-body">{item.summary}</span>
                </span>
                <span className="text-sm font-semibold text-ink">{item.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
