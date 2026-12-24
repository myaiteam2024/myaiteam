import Link from "next/link";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/#solutions" className="hover:text-ink">
            Solutions
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-ink">{current}</li>
      </ol>
    </nav>
  );
}
