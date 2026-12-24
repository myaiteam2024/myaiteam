"use client";

import { useState } from "react";
import { AssessmentButton } from "@/components/AssessmentProvider";
import { ContactForm } from "@/components/ContactForm";
import { QNA_URL } from "@/lib/site";

export function ContactHub() {
  const [tab, setTab] = useState<"call" | "check">("call");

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
        <div className="card overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-body">
              If the assessment does not load here, open it in a new tab.
            </p>
            <div className="flex gap-2">
              <AssessmentButton className="btn btn-outline">Open as modal</AssessmentButton>
              <a
                href={QNA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                Open directly
              </a>
            </div>
          </div>
          <iframe
            title="AI Needs Assessment from MyAI Team"
            src={QNA_URL}
            className="h-[720px] w-full border-0 bg-white"
          />
        </div>
      )}
    </div>
  );
}
