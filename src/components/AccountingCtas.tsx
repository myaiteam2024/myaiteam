"use client";

import { useSyncExternalStore } from "react";
import { accountingBookMailto } from "@/lib/site";

function subscribe() {
  return () => {};
}

function getSourceTag() {
  const params = new URLSearchParams(window.location.search);
  return params.get("src") || params.get("utm_source");
}

function getClientHref() {
  return accountingBookMailto(getSourceTag());
}

function getServerHref() {
  return accountingBookMailto();
}

export function AccountingCtas({
  primaryLabel = "Book a call",
}: {
  primaryLabel?: string;
}) {
  const href = useSyncExternalStore(subscribe, getClientHref, getServerHref);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <a href={href} className="btn btn-ink">
        {primaryLabel}
      </a>
      <a href="/contact?intent=call" className="btn btn-outline">
        Send an enquiry
      </a>
    </div>
  );
}
