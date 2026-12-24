import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { AssessmentProvider } from "@/components/AssessmentProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { jsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MyAI Team | AI automation for mid-sized Australian businesses",
  description:
    "MyAI Team audits workflows and builds practical AI automation for mid-sized Australian businesses, with a compartment for each sector.",
  applicationName: SITE_NAME,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${archivo.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <meta property="og:title" content="MyAI Team" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/og.jpg" />
      </head>
      <body className="flex min-h-full flex-col bg-canvas pb-28 text-ink md:pb-0">
        <AssessmentProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </AssessmentProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
