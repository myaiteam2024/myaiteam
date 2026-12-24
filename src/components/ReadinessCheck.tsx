"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  KeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  checkContactHref,
  sectorPageHref,
  sectorPageLabel,
  type CheckAnswers,
} from "@/lib/site";

const SECTORS = [
  "Accounting or bookkeeping",
  "Boutique law firm",
  "Operations & reporting",
  "Public sector agency",
  "Mortgage or advisory",
  "Other mid-sized business",
] as const;

const BOTTLENECKS = [
  "Invoice entry & reconciliation",
  "Document drafting & compliance checks",
  "Recurring reporting & spreadsheet stitch-ups",
  "Client chasing & inbox triage",
  "Legacy system data extraction",
] as const;

const TEAM_SIZES = [
  "1–2 people",
  "3–5 people",
  "6–15 people",
  "16+ people",
] as const;

const HOURS_BANDS = [
  "Under 5 hours",
  "5–10 hours",
  "10–20 hours",
  "20+ hours",
] as const;

const EXCEPTIONS = [
  "Rarely — mostly standard rules",
  "Sometimes — a few per week",
  "Often — needs review every day",
] as const;

const TOOLS = [
  "Xero",
  "Microsoft 365 / SharePoint",
  "Practice or case management software",
  "Spreadsheets & email",
  "Legacy internal database",
] as const;

const OUTCOMES = [
  "Take routine admin off the desk",
  "Faster document turnaround",
  "Cleaner reporting & fewer errors",
  "Governance & risk review first",
] as const;

const QUESTIONS = [
  {
    prompt: "Which sector best describes your organisation?",
    options: SECTORS,
    multi: false,
  },
  {
    prompt: "What is the main manual bottleneck?",
    options: BOTTLENECKS,
    multi: false,
  },
  {
    prompt: "How many team members touch this workflow?",
    options: TEAM_SIZES,
    multi: false,
  },
  {
    prompt: "Roughly how many team hours per week go into it?",
    options: HOURS_BANDS,
    multi: false,
  },
  {
    prompt: "How often do exceptions and judgement calls come up?",
    options: EXCEPTIONS,
    multi: false,
  },
  {
    prompt: "Which tools does your team run today?",
    hint: "Select at least one.",
    options: TOOLS,
    multi: true,
  },
  {
    prompt: "What is the priority outcome?",
    options: OUTCOMES,
    multi: false,
  },
] as const;

type DraftAnswers = {
  sector: string;
  bottleneck: string;
  people: string;
  hours: string;
  exceptions: string;
  tools: string[];
  outcome: string;
};

const EMPTY_ANSWERS: DraftAnswers = {
  sector: "",
  bottleneck: "",
  people: "",
  hours: "",
  exceptions: "",
  tools: [],
  outcome: "",
};

function reviewNote(exceptions: string) {
  if (exceptions === "Rarely — mostly standard rules") {
    return "Most of this workflow can follow standard rules. A person should still check anything unusual, and anything that leaves the business, before it is sent.";
  }
  if (exceptions === "Sometimes — a few per week") {
    return "Standard items can move with the usual rules. A person should review the exceptions that appear during the week.";
  }
  return "Judgement calls come up often, so a person should review the work each day. Automation can prepare the item and wait for that review.";
}

function isComplete(answers: DraftAnswers): answers is CheckAnswers {
  return Boolean(
    answers.sector &&
      answers.bottleneck &&
      answers.people &&
      answers.hours &&
      answers.exceptions &&
      answers.tools.length > 0 &&
      answers.outcome,
  );
}

