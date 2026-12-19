/**
 * JSON-LD structured data for SEO (FinancialService, Organization, WebSite, Service)
 */
export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["FinancialService", "Organization"],
        "@id": "https://haruna.nl/#organization",
        name: "Haruna",
        legalName: "Haruna B.V.",
        description:
          "Onafhankelijk online financieel advies over hypotheken, pensioen, financieringen en verzekeringen voor particulieren en ondernemers in Nederland.",
        url: "https://haruna.nl",
        telephone: "+31786849331",
        email: "contact@haruna.nl",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Perengaarde 57",
          postalCode: "3344 PR",
          addressLocality: "Hendrik-Ido-Ambacht",
          addressCountry: "NL",
        },
        areaServed: {
          "@type": "Country",
          name: "Netherlands",
        },
        identifier: [
          { "@type": "PropertyValue", name: "AFM", value: "12017699" },
          { "@type": "PropertyValue", name: "SEH", value: "18934" },
          { "@type": "PropertyValue", name: "KvK", value: "24425182" },
        ],
        priceRange: "€€",
      },
      {
        "@type": "WebSite",
        "@id": "https://haruna.nl/#website",
        url: "https://haruna.nl",
        name: "Haruna – Online financieel advies",
        publisher: { "@id": "https://haruna.nl/#organization" },
        inLanguage: "nl-NL",
      },
      {
        "@type": "Service",
        "@id": "https://haruna.nl/hypotheken#service",
        name: "Online hypotheekadvies",
        serviceType: "Hypotheekadvies",
        provider: { "@id": "https://haruna.nl/#organization" },
        areaServed: { "@type": "Country", name: "Netherlands" },
        url: "https://haruna.nl/hypotheken",
      },
      {
        "@type": "Service",
        "@id": "https://haruna.nl/pensioen#service",
        name: "Persoonlijk pensioenadvies",
        serviceType: "Pensioenadvies",
        provider: { "@id": "https://haruna.nl/#organization" },
        areaServed: { "@type": "Country", name: "Netherlands" },
        url: "https://haruna.nl/pensioen",
      },
      {
        "@type": "Service",
        "@id": "https://haruna.nl/financiering#service",
        name: "Zakelijke financiering",
        serviceType: "Financieringsadvies",
        provider: { "@id": "https://haruna.nl/#organization" },
        areaServed: { "@type": "Country", name: "Netherlands" },
        url: "https://haruna.nl/financiering",
      },
      {
        "@type": "Service",
        "@id": "https://haruna.nl/verzekeringen#service",
        name: "Verzekeringsadvies",
        serviceType: "Verzekeringsadvies",
        provider: { "@id": "https://haruna.nl/#organization" },
        areaServed: { "@type": "Country", name: "Netherlands" },
        url: "https://haruna.nl/verzekeringen",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
