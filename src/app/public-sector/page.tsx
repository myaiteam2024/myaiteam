import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HoursCalculator } from "@/components/HoursCalculator";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { pageMetadata } from "@/lib/seo";
import { DATA_HANDLING_PLACEHOLDER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Public sector reporting automation | MyAI Team",
  description:
    "Available on request for Victorian agencies. Reporting production moved from a three-person weekly task to a ten-minute daily review.",
  path: "/public-sector",
});

export default function PublicSectorPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-12 lg:py-16">
          <Breadcrumb current="Public Sector" />
          <p className="kicker mt-6">Available on request for Victorian agencies</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">
            Reporting that used to take a team can be ready for a{" "}
            <em>short review.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            This work is available on request. A Victorian public-sector agency
            moved report production from a three-person weekly task to a
            ten-minute daily review, with about 95% less effort and 7× more
            reporting.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?sector=Public%20sector" className="btn btn-ink">
              Ask about public sector →
            </Link>
            <Link href="/contact?intent=call" className="btn btn-outline">
              Book a 15-min call
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-10">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div>
            <p className="kicker">Verified outcome</p>
            <p className="display mt-3 text-3xl">7× more reporting.</p>
          </div>
          <div>
            <p className="kicker">Verified outcome</p>
            <p className="display mt-3 text-3xl">About 95% less effort.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <p className="kicker">Illustrative workflow</p>
          <h2 className="display mt-3 text-4xl">Extract, draft, then an officer reviews.</h2>
          <div className="mt-8">
            <WorkflowSteps
              todayTitle="A three-person weekly stitch across legacy systems."
              autoTitle="A scheduled extract, then a ten-minute daily review."
              today={[
                "Legacy systems exported",
                "Figures stitched by a small team",
                "Weekly report assembled",
              ]}
              automated={[
                "Scheduled extract",
                "Summary drafted",
                "Officer review",
              ]}
              note="Illustrative steps reflecting the verified reporting outcome."
            />
          </div>
          <p className="draft-note mt-6">{DATA_HANDLING_PLACEHOLDER}</p>
        </div>
      </section>

      <HoursCalculator
        initialWorkflow="Weekly reporting"
        sector="Public sector"
      />
    </>
  );
}
