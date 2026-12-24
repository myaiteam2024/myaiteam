import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactHub } from "@/components/ContactHub";
import { pageMetadata } from "@/lib/seo";
import { ABN, CONTACT_EMAIL, DATA_HANDLING_PLACEHOLDER } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact and book a call | MyAI Team",
  description:
    "Book a call with MyAI Team in Melbourne, send a workflow summary, or take the 7-question AI check.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-white">
        <div className="container-site py-14">
          <p className="kicker">Contact</p>
          <h1 className="display mt-4 max-w-3xl text-5xl sm:text-6xl">
            Tell us about the work that is <em>eating the week.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
            Send a short note, or take the 7-question check. Direct reply from
            Peter Stefanidis — {CONTACT_EMAIL}.
          </p>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-site grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Suspense fallback={<div className="card p-6 text-sm text-body">Loading contact options…</div>}>
            <ContactHub />
          </Suspense>
          <aside className="space-y-5">
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-ink">MyAI Team</h2>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-body">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>Melbourne, Victoria, Australia</li>
                <li>ABN {ABN}</li>
              </ul>
            </div>
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-ink">Before you send</h2>
              <p className="mt-3 text-sm leading-7 text-body">
                This form prepares a copy-ready enquiry. It does not send email
                from the server until delivery is configured for live launch.
              </p>
              <p className="draft-note mt-3">{DATA_HANDLING_PLACEHOLDER}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
