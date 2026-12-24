"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { QNA_URL } from "@/lib/site";

type AssessmentContextValue = {
  open: boolean;
  openAssessment: () => void;
  closeAssessment: () => void;
};

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function useAssessment() {
  const value = useContext(AssessmentContext);
  if (!value) {
    throw new Error("useAssessment must be used within AssessmentProvider");
  }
  return value;
}

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const openAssessment = useCallback(() => {
    lastTrigger.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const closeAssessment = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    const trigger = lastTrigger.current;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  const value = useMemo(
    () => ({ open, openAssessment, closeAssessment }),
    [open, openAssessment, closeAssessment],
  );

  return (
    <AssessmentContext.Provider value={value}>
      {children}
      {open ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#0a0a0a]/70 p-3 sm:items-center sm:p-6"
          onClick={closeAssessment}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex h-[min(92vh,820px)] w-full max-w-3xl flex-col overflow-hidden border border-line bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
              <div>
                <h2 id={titleId} className="text-base font-semibold text-ink">
                  AI Needs Assessment
                </h2>
                <p className="mt-1 text-sm text-body">
                  Seven questions. If the assessment does not load here, open it
                  in a new tab.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="btn btn-outline min-h-10 px-3"
                onClick={closeAssessment}
              >
                Close
              </button>
            </div>
            <iframe
              title="AI Needs Assessment from MyAI Team"
              src={QNA_URL}
              className="min-h-0 w-full flex-1 border-0 bg-white"
            />
            <div className="border-t border-line px-4 py-3 text-sm text-body sm:px-5">
              Prefer a full page?{" "}
              <a
                href={QNA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan underline-offset-2 hover:underline"
              >
                Open the assessment directly
              </a>
              .
            </div>
          </div>
        </div>
      ) : null}
    </AssessmentContext.Provider>
  );
}

export function AssessmentButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { openAssessment } = useAssessment();
  return (
    <button type="button" className={className} onClick={openAssessment}>
      {children}
    </button>
  );
}
