export const SITE_URL = "https://myai.team";
export const SITE_NAME = "MyAI Team";
export const CONTACT_EMAIL = "info@myai.team";
export const ABN = "22 358 833 169";

export const BOOK_CALL_HREF = "/contact?intent=call";

export const ACCOUNTING_BOOK_SUBJECT = "Book a call [LP]";

export const NAV_LINKS = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/#results", label: "Results" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const CLIENT_LOGOS = [
  {
    src: "/images/vic-deeca.png",
    alt: "Victoria State Government — Energy, Environment and Climate Action",
    width: 1024,
    height: 262,
  },
  {
    src: "/images/faradaywest.png",
    alt: "FaradayWest",
    width: 600,
    height: 166,
  },
  {
    src: "/images/plouto.png",
    alt: "Plouto Advisory Group",
    width: 400,
    height: 146,
    multiply: true,
  },
  {
    src: "/images/toorak-law.png",
    alt: "Toorak Law — Barristers & Solicitors",
    width: 527,
    height: 149,
  },
] as const;

export const DATA_HANDLING_PLACEHOLDER =
  "[TBC: Peter's plain client data-handling statement — confirm before live launch]";

export const DATA_HANDLING_DRAFT_TAG = "[TBC — pending data-handling statement]";

export const WORKFLOW_OPTIONS = [
  "Invoice entry & chasing",
  "Client document assembly",
  "Weekly reporting",
  "Email triage & follow-up",
] as const;

export const SOLUTION_COMPARTMENTS = [
  {
    eyebrow: "Accounting",
    title: "Accounting & Bookkeeping",
    summary:
      "Invoice entry, document chasing, and recurring practice admin automated around your existing tools.",
    href: "/accounting",
    cta: "Explore accounting solutions →",
  },
  {
    eyebrow: "Legal",
    title: "Boutique Law Firms",
    summary:
      "Standard document assembly, compliance checks, and partner sign-off without extra admin staff.",
    href: "/legal",
    cta: "Explore legal solutions →",
  },
  {
    eyebrow: "Operations",
    title: "Operations & Reporting",
    summary:
      "Scheduled reporting, spreadsheet handoffs, and inbox triage for mid-sized teams.",
    href: "/operations",
    cta: "Explore operations solutions →",
  },
] as const;

export const SOLUTION_INDEX = [
  ...SOLUTION_COMPARTMENTS,
  {
    eyebrow: "Public sector",
    title: "Public Sector Agencies (by request)",
    summary:
      "Available on request for Victorian agencies. Reporting extracts and a drafted summary, ready for an officer to review.",
    href: "/public-sector",
    cta: "See public sector solutions →",
  },
  {
    eyebrow: "Advisory",
    title: "Mortgage & Advisory",
    summary:
      "Client facts gathered once, then prepared for the adviser to review before a pack is sent.",
    href: "/contact?sector=Mortgage%20%26%20advisory",
    cta: "Ask about mortgage and advisory →",
  },
] as const;

export function accountingBookMailto(sourceTag?: string | null) {
  const tag = sourceTag?.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24);
  const subject = tag
    ? `Book a call [LP-${tag}]`
    : ACCOUNTING_BOOK_SUBJECT;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export function estimateContactHref(input: {
  workflow: string;
  people: number;
  hours: number;
  sector?: string;
}) {
  const params = new URLSearchParams({
    intent: "estimate",
    workflow: input.workflow,
    people: String(input.people),
    hours: String(input.hours),
  });
  if (input.sector) params.set("sector", input.sector);
  return `/contact?${params.toString()}`;
}

export type CheckAnswers = {
  sector: string;
  bottleneck: string;
  people: string;
  hours: string;
  exceptions: string;
  tools: string[];
  outcome: string;
};

export function sectorPageHref(sector: string) {
  if (sector === "Accounting or bookkeeping") return "/accounting";
  if (sector === "Boutique law firm") return "/legal";
  if (sector === "Operations & reporting") return "/operations";
  if (sector === "Public sector agency") return "/public-sector";
  return "/services";
}

export function sectorPageLabel(sector: string) {
  if (sector === "Accounting or bookkeeping") return "See accounting solutions →";
  if (sector === "Boutique law firm") return "See legal solutions →";
  if (sector === "Operations & reporting") return "See operations solutions →";
  if (sector === "Public sector agency") return "See public sector solutions →";
  return "See services →";
}

export function checkContactHref(answers: CheckAnswers) {
  const params = new URLSearchParams({
    intent: "check",
    sector: answers.sector,
    bottleneck: answers.bottleneck,
    people: answers.people,
    hours: answers.hours,
    exceptions: answers.exceptions,
    tools: answers.tools.join(", "),
    outcome: answers.outcome,
  });
  return `/contact?${params.toString()}`;
}
