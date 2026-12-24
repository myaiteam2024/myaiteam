"use client";

import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { AssessmentButton } from "@/components/AssessmentProvider";
import { BrandLogo } from "@/components/BrandLogo";
import { BOOK_CALL_HREF, NAV_LINKS } from "@/lib/site";

const ANNOUNCEMENT_KEY = "myai-announcement-dismissed";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [announceDismissed, setAnnounceDismissed] = useState(false);
  const storedDismissed = useSyncExternalStore(
    () => () => {},
    () => window.localStorage.getItem(ANNOUNCEMENT_KEY) === "1",
    () => false,
  );
  const announceOpen = !announceDismissed && !storedDismissed;
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function dismissAnnouncement() {
    setAnnounceDismissed(true);
    window.localStorage.setItem(ANNOUNCEMENT_KEY, "1");
  }

  return (
    <>
      {announceOpen ? (
        <div className="bg-jet text-white">
          <div className="container-site flex items-center justify-between gap-3 py-2">
            <AssessmentButton className="text-left text-sm font-medium text-white hover:underline">
              AI automation for Australian businesses · Free 7-question AI check{" "}
              <span className="text-cyan-bright">→</span>
            </AssessmentButton>
            <button
              type="button"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-white hover:bg-white/10"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
            >
              ×
            </button>
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-site flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
            <BrandLogo tone="ink" priority className="h-[50px] w-auto" />
            <span className="sr-only">MyAI Team home</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-body hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <AssessmentButton className="text-sm font-medium text-ink hover:underline">
              7-question check
            </AssessmentButton>
            <Link href={BOOK_CALL_HREF} className="btn btn-ink min-h-10 px-4">
              Book a 15-min call
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </span>
          </button>
        </div>

        {menuOpen ? (
          <div id={menuId} className="border-t border-line bg-white lg:hidden">
            <nav className="container-site flex flex-col py-3" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-1 py-3 text-base font-medium text-ink"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-lg gap-2">
          <AssessmentButton className="btn btn-outline flex-1">
            7-question check
          </AssessmentButton>
          <Link href={BOOK_CALL_HREF} className="btn btn-ink flex-1">
            Book a call
          </Link>
        </div>
      </div>
    </>
  );
}
