import type { Metadata } from "next";
import { AccountingCtas } from "@/components/AccountingCtas";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursCalculator } from "@/components/HoursCalculator";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, DATA_HANDLING_PLACEHOLDER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Accounting and bookkeeping automation in Victoria | MyAI Team",
  description:
    "Take invoice entry and document chasing off your practice's desk. MyAI Team audits the workflow, builds around the tools you already use, including Xero, and reports the hours saved.",
  path: "/accounting",
});

const faqs = [
  {
    q: "Do we have to change our software?",
    a: "No. The work is built inside the tools you already use. If you already use Xero, we can build around it.",
  },
  {
    q: "What does the first step involve?",
    a: "A short call, then an audit of the workflows in scope. A written proposal follows before any build starts.",
  },
  {
    q: "How long does it take?",
    a: "Audit timing is confirmed on the call. A focused build typically takes weeks, not months.",
  },
  {
    q: "What happens to our clients' information?",
    a: "A plain statement of how client data is accessed, stored, and protected is still being confirmed before live launch.",
    draft: true,
    draftNote: DATA_HANDLING_PLACEHOLDER,
  },
  {
    q: "What happens after I get in touch?",
    a: `Direct reply from Peter Stefanidis — ${CONTACT_EMAIL}.`,
  },
];

export default function AccountingPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-12 lg:py-16">
          <Breadcrumb current="Accounting & Bookkeeping" />
          <p className="kicker mt-6">Victorian accounting and bookkeeping practices</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">
            Take invoice entry and document chasing off your practice&apos;s{" "}
            <em>desk.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            MyAI Team audits your workflows, builds the automation inside the
            tools you already use, including Xero, and reports the hours saved.
            Led by Peter Stefanidis, with more than 25 years in IT.
          </p>
          <div className="mt-8">
            <AccountingCtas />
          </div>
          <p className="mt-4 text-sm text-muted">
            Direct reply from Peter Stefanidis —{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-10">
        <div className="container-site">
          <p className="kicker">Verified outcome</p>
          <p className="display mt-3 text-4xl">1,200 invoices a month, processed automatically.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <h2 className="display text-4xl">
            The work that <em>eats the week.</em>
          </h2>
          <p className="mt-4 max-w-2xl text-body">Most practices know where the hours go.</p>
          <ul className="mt-8 grid border border-line md:grid-cols-2">
            {[
              "Invoices and receipts typed in by hand.",
              "Clients chased for statements, receipts, and missing invoices.",
              "BAS and EOFY landing on the same people at the same time.",
              "The same details entered once in one system and again in Xero.",
            ].map((item, index) => (
              <li
                key={item}
                className={`bg-white p-5 text-base leading-7 text-ink ${
                  index % 2 === 1 ? "md:border-l md:border-line" : ""
                } ${index > 1 ? "border-t border-line" : index === 1 ? "border-t border-line md:border-t-0" : ""}`}
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-body">
            None of it needs a professional&apos;s judgement. All of it takes a
            professional&apos;s time.
          </p>
        </div>
      </section>

      <section className="bg-tint py-16">
        <div className="container-site">
          <p className="kicker">Illustrative workflow</p>
          <h2 className="display mt-3 text-4xl">From the supplier PDF to the ledger.</h2>
          <div className="mt-8">
            <WorkflowSteps
              todayTitle="Typed in by hand, then chased and corrected."
              autoTitle="The PDF is read. A person checks the exception."
              today={[
                "Supplier PDF emailed in",
                "Typed into the ledger by hand",
                "Missing documents chased",
                "Errors found later",
              ]}
              automated={[
                "PDF read",
                "Line items matched",
                "Exception flagged",
                "Posted to Xero",
              ]}
              note="Illustrative steps reflecting the 1,200 invoices a month outcome."
            />
          </div>
        </div>
      </section>

      <HoursCalculator
        initialWorkflow="Invoice entry & chasing"
        sector="Accounting and bookkeeping"
      />

      <section className="bg-tint py-16">
        <div className="container-site">
          <h2 className="display text-4xl">
            An automation audit <em>comes first.</em>
          </h2>
          <ol className="mt-8 grid border border-line bg-white md:grid-cols-3">
            {[
              ["First", "Audit your workflows", "We sit with your team, map the processes, and rank opportunities by hours saved."],
              ["Then", "Build the automation", "We design, build, and deploy it inside your existing tools."],
              ["After go-live", "Measure the time saved", "Every workflow ships with reporting in plain hours, and a clear view of remaining exceptions."],
            ].map(([phase, title, body], index) => (
              <li
                key={title}
                className={`p-6 ${index > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}
              >
                <p className="kicker">{phase}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-body">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-2xl text-body">
            We do not ask you to replace your accounting software. If you already
            use Xero, the work can be built around it.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl">Audit details</h2>
            <p className="mt-4 text-body">
              The audit is scoped before any build. You keep the report, whether
              or not you proceed.
            </p>
          </div>
          <dl className="card divide-y divide-line">
            <div className="p-5">
              <dt className="text-sm font-semibold text-ink">Scope</dt>
              <dd className="mt-1 text-sm leading-6 text-body">
                Confirmed after a short call. A written proposal follows the audit.
              </dd>
            </div>
            <div className="p-5">
              <dt className="text-sm font-semibold text-ink">Length</dt>
              <dd className="mt-1 text-sm leading-6 text-body">
                Confirmed on the call, once we know how many workflows are in scope.
              </dd>
            </div>
            <div className="p-5">
              <dt className="text-sm font-semibold text-ink">What we need from you</dt>
              <dd className="mt-1 text-sm leading-6 text-body">
                Time with the people who do the work, a walkthrough of the current
                tools, and sample documents for the workflows in scope.
              </dd>
            </div>
            <div className="p-5">
              <dt className="text-sm font-semibold text-ink">What you get</dt>
              <dd className="mt-1 text-sm leading-6 text-body">
                A map of your workflows, hours baselined, opportunities ranked by
                time saved, and a written build proposal.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-tint py-16">
        <div className="container-site max-w-3xl">
          <h2 className="display text-4xl">Why Peter Stefanidis</h2>
          <div className="mt-5 space-y-4 text-lg leading-8 text-body">
            <p>
              Peter has more than 25 years in the IT industry. He finds the real
              pain points in how a practice runs, builds automation that improves
              the return, and keeps a careful eye on risk. He comes from the IT
              side, not accounting, so the audit starts with listening to your
              team.
            </p>
            <p>You get a partner who stays invested in the outcome, not another vendor.</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site max-w-3xl">
          <h2 className="display text-4xl">Questions</h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="border-t-2 border-cyan-bright bg-jet py-16 text-white">
        <div className="container-site">
          <h2 className="display display-light text-4xl">
            Ready to automate <em>the busywork?</em>
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Direct reply from Peter Stefanidis — {CONTACT_EMAIL}.
          </p>
          <div className="mt-8 [&_.btn-outline]:border-white [&_.btn-outline]:bg-transparent [&_.btn-outline]:text-white [&_.btn-outline]:hover:bg-white/10">
            <AccountingCtas />
          </div>
        </div>
      </section>
    </>
  );
}
