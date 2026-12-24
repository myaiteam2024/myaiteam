"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT_EMAIL } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  company: string;
  focus: string;
  workflow: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function readPrefill(params: URLSearchParams): Fields {
  const intent = params.get("intent");
  const workflow = params.get("workflow");
  const people = params.get("people");
  const hours = params.get("hours");
  const sector = params.get("sector");
  const bottleneck = params.get("bottleneck");
  const exceptions = params.get("exceptions");
  const tools = params.get("tools");
  const outcome = params.get("outcome");

  const sectorLower = sector?.toLowerCase() ?? "";
  let focus = "";
  if (sectorLower.includes("boutique law")) focus = "Boutique law";
  else if (sectorLower.includes("public")) focus = "Other/public sector";
  else if (sectorLower.includes("operations")) focus = "Operations & reporting";
  else if (workflow?.toLowerCase().includes("invoice") || sectorLower.includes("account")) {
    focus = "Accounting/bookkeeping";
  } else if (sector) {
    focus = "Other/public sector";
  }

  const parts: string[] = [];
  if (intent === "call") parts.push("I would like to book a 15-minute call.");
  if (intent === "estimate") parts.push("I would like to send this hours estimate and book a call.");
  if (intent === "check") {
    parts.push("I completed the 7-question check and would like to book a call.");
    if (sector) parts.push(`Sector: ${sector}`);
    if (bottleneck) parts.push(`Main manual bottleneck: ${bottleneck}`);
    if (people) parts.push(`Team members touching this workflow: ${people}`);
    if (hours) parts.push(`Rough team hours per week: ${hours}`);
    if (exceptions) parts.push(`Exceptions and judgement calls: ${exceptions}`);
    if (tools) parts.push(`Tools: ${tools}`);
    if (outcome) parts.push(`Priority outcome: ${outcome}`);
  } else {
    if (workflow) parts.push(`Workflow: ${workflow}`);
    if (people) parts.push(`Team members doing it: ${people}`);
    if (hours) parts.push(`Hours per person per week: ${hours}`);
    if (people && hours) {
      const weekly = Number(people) * Number(hours);
      if (Number.isFinite(weekly)) {
        parts.push(`Weekly team hours on this task: ${weekly}`);
      }
    }
    if (sector) parts.push(`Sector: ${sector}`);
  }

  return {
    name: "",
    email: "",
    company: "",
    focus,
    workflow: parts.join("\n"),
  };
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!fields.email.trim()) {
    errors.email = "Enter your work email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid work email.";
  }
  if (!fields.company.trim()) errors.company = "Enter your firm or company.";
  if (!fields.focus) errors.focus = "Choose a focus area.";
  if (!fields.workflow.trim()) {
    errors.workflow = "Tell us which workflow is eating the week.";
  } else if (fields.workflow.trim().length < 12) {
    errors.workflow = "Add a little more detail so we can reply usefully.";
  }
  return errors;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const prefill = useMemo(
    () => readPrefill(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );
  const [fields, setFields] = useState<Fields | null>(null);
  const current = fields ?? prefill;
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState<"summary" | "email" | null>(null);

  const mailtoHref = useMemo(() => {
    if (!summary) return `mailto:${CONTACT_EMAIL}`;
    const subject = encodeURIComponent("Enquiry from myai.team");
    const body = encodeURIComponent(summary);
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [summary]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields({ ...current, [key]: value });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(current);
    setErrors(nextErrors);
    setCopied(null);

    if (Object.keys(nextErrors).length > 0) {
      setSummary(null);
      return;
    }

    setSummary(
      [
        `Name: ${current.name.trim()}`,
        `Work email: ${current.email.trim()}`,
        `Firm / company: ${current.company.trim()}`,
        `Focus area: ${current.focus}`,
        `Workflow: ${current.workflow.trim()}`,
      ].join("\n"),
    );
  }

  async function copyText(value: string, kind: "summary" | "email") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="card p-6 sm:p-8">
      <form className="grid gap-5" onSubmit={onSubmit} noValidate>
        <Field id="name" label="Name" value={current.name} error={errors.name} onChange={(value) => update("name", value)} autoComplete="name" />
        <Field id="email" label="Work email" type="email" value={current.email} error={errors.email} onChange={(value) => update("email", value)} autoComplete="email" />
        <Field id="company" label="Firm / company" value={current.company} error={errors.company} onChange={(value) => update("company", value)} autoComplete="organization" />

        <div>
          <label htmlFor="focus" className="mb-2 block text-sm font-semibold text-ink">
            Focus area
          </label>
          <select
            id="focus"
            value={current.focus}
            onChange={(event) => update("focus", event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.focus)}
          >
            <option value="">Select one</option>
            <option value="Accounting/bookkeeping">Accounting/bookkeeping</option>
            <option value="Boutique law">Boutique law</option>
            <option value="Operations & reporting">Operations & reporting</option>
            <option value="Other/public sector">Other/public sector</option>
          </select>
          {errors.focus ? <p className="mt-1 text-sm text-red-700">{errors.focus}</p> : null}
        </div>

        <div>
          <label htmlFor="workflow" className="mb-2 block text-sm font-semibold text-ink">
            What workflow is eating your week?
          </label>
          <textarea
            id="workflow"
            rows={10}
            value={current.workflow}
            onChange={(event) => update("workflow", event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.workflow)}
          />
          {errors.workflow ? <p className="mt-1 text-sm text-red-700">{errors.workflow}</p> : null}
        </div>

        <button type="submit" className="btn btn-ink w-full sm:w-auto">
          Prepare enquiry
        </button>
      </form>

      {summary ? (
        <div className="mt-6 border border-line bg-tint p-4" role="status">
          <p className="font-semibold text-ink">Your enquiry is ready to send</p>
          <p className="mt-2 text-sm leading-6 text-body">
            This preview does not send email from the server. Copy the summary or
            open it in your email app. Direct delivery will be configured before
            the site goes live.
          </p>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-line bg-white p-3 text-sm text-ink">
            {summary}
          </pre>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a href={mailtoHref} className="btn btn-ink">
              Open in email app
            </a>
            <button type="button" className="btn btn-outline" onClick={() => copyText(summary, "summary")}>
              Copy summary
            </button>
            <button type="button" className="btn btn-outline" onClick={() => copyText(CONTACT_EMAIL, "email")}>
              Copy email address
            </button>
          </div>
          {copied ? (
            <p className="mt-3 text-sm text-ink">
              {copied === "email" ? "Email address copied." : "Summary copied."}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="field"
        aria-invalid={Boolean(error)}
      />
      {error ? <p className="mt-1 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
