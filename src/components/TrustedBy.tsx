import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/site";

export function TrustedBy() {
  return (
    <section className="border-b border-line bg-white py-8" aria-labelledby="trusted-heading">
      <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <h2
          id="trusted-heading"
          className="kicker shrink-0 text-faint"
        >
          Teams we&apos;ve worked with
        </h2>
        <ul className="grid flex-1 grid-cols-2 items-center gap-6 lg:grid-cols-4">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.src} className="flex min-h-16 items-center justify-center bg-white px-2">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={`logo-muted h-12 w-auto max-w-full object-contain ${
                  "multiply" in logo && logo.multiply ? "logo-multiply" : ""
                }`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
