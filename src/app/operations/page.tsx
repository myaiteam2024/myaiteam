import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HoursCalculator } from "@/components/HoursCalculator";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Operations and reporting automation | MyAI Team",
  description:
    "Scheduled reporting, spreadsheet handoffs, and inbox triage for mid-sized Australian teams, with a person reviewing the exceptions.",
  path: "/operations",
});

export default function OperationsPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-12 lg:py-16">
          <Breadcrumb current="Operations & Reporting" />
          <p className="kicker mt-6">Mid-sized operations</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">
            Take the weekly stitch-up off the <em>operations desk.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            Scheduled extracts, spreadsheet consolidation, and inbox follow-up
            can be prepared for a short review, instead of being rebuilt by hand
            each week.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?sector=Mid-sized%20operations" className="btn btn-ink">
              Ask about operations →
            </Link>
            <Link href="/contact?intent=call" className="btn btn-outline">
              Book a 15-min call
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-16">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {[
            ["Scheduled reporting", "Extracts run on a schedule, and a summary is drafted for review."],
            ["Spreadsheet handoffs", "The same figures stop being copied between files by hand."],
            ["Inbox triage", "Follow-ups are prepared, and a person checks the replies that need judgement."],
          ].map(([title, body]) => (
            <article key={title} className="card p-6">
              <h2 className="text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-body">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <p className="kicker">Illustrative workflow</p>
          <h2 className="display mt-3 text-4xl">Pull, draft, then review.</h2>
          <div className="mt-8">
            <WorkflowSteps
              todayTitle="Reports rebuilt by hand across spreadsheets."
              autoTitle="A scheduled pull, then a short review."
              today={[
                "Exports pulled by hand",
                "Spreadsheets consolidated",
                "Inbox chased for missing figures",
                "Report assembled late",
              ]}
              automated={[
                "Scheduled pull",
                "Summary drafted",
                "Exceptions flagged",
                "Short review",
              ]}
              note="Illustrative steps for a mid-sized operations workflow."
            />
          </div>
        </div>
      </section>

      <HoursCalculator
        initialWorkflow="Weekly reporting"
        sector="Mid-sized operations"
      />
    </>
  );
}
