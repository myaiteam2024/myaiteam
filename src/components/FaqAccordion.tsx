"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: { q: string; a: string; draft?: boolean; draftNote?: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-y border-line">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <article key={item.q} className="border-b border-line last:border-b-0">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="text-base font-semibold text-ink">{item.q}</span>
              <span className="font-display text-lg font-bold text-cyan">{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? (
              <div className="pb-5">
                {item.draft ? (
                  <p className="draft-note mb-3">
                    {item.draftNote ?? "[TBC — pending data-handling statement]"}
                  </p>
                ) : null}
                <p className="text-sm leading-7 text-body">{item.a}</p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
