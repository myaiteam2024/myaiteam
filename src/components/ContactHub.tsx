"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AssessmentButton } from "@/components/AssessmentProvider";
import { ContactForm } from "@/components/ContactForm";
import { ReadinessCheck } from "@/components/ReadinessCheck";

export function ContactHub() {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent");
  const [tab, setTab] = useState<"call" | "check">("call");
  const [prevIntent, setPrevIntent] = useState(intent);

  if (intent !== prevIntent) {
    setPrevIntent(intent);
    if (intent) setTab("call");
  }

  return (
    <div>
      <div className="mb-6 inline-flex w-full border border-line sm:w-auto">
        <button
          type="button"
          className={`flex-1 px-4 py-2 text-sm font-semibold sm:flex-none ${
            tab === "call" ? "bg-jet text-white" : "bg-white text-body"
          }`}
          onClick={() => setTab("call")}
        >
          Book a call / Send workflow summary
        </button>
        <button
          type="button"
          className={`flex-1 border-l border-line px-4 py-2 text-sm font-semibold sm:flex-none ${
            tab === "check" ? "bg-jet text-white" : "bg-white text-body"
          }`}
          onClick={() => setTab("check")}
        >
          Take the 7-question AI check
        </button>
      </div>

      {tab === "call" ? (
        <ContactForm />
      ) : (
        <div className="card flex min-h-[36rem] flex-col overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-body">
              Answer seven questions in the browser. Nothing is sent until you
              choose to book a call.
            </p>
            <AssessmentButton className="btn btn-outline">Open as modal</AssessmentButton>
          </div>
          <ReadinessCheck />
        </div>
      )}
    </div>
  );
}