export function ReadinessCheck({
  onClose,
}: {
  onClose?: () => void;
}) {
  const router = useRouter();
  const headingId = useId();
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<DraftAnswers>(EMPTY_ANSWERS);

  const showingResult = step >= QUESTIONS.length;
  const question = showingResult ? null : QUESTIONS[step];
  const selectedTools = answers.tools;

  const currentValue = useMemo(() => {
    if (step === 0) return answers.sector;
    if (step === 1) return answers.bottleneck;
    if (step === 2) return answers.people;
    if (step === 3) return answers.hours;
    if (step === 4) return answers.exceptions;
    if (step === 6) return answers.outcome;
    return "";
  }, [answers, step]);

  useEffect(() => {
    if (showingResult) return;
    const selectedIndex = question?.multi
      ? 0
      : Math.max(
          0,
          question?.options.findIndex((option) => option === currentValue) ?? 0,
        );
    optionRefs.current[selectedIndex]?.focus();
  }, [currentValue, question, showingResult, step]);

  function setSingleAnswer(value: string) {
    setAnswers((current) => {
      if (step === 0) return { ...current, sector: value };
      if (step === 1) return { ...current, bottleneck: value };
      if (step === 2) return { ...current, people: value };
      if (step === 3) return { ...current, hours: value };
      if (step === 4) return { ...current, exceptions: value };
      return { ...current, outcome: value };
    });
  }

  function toggleTool(tool: string) {
    setAnswers((current) => {
      const selected = current.tools.includes(tool)
        ? current.tools.filter((item) => item !== tool)
        : [...current.tools, tool];
      return { ...current, tools: selected };
    });
  }

  function goNext() {
    if (!question) return;
    if (question.multi) {
      if (selectedTools.length === 0) return;
    } else if (!currentValue) {
      return;
    }
    setStep((current) => current + 1);
  }

  function goBack() {
    setStep((current) => Math.max(0, current - 1));
  }

  function startOver() {
    setAnswers(EMPTY_ANSWERS);
    setStep(0);
  }

  function sendAnswers() {
    if (!isComplete(answers)) return;
    onClose?.();
    router.push(checkContactHref(answers));
  }

  function onOptionKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    optionCount: number,
  ) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = (index + 1) % optionCount;
      optionRefs.current[next]?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = (index - 1 + optionCount) % optionCount;
      optionRefs.current[next]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      optionRefs.current[optionCount - 1]?.focus();
    }
  }

  if (showingResult && isComplete(answers)) {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          <p className="kicker">Your answers</p>
          <h3 id={headingId} className="display mt-2 text-xl text-ink sm:text-3xl">
            A plain summary of this workflow
          </h3>
          <p className="mt-2 text-sm leading-6 text-body">
            This check records what you told us. It is not a score, quote, or
            guarantee.
          </p>

          <dl className="mt-3 divide-y divide-line border border-line sm:mt-4">
            {[
              ["Sector", answers.sector],
              ["Main manual bottleneck", answers.bottleneck],
              ["Team members touching this workflow", answers.people],
              ["Rough team hours per week", answers.hours],
              ["Exceptions and judgement calls", answers.exceptions],
              ["Tools your team runs today", answers.tools.join(", ")],
              ["Priority outcome", answers.outcome],
            ].map(([label, value]) => (
              <div key={label} className="px-3 py-1.5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-4 sm:px-4 sm:py-2">
                <dt className="text-xs font-semibold text-ink sm:text-sm">{label}</dt>
                <dd className="text-sm leading-5 text-body sm:leading-6">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 border border-line bg-tint p-3 sm:p-4">
            <p className="text-sm font-semibold text-ink">Where human review sits</p>
            <p className="mt-2 text-sm leading-6 text-body">
              {reviewNote(answers.exceptions)}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line px-4 py-3 sm:px-5">
          <button type="button" className="btn btn-ink w-full" onClick={sendAnswers}>
            Send these answers & book a call →
          </button>
          <Link
            href={sectorPageHref(answers.sector)}
            className="btn btn-outline w-full"
            onClick={onClose}
          >
            {sectorPageLabel(answers.sector)}
          </Link>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              className="min-h-10 pl-12 text-sm font-semibold text-ink underline-offset-2 hover:underline sm:min-h-0 sm:pl-0"
              onClick={goBack}
            >
              Back
            </button>
            <button
              type="button"
              className="text-sm font-semibold text-ink underline-offset-2 hover:underline"
              onClick={startOver}
            >
              Start over
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  const progress = ((step + 1) / QUESTIONS.length) * 100;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">
            Question {step + 1} of {QUESTIONS.length}
          </p>
          <button
            type="button"
            className="text-sm font-semibold text-ink underline-offset-2 hover:underline disabled:text-faint disabled:no-underline"
            onClick={goBack}
            disabled={step === 0}
          >
            Back
          </button>
        </div>
        <div
          className="mt-3 h-1.5 w-full bg-tint"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={QUESTIONS.length}
          aria-valuenow={step + 1}
          aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}
        >
          <div className="h-full bg-cyan" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5">
        <h3 id={headingId} className="text-xl font-semibold text-ink">
          {question.prompt}
        </h3>
        {"hint" in question && question.hint ? (
          <p className="mt-2 text-sm text-body">{question.hint}</p>
        ) : null}

        <div
          className="mt-5 grid gap-2"
          role={question.multi ? "group" : "radiogroup"}
          aria-labelledby={headingId}
        >
          {question.options.map((option, index) => {
            const selected = question.multi
              ? selectedTools.includes(option)
              : currentValue === option;
            const firstSelected = question.multi
              ? question.options.findIndex((item) => selectedTools.includes(item))
              : question.options.findIndex((item) => item === currentValue);
            const tabStop = firstSelected >= 0 ? firstSelected : 0;
            return (
              <button
                key={option}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                role={question.multi ? "checkbox" : "radio"}
                aria-checked={selected}
                tabIndex={index === tabStop ? 0 : -1}
                className={`border px-4 py-3 text-left text-sm font-semibold ${
                  selected
                    ? "border-jet bg-jet text-white"
                    : "border-line bg-white text-ink hover:border-ink"
                }`}
                onClick={() => {
                  if (question.multi) {
                    toggleTool(option);
                    return;
                  }
                  setSingleAnswer(option);
                  setStep((current) => current + 1);
                }}
                onKeyDown={(event) => {
                  onOptionKeyDown(event, index, question.options.length);
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (question.multi) {
                      toggleTool(option);
                    } else {
                      setSingleAnswer(option);
                      setStep((current) => current + 1);
                    }
                  }
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {question.multi ? (
        <div className="border-t border-line px-4 py-4 sm:px-5">
          <button
            type="button"
            className="btn btn-ink w-full disabled:cursor-not-allowed disabled:opacity-50"
            onClick={goNext}
            disabled={selectedTools.length === 0}
          >
            Continue
          </button>
        </div>
      ) : null}
    </div>
  );
}
