import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { BOOK_CALL_HREF, DATA_HANDLING_PLACEHOLDER, SOLUTION_INDEX } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Offers and process | MyAI Team",
  description:
    "Workflow Audit, Standard Automation or Custom Agent builds, and Care plans from MyAI Team. Clear scope and human checkpoints.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-14">
          <p className="kicker">Offers and process</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">
            Audit first. Build the workflow that matters.{" "}
            <em>Keep it running.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            Three packaged offers for mid-sized teams that want repetitive work
            off the desk. Scope is confirmed in writing after a call. Sector
            detail sits in the solutions pages.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-12">
        <div className="container-site">
          <p className="kicker">Solutions by sector</p>
          <h2 className="display mt-3 text-3xl">Open the compartment that matches the work.</h2>
          <ul className="mt-6 divide-y divide-line border border-line bg-white">
            {SOLUTION_INDEX.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex flex-col gap-1 px-5 py-4 hover:bg-wash sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    <span className="block font-semibold text-ink">{item.title}</span>
                    <span className="mt-1 block text-sm text-body">{item.summary}</span>
                  </span>
                  <span className="text-sm font-semibold text-ink">{item.cta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site grid gap-6">
          <article className="card p-6 sm:p-8">
            <p className="kicker">Workflow Audit</p>
            <h2 className="display mt-2 text-4xl">Start with the audit</h2>
            <p className="mt-3 max-w-3xl text-body">
              The audit comes first. We map how the work actually moves, baseline
              the hours, and rank opportunities by time saved.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-ink">What is included</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-body">
                  <li>Working sessions with the people who run the process</li>
                  <li>A map of the workflows in scope</li>
                  <li>Baseline hours for the repetitive steps</li>
                  <li>Opportunities ranked by hours saved</li>
                  <li>A written build proposal</li>
                  <li>The report, which is yours to keep</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink">What we need from you</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-body">
                  <li>A named contact who can convene the right people</li>
                  <li>Access to the team that does the work</li>
                  <li>A walkthrough of the current tools</li>
                  <li>Sample documents for the workflows in scope</li>
                </ul>
              </div>
            </div>
          </article>

          <article className="card p-6 sm:p-8">
            <p className="kicker">Build</p>
            <h2 className="display mt-2 text-4xl">Standard automation or a custom agent</h2>
            <p className="mt-3 max-w-3xl text-body">
              After the audit, we build the agreed workflow inside the tools you
              already use. There are two options.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-3 pr-4 font-semibold text-ink"> </th>
                    <th className="py-3 pr-4 font-semibold text-ink">Standard Automation</th>
                    <th className="py-3 font-semibold text-ink">Custom Agent</th>
                  </tr>
                </thead>
                <tbody className="text-body">
                  <tr className="border-b border-line align-top">
                    <th className="py-3 pr-4 font-semibold text-ink">Best for</th>
                    <td className="py-3 pr-4 leading-6">
                      One defined repetitive workflow, such as document assembly
                    </td>
                    <td className="py-3 leading-6">
                      High-volume or judgement-heavy workflows, such as invoice-to-ledger
                    </td>
                  </tr>
                  <tr className="border-b border-line align-top">
                    <th className="py-3 pr-4 font-semibold text-ink">Includes</th>
                    <td className="py-3 pr-4 leading-6">
                      Design, build, testing, and go-live for the agreed workflow
                    </td>
                    <td className="py-3 leading-6">
                      The standard build, plus human approval steps and an exceptions queue
                    </td>
                  </tr>
                  <tr className="border-b border-line align-top">
                    <th className="py-3 pr-4 font-semibold text-ink">Human checkpoint</th>
                    <td className="py-3 pr-4 leading-6">
                      Checks on the finished output before it is used
                    </td>
                    <td className="py-3 leading-6">
                      Approval gates and a queue for items the workflow should not complete alone
                    </td>
                  </tr>
                  <tr className="align-top">
                    <th className="py-3 pr-4 font-semibold text-ink">Typical timing</th>
                    <td className="py-3 pr-4 leading-6">Weeks, not months</td>
                    <td className="py-3 leading-6">Confirmed in the written proposal after the audit</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          <article className="card p-6 sm:p-8">
            <p className="kicker">Care & ongoing support</p>
            <h2 className="display mt-2 text-4xl">Keep the workflow useful</h2>
            <p className="mt-3 max-w-3xl text-body">
              After go-live, the workflow still needs attention. Tools change,
              and the practice changes.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-body">
              <li>Ongoing monitoring of the live workflow</li>
              <li>Fixes when a connected tool or API changes</li>
              <li>Tuning as volumes, templates, or review rules evolve</li>
            </ul>
            <p className="mt-4 text-sm leading-7 text-body">
              Care plans cover support and evolution. They do not include uptime
              guarantees.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-tint py-16">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl">What sits outside the offer</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-body">
              <li>Software licences and AI usage are billed directly to your own accounts.</li>
              <li>Security audits and legal audits are excluded.</li>
              <li>No uptime or service-level guarantees are claimed.</li>
            </ul>
          </div>
          <div>
            <h2 className="display text-4xl">Data handling</h2>
            <p className="mt-5 text-body">
              A plain statement covering how client financial data is accessed,
              stored, and protected is still being confirmed before live launch.
            </p>
            <p className="draft-note mt-3">{DATA_HANDLING_PLACEHOLDER}</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="display text-3xl">Want a scoped proposal?</h2>
            <p className="mt-2 text-body">Book a call, or send the workflow that is eating the week.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={BOOK_CALL_HREF} className="btn btn-ink">
              Book a call
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
