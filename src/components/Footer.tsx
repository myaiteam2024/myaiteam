import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { ABN, CONTACT_EMAIL, NAV_LINKS, SOLUTION_INDEX } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-jet text-white">
      <div className="container-site grid gap-8 py-8 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:gap-10 md:py-12">
        <div>
          <BrandLogo className="h-14 w-auto md:h-16" />
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/75 md:mt-4">
            Melbourne AI and automation consultancy for mid-sized Australian
            businesses. Solutions are organised by sector.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-white">Navigate</p>
          <ul className="mt-3 space-y-2 md:mt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/75 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-white">Solutions</p>
          <ul className="mt-3 space-y-2 md:mt-4">
            {SOLUTION_INDEX.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/75 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75 md:mt-4">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>Melbourne, Victoria, Australia</li>
            <li>ABN {ABN}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="container-site py-4 text-sm text-white/65">
          © 2026 MyAI Team
        </div>
      </div>
    </footer>
  );
}
