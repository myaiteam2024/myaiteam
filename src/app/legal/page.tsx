import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursCalculator } from "@/components/HoursCalculator";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, DATA_HANDLING_PLACEHOLDER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Boutique law firm automation | MyAI Team",
  description:
    "Standard document assembly, compliance checks, and partner sign-off for boutique law firms. Same-day turnaround, with around 7 to 10 hours a week saved.",
  path: "/legal",
});

const faqs = [
  {
    q: "Does a document go out without a partner checking it?",
    a: "No. Assembly and compliance checks prepare the document. A partner signs off before it goes out.",
  },
  {
    q: "Do we have to replace our current templates?",
    a: "No. The work starts from the templates the firm already trusts, then builds the checks around them.",
  },
  {
    q: "Where does client information go?",
    a: "A plain statement of how client data is accessed, stored, and protected is still being confirmed before live launch.",
    draft: true,
    draftNote: DATA_HANDLING_PLACEHOLDER,
  },
];

export default function LegalPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-12 lg:py-16">
          <Breadcrumb current="Boutique Law Firms" />
          <p className="kicker mt-6">Boutique law firms</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">
            Standard documents out the same day, with a partner still{" "}
            <em>signing off.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            Routine documents are assembled from vetted templates, checked
            against the firm&apos;s rules, and held for partner sign-off. The
            verified outcome is same-day turnaround and around 7 to 10 hours a
            week saved.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?sector=Boutique%20law%20firm" className="btn btn-ink">
              Ask about boutique law →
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
            <p className="display mt-3 text-3xl">Same-day document turnaround.</p>
          </div>
          <div>
            <p className="kicker">Verified outcome</p>
            <p className="display mt-3 text-3xl">Around 7–10 hrs/wk saved.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <p className="kicker">Illustrative workflow</p>
          <h2 className="display mt-3 text-4xl">Assemble, check, then sign off.</h2>
          <div className="mt-8">
            <WorkflowSteps
              todayTitle="Copy, paste, and a slow manual check."
              autoTitle="Assembled from vetted templates, then signed off."
              today={[
                "Details copied across templates",
                "Manual compliance checks",
                "Waiting on admin capacity",
              ]}
              automated={[
                "Template assembly",
                "Compliance checks",
                "Partner sign-off",
              ]}
              note="Illustrative steps reflecting same-day documents and around 7–10 hours a week saved."
            />
          </div>
        </div>
      </section>

      <HoursCalculator
        initialWorkflow="Client document assembly"
        sector="Boutique law firm"
      />

      <section className="py-16">
        <div className="container-site max-w-3xl">
          <h2 className="display text-4xl">Questions</h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
          <p className="mt-6 text-sm text-muted">
            Direct reply from Peter Stefanidis — {CONTACT_EMAIL}.
          </p>
        </div>
      </section>
    </>
  );
}
