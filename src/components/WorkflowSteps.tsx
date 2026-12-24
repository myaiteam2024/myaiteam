"use client";

import { useState } from "react";

export function WorkflowSteps({
  todayTitle,
  autoTitle,
  today,
  automated,
  note,
}: {
  todayTitle: string;
  autoTitle: string;
  today: string[];
  automated: string[];
  note: string;
}) {
  const [mode, setMode] = useState<"today" | "automated">("automated");
  const steps = mode === "today" ? today : automated;

  return (
    <div className="border border-line bg-white">
      <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base font-semibold text-ink">
          {mode === "today" ? todayTitle : autoTitle}
        </p>
        <div className="inline-flex border border-line">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-semibold ${
              mode === "today" ? "bg-jet text-white" : "bg-white text-body"
            }`}
            onClick={() => setMode("today")}
          >
            Today
          </button>
          <button
            type="button"
            className={`px-4 py-2 text-sm font-semibold ${
              mode === "automated" ? "bg-jet text-white" : "bg-white text-body"
            }`}
            onClick={() => setMode("automated")}
          >
            Automated
          </button>
        </div>
      </div>
      <ol className={`grid ${steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4"}`}>
        {steps.map((step, index) => (
          <li
            key={step}
            className={`border-line px-5 py-5 ${
              index > 0 ? "border-t" : ""
            } ${
              steps.length === 3
                ? index > 0
                  ? "md:border-l md:border-t-0"
                  : ""
                : `${index % 2 === 1 ? "md:border-l" : ""} ${index > 1 ? "md:border-t" : "md:border-t-0"} ${
                    index > 0 ? "lg:border-l lg:border-t-0" : ""
                  }`
            }`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold leading-6 text-ink">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-cyan" aria-hidden="true" />
              {step}
            </p>
          </li>
        ))}
      </ol>
      <p className="border-t border-line px-5 py-3 text-sm text-muted">
        {note} These diagrams are illustrative.
      </p>
    </div>
  );
}
