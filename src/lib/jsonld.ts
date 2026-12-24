import { ABN, CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
      taxID: ABN,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Melbourne",
        addressRegion: "VIC",
        addressCountry: "AU",
      },
      founder: {
        "@type": "Person",
        name: "Peter Stefanidis",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-AU",
    },
    {
      "@type": "Service",
      name: "AI Workflow Audit",
      serviceType: "Workflow audit",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Victoria, Australia",
      },
      description:
        "Map bottlenecks, rank quick wins, and receive a scoped plan before a larger build. The report is yours to keep.",
    },
    {
      "@type": "Service",
      name: "Automation Build",
      serviceType: "Workflow automation",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "Australia",
      },
      description:
        "Standard automation for one defined repetitive workflow, or a custom agent for high-volume or judgement-heavy workflows with human approval.",
    },
    {
      "@type": "Service",
      name: "Care and Ongoing Support",
      serviceType: "Managed automation support",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "Australia",
      },
      description:
        "Monitoring, tuning, and updates as connected tools change after go-live.",
    },
  ],
};
