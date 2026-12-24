import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page not found | MyAI Team",
  description: "That page is not on the MyAI Team site. Return home to continue.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="bg-white py-24">
      <div className="container-site max-w-2xl">
        <p className="kicker">Page not found</p>
        <h1 className="display mt-4 text-5xl">That page is not here.</h1>
        <p className="mt-4 text-lg leading-8 text-body">
          The link may be out of date. Head back to the home page, or book a call
          if you were trying to reach us.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-ink">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
