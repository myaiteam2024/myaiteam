import type { Metadata } from "next";
import Link from "next/link";
import { AssessmentButton } from "@/components/AssessmentProvider";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursCalculator } from "@/components/HoursCalculator";
import { MetricStrip } from "@/components/MetricStrip";
import { Reveal } from "@/components/Reveal";
import { SectorStrip } from "@/components/SectorStrip";
import { SolutionsIndex } from "@/components/SolutionsIndex";
import { TrustedBy } from "@/components/TrustedBy";
import { pageMetadata } from "@/lib/seo";
import { BOOK_CALL_HREF, CONTACT_EMAIL, DATA_HANDLING_PLACEHOLDER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "MyAI Team | AI automation for mid-sized Australian businesses",
  description:
    "Automate the admin. Keep the judgement. MyAI Team audits workflows and builds practical AI automation for mid-sized Australian businesses.",
  path: "/",
});

const faqs = [
  {
    q: "Do we have to replace the tools we already use?",
    a: "No. The work is built around the tools your team already runs, including Microsoft 365.",
  },
  {
    q: "Will AI send anything to clients without a person checking?",
    a: "No. Client-facing steps keep a human approval checkpoint. Exceptions wait for a person.",
  },
  {
    q: "Do we own what you build?",
    a: "The audit report is yours to keep. Ownership and handover for a build are confirmed in the written proposal before work starts.",
    draft: true,
    draftNote: "[TBC — ownership wording to confirm before live launch]",
  },
  {
    q: "How long does a project take?",
    a: "Focused workflows typically take weeks, not months. Exact scope is confirmed after the audit.",
  },
  {
    q: "Where does our business data go?",
    a: "A plain statement of how client data is accessed, stored, and protected is still being confirmed before live launch.",
    draft: true,
    draftNote: DATA_HANDLING_PLACEHOLDER,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-[1fr_372px] lg:items-end lg:gap-12 lg:py-14">
          <div>
            <p className="kicker-row kicker text-ink">
              <span className="kicker-bar" aria-hidden="true" />
              AI automation for Australian businesses
            </p>
            <h1 className="hero-title mt-6 text-[3.4rem] sm:text-7xl lg:text-[5.4rem]">
              Automate
              <br />
              the admin.
              <br />
              Keep the
              <br />
              <em>judgement.</em>
            </h1>
          </div>

          <div className="border-line lg:border-l lg:pl-8">
            <p className="kicker">Melbourne · Australia</p>
            <p className="mt-4 text-base leading-7 text-body">
              Workflow audits and practical AI automation built around the tools
              your team already runs — with human review on every exception.
            </p>
            <div className="mt-6 grid gap-3">
              <Link href={BOOK_CALL_HREF} className="btn btn-ink btn-hero">
                <span>Book a 15-min call</span>
                <span aria-hidden="true">→</span>
              </Link>
              <AssessmentButton className="btn btn-outline btn-hero">
                <span>Take the 7-question check</span>
                <span aria-hidden="true">→</span>
              </AssessmentButton>
            </div>
          </div>
        </div>
      </section>

      <SectorStrip />
      <TrustedBy />
      <MetricStrip />
      <SolutionsIndex />

      <Reveal>
        <section className="py-16">
          <div className="container-site">
            <p className="kicker">Sound familiar?</p>
            <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
              The week disappears into <em>admin that should already be done.</em>
            </h2>
            <div className="mt-8 grid border border-line md:grid-cols-2">
              {[
                ["Data re-keyed between systems", "Connected once across email, spreadsheets, and the systems you already use"],
                ["Staff chasing clients for missing documents", "Automated follow-ups with human review on replies"],
                ["Friday reporting stitched by hand", "Scheduled extracts ready for a 10-minute review"],
                ["Worried about AI going rogue or lock-in", "Human approval checkpoints; you keep what we build"],
              ].map(([pain, outcome], index) => (
                <article
                  key={pain}
                  className={`bg-white p-6 ${index % 2 === 1 ? "md:border-l md:border-line" : ""} ${
                    index > 1 ? "border-t border-line" : index === 1 ? "border-t border-line md:border-t-0" : ""
                  }`}
                >
                  <h3 className="text-xl font-semibold text-ink">{pain}</h3>
                  <p className="mt-4 border-l-2 border-cyan pl-3 text-sm font-semibold leading-6 text-ink">
                    {outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <HoursCalculator />

      <Reveal>
        <section className="bg-tint py-16" id="results">
          <div className="container-site">
            <p className="kicker">How we start</p>
            <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
              Most AI projects start with software. <em>Ours start with an audit.</em>
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <article className="bg-jet p-6 text-white sm:p-8">
                <p className="kicker text-cyan-soft">Workflow Audit</p>
                <h3 className="display mt-3 text-3xl text-white">
                  Map the bottlenecks before you commit to a build.
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  We sit with your team, rank the quick wins, and leave you with
                  a scoped plan. The report is yours to keep.
                </p>
                <Link href="/services" className="btn btn-light mt-6">
                  See the audit
                </Link>
              </article>
              <div className="grid gap-4">
                <article className="card p-6">
                  <p className="kicker">Build</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Standard automation or a custom agent
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-body">
                    One defined workflow, or a higher-volume flow with human
                    approval and an exceptions queue.
                  </p>
                  <Link href="/services" className="mt-4 inline-flex font-semibold text-ink hover:underline">
                    Compare the build options →
                  </Link>
                </article>
                <article className="card p-6">
                  <p className="kicker">Care & ongoing support</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Keep the workflow useful after go-live
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-body">
                    Monitoring, tuning, and updates as the tools around it
                    change.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="py-16">
        <div className="container-site">
          <p className="kicker">Process</p>
          <h2 className="display mt-3 text-4xl sm:text-5xl">
            Audit, build, then <em>handover and care.</em>
          </h2>
          <ol className="mt-10 grid border border-line md:grid-cols-3">
            {[
              ["First", "Audit", "We map the workflow, baseline the hours, and rank what is worth automating first."],
              ["Then", "Build", "We build around your current tools, with a person checking every exception."],
              ["Ongoing", "Handover & Care", "Your team gets a workflow they can run, then optional monitoring as tools change."],
            ].map(([phase, title, body], index) => (
              <li
                key={title}
                className={`bg-white p-6 ${index > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}
              >
                <p className="kicker">{phase}</p>
                <h3 className="display mt-4 text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-body">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-tint py-16" id="about">
        <div className="container-site grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="kicker">Founder</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">
              Deal directly with the builder. <em>No junior handoffs.</em>
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-8 text-body">
            <p>
              Peter Stefanidis leads MyAI Team from Melbourne. He has more than
              25 years in IT, with a practical eye on return and a careful eye
              on risk.
            </p>
            <p>
              You deal with the person who scopes the work and stays close to
              the build. The aim is a workflow your team can rely on, not a
              pitch deck.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site max-w-3xl">
          <p className="kicker">Questions</p>
          <h2 className="display mt-3 text-4xl">
            Straight answers before <em>you book a call.</em>
          </h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="border-t-2 border-cyan-bright bg-jet py-16 text-white">
        <div className="container-site">
          <h2 className="display display-light max-w-3xl text-4xl sm:text-5xl">
            Find out which workflow <em>pays back first.</em>
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Book a 15-minute call, take the 7-question check, or email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={BOOK_CALL_HREF} className="btn btn-light">
              Book a 15-min call
            </Link>
            <AssessmentButton className="btn btn-ghost-light">
              Take the 7-question check
            </AssessmentButton>
          </div>
        </div>
      </section>
    </>
  );
}
