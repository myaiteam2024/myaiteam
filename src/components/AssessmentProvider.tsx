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
import { ReadinessCheck } from "@/components/ReadinessCheck";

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
          className="fixed inset-0 z-[70] flex items-stretch justify-center bg-[#0a0a0a]/70 p-0 sm:items-center sm:p-6"
          onClick={closeAssessment}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-white sm:h-[min(92vh,820px)] sm:border sm:border-line"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
              <div>
                <h2 id={titleId} className="text-base font-semibold text-ink">
                  7-question check
                </h2>
                <p className="mt-1 hidden text-sm text-body sm:block">
                  Seven questions about the workflow that is taking the week.
                  Answers stay in this browser until you send them.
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
            <ReadinessCheck onClose={closeAssessment} />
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
