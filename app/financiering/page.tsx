import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import Footer from "../components/Footer";

const TITLE = "Financieringsadvies | Particulier & Zakelijk | Haruna";
const DESCRIPTION =
  "Onafhankelijk financieringsadvies voor particulieren en ondernemers. Van verbouwing en autofinanciering tot zakelijke financiering. Neem vrijblijvend contact op.";
const PAGE_URL = "https://haruna.nl/financiering";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    locale: "nl_NL",
  },
};

const primaryClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-6 py-3.5 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]";
const secondaryClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] px-6 py-3.5 hover:bg-nbg-primary hover:text-white transition-colors";
const textLinkClass = "text-nbg-green font-medium hover:underline";

const OVERVIEW_ITEMS = [
  "Verbouwing, keuken of badkamer",
  "Auto financieren of leasen",
  "Extra financiële ruimte",
  "Een onderneming starten",
  "Een bedrijfspand financieren",
  "Bedrijfsauto of zakelijke lease",
  "Rekening-courantfinanciering",
  "Bestaande financieringslasten",
];

const PRIVATE_SERVICES = [
  {
    title: "Verbouwing van uw woning financieren",
    paragraphs: [
      "Een nieuwe keuken, badkamer of verduurzaming van uw woning vraagt om een passende financiering.",
      "Wij kijken naar uw financiële situatie, beschikbare middelen en de mogelijkheden om uw verbouwing verantwoord te financieren.",
    ],
    cta: "Bespreek uw verbouwingsplannen",
    plek: "financiering-verbouwing",
  },
  {
    title: "Auto financieren of leasen",
    paragraphs: [
      "Wilt u een auto kopen, financieren of gebruikmaken van private lease? De kosten, looptijd en financiële verplichtingen verschillen per mogelijkheid.",
      "Wij adviseren u over de mogelijkheden die aansluiten bij uw budget en maandlasten.",
    ],
    cta: "Vraag advies over autofinanciering",
    plek: "financiering-auto",
  },
  {
    title: "Extra financiële ruimte",
    paragraphs: [
      "Heeft u extra financiële middelen nodig voor een grotere aankoop of andere persoonlijke uitgaven?",
      "Wij helpen u inzicht te krijgen in de beschikbare financieringsmogelijkheden, de bijbehorende kosten en wat verantwoord is binnen uw financiële situatie.",
    ],
    cta: "Bespreek uw financieringsmogelijkheden",
    plek: "financiering-ruimte",
  },
];

const BUSINESS_SERVICES = [
  {
    title: "Een eigen bedrijf starten",
    paragraphs: [
      "Wilt u een onderneming starten en heeft u financiering nodig voor uw eerste investeringen?",
      "Wij denken met u mee over uw financieringsbehoefte, beschikbare middelen en de financiële aandachtspunten bij het opstarten van uw bedrijf.",
    ],
    cta: "Bespreek uw bedrijfsplannen",
    plek: "financiering-starten",
  },
  {
    title: "Een bedrijfspand financieren",
    paragraphs: [
      "Wilt u zakelijk onroerend goed aanschaffen of uw bestaande bedrijfspand uitbreiden?",
      "Wij kijken samen met u naar de financieringsmogelijkheden, benodigde investering en financiële gevolgen voor uw onderneming.",
    ],
    cta: "Vraag advies over bedrijfsfinanciering",
    plek: "financiering-pand",
  },
  {
    title: "Bedrijfsauto financieren of leasen",
    paragraphs: [
      "Een bedrijfsauto aanschaffen, financieren of leasen? Financial lease en operational lease hebben verschillende kenmerken en financiële gevolgen.",
      "Wij helpen u de mogelijkheden te vergelijken en inzicht te krijgen in welke financieringsvorm bij uw onderneming past.",
    ],
    cta: "Bespreek uw zakelijke lease",
    plek: "financiering-bedrijfsauto",
  },
  {
    title: "Rekening-courantfinanciering",
    paragraphs: [
      "Heeft uw onderneming behoefte aan extra financiële ruimte voor lopende zakelijke uitgaven?",
      "Wij denken met u mee over uw rekening-courantbehoefte en passende financieringsmogelijkheden, rekening houdend met uw inkomsten, uitgaven en financiële verplichtingen.",
    ],
    cta: "Bespreek uw financieringsbehoefte",
    plek: "financiering-rekening-courant",
  },
  {
    title: "Hoge zakelijke financieringslasten",
    paragraphs: [
      "Zijn uw zakelijke financieringslasten gestegen of heeft uw bank de renteopslag aangepast?",
      "Wij helpen u inzicht te krijgen in uw bestaande financiering, de bijbehorende voorwaarden en mogelijke oplossingen voor uw financiële situatie.",
    ],
    cta: "Bespreek uw financieringslasten",
    plek: "financiering-lasten",
  },
  {
    title: "Zakelijke financiering en uw hypotheek",
    paragraphs: [
      "Heeft u een zakelijke lening of leaseauto en wilt u privé een woning kopen? Zakelijke financiële verplichtingen kunnen invloed hebben op uw hypotheekmogelijkheden.",
      "Wij kijken naar de samenhang tussen uw zakelijke financiering, ondernemersinkomen en persoonlijke financiële situatie.",
    ],
    cta: "Bespreek uw financiering en hypotheek",
    plek: "financiering-zakelijk-hypotheek",
  },
];

const RENOVATION_OPTIONS = [
  "Uw beschikbare spaargeld gebruiken",
  "Een persoonlijke lening afsluiten",
  "Uw bestaande hypotheek verhogen",
  "Eventuele overwaarde van uw woning benutten",
];

const ATTENTION_POINTS = [
  "Uw inkomen of zakelijke financiële situatie",
  "Het benodigde financieringsbedrag",
  "Uw bestaande financiële verplichtingen",
  "De rente en totale financieringskosten",
  "De looptijd en maandelijkse lasten",
  "De voorwaarden voor aflossing",
  "Uw huidige en toekomstige financiële ruimte",
];

const STEPS = [
  {
    title: "Vrijblijvend kennismakingsgesprek",
    text: "Wij bespreken uw financieringsvraag, plannen en persoonlijke of zakelijke situatie.",
  },
  {
    title: "Uw financiële mogelijkheden",
    text: "Samen brengen wij uw financieringsbehoefte, beschikbare middelen en bestaande financiële verplichtingen in kaart.",
  },
  {
    title: "Persoonlijk advies",
    text: "Wij bespreken de financieringsmogelijkheden, aandachtspunten en mogelijke vervolgstappen die aansluiten bij uw situatie.",
  },
];

const ADVISOR_POINTS = [
  "Onafhankelijk financieel advies",
  "SEH Erkend Financieel Adviseur",
  "Financiële dienstverlening onder AFM-vergunning",
  "Persoonlijk advies via videobellen",
];

const GUIDES = [
  {
    title: "Zakelijke financiering",
    text: "Ontdek welke financieringsvormen er zijn voor ondernemers en waar financiers naar kijken bij het beoordelen van een financieringsaanvraag.",
    href: "/nieuws/zakelijke-financiering",
    cta: "Lees meer →",
  },
  {
    title: "Particuliere lening",
    text: "Lees waar u op moet letten bij het afsluiten van een persoonlijke lening, waaronder rente, looptijd, maandlasten en totale kosten.",
    href: "/nieuws/particuliere-lening",
    cta: "Lees meer →",
  },
  {
    title: "Bedrijfsauto financieren of leasen",
    text: "Ontdek de verschillen tussen het aanschaffen, financieren en leasen van een bedrijfsauto en de financiële gevolgen voor uw onderneming.",
    href: "/nieuws/bedrijfsauto-financieren-leasen",
    cta: "Lees meer →",
  },
  {
    title: "Hypotheek berekenen",
    text: "Bereken een indicatief hypotheekbedrag en ontdek welke bruto maandlasten bij verschillende hypotheekbedragen horen.",
    href: "/hypotheken/hypotheek-berekenen",
    cta: "Bereken uw hypotheek →",
  },
];

const FAQS = [
  {
    question: "Wat doet een financieringsadviseur?",
    answer:
      "Een financieringsadviseur helpt u inzicht te krijgen in uw financieringsmogelijkheden, kosten, voorwaarden en financiële verplichtingen. Het advies wordt afgestemd op uw persoonlijke of zakelijke situatie.",
  },
  {
    question: "Wat is het verschil tussen particuliere en zakelijke financiering?",
    answer:
      "Particuliere financiering is bedoeld voor persoonlijke uitgaven, zoals een verbouwing of auto. Zakelijke financiering is gericht op investeringen en financiële behoeften binnen een onderneming.",
  },
  {
    question: "Kan ik geld lenen voor een nieuwe keuken?",
    answer:
      "Een nieuwe keuken kan op verschillende manieren worden gefinancierd, bijvoorbeeld met eigen geld, een persoonlijke lening of een verhoging van uw hypotheek. Welke mogelijkheid passend is, hangt af van uw financiële situatie.",
  },
  {
    question: "Hoe kan ik een nieuwe badkamer financieren?",
    answer:
      "U kunt onder andere kijken naar uw beschikbare spaargeld, een particuliere lening of mogelijkheden binnen uw bestaande hypotheek. Houd daarbij rekening met de totale kosten en toekomstige maandlasten.",
  },
  {
    question: "Heeft private lease invloed op mijn hypotheek?",
    answer:
      "Ja, de financiële verplichtingen van een private leasecontract kunnen invloed hebben op uw maximale hypotheek. De precieze gevolgen zijn afhankelijk van uw leasecontract en financiële situatie.",
  },
  {
    question: "Heeft een zakelijke leaseauto invloed op mijn hypotheek?",
    answer:
      "Zakelijke lease kan indirect invloed hebben op uw hypotheekmogelijkheden. Dit hangt onder andere af van uw ondernemingsvorm, ondernemersinkomen, leaseovereenkomst en eventuele persoonlijke verplichtingen.",
  },
  {
    question: "Kan ik een hypotheek afsluiten als ik al een lening heb?",
    answer:
      "Dat kan mogelijk, maar bestaande leningen en kredietverplichtingen kunnen uw maximale hypotheek verlagen. Een persoonlijke hypotheekberekening geeft meer inzicht in uw mogelijkheden.",
  },
  {
    question: "Wat is het verschil tussen financial lease en operational lease?",
    answer:
      "Bij financial lease ligt het economisch eigendom doorgaans bij de ondernemer. Bij operational lease blijft het eigendom doorgaans bij de leasemaatschappij en betaalt u voor het gebruik. De precieze kosten en voorwaarden verschillen per overeenkomst.",
  },
  {
    question: "Kan Haruna adviseren over de financiering van een bedrijfspand?",
    answer:
      "Ja. Haruna helpt ondernemers inzicht te krijgen in de financieringsmogelijkheden voor de aanschaf of uitbreiding van zakelijk onroerend goed.",
  },
  {
    question: "Wat kost financieringsadvies?",
    answer:
      "De kosten zijn afhankelijk van uw financieringsvraag en de dienstverlening die u nodig heeft. Tijdens het vrijblijvende kennismakingsgesprek bespreken wij uw situatie en de mogelijke vervolgstappen.",
  },
  {
    question: "Is het eerste gesprek vrijblijvend?",
    answer:
      "Ja. Tijdens het eerste kennismakingsgesprek bespreken wij uw financieringsvraag en wat Haruna voor u kan betekenen. U beslist daarna of u verder wilt.",
  },
  {
    question: "Kan ik online financieringsadvies krijgen?",
    answer:
      "Ja. Bij Haruna kunt u uw particuliere of zakelijke financieringsvraag bespreken tijdens een persoonlijk videogesprek.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://haruna.nl" },
        { "@type": "ListItem", position: 2, name: "Financiering", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Onafhankelijk financieringsadvies",
      serviceType: "Financieringsadvies",
      description: DESCRIPTION,
      provider: { "@id": "https://haruna.nl/#organization" },
      areaServed: { "@type": "Country", name: "Netherlands" },
      url: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 list-none p-0 m-0">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-nbg-blue/85 text-[16px]">
          <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0 mt-2.5" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function FinancieringPage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <main>
        <section className="bg-nbg-lighter-green pt-5 sm:pt-6 lg:pt-7 pb-10 lg:pb-12">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 text-sm text-nbg-blue/70">
              <ol className="flex flex-wrap items-center gap-2 list-none p-0 m-0">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-nbg-blue font-medium">Financiering</li>
              </ol>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-start">
              <div>
                <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">
                  Onafhankelijk · Particulier & Zakelijk
                </p>
                <h1 className="text-nbg-blue text-[1.85rem] sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] max-w-2xl">
                  Onafhankelijk financieringsadvies
                </h1>
                <p className="mt-3 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Een verbouwing financieren, een auto kopen of investeren in uw onderneming? Bij Haruna krijgt u persoonlijk
                  advies over particuliere en zakelijke financieringen, afgestemd op uw financiële situatie.
                </p>
                <p className="mt-2 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Online financieringsadvies voor particulieren en ondernemers in heel Nederland.
                </p>
                <div className="mt-5 flex flex-wrap lg:flex-nowrap gap-3">
                  <LeadButton
                    onderwerp="financiering"
                    plek="financiering-hero"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]"
                  >
                    Bespreek uw financieringsmogelijkheden
                  </LeadButton>
                </div>
                <p className="mt-2 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is vrijblijvend.</p>
                <p className="mt-4 text-nbg-primary font-semibold text-[15px] m-0">Let op! Geld lenen kost geld.</p>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <h3 className="text-nbg-blue font-bold text-lg m-0 mb-3">Waarvoor zoekt u financiering?</h3>
                <ul className="space-y-1.5 mb-5 text-nbg-blue/85 text-sm list-none p-0 m-0">
                  {OVERVIEW_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <LeadButton
                  onderwerp="financiering"
                  plek="financiering-overzicht"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 w-full hover:bg-nbg-green/90 transition-colors"
                >
                  Vraag vrijblijvend financieringsadvies aan
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {[
                "Onafhankelijk financieel advies",
                "Particulier & zakelijk",
                "Online via videobellen",
                "Duidelijkheid over kosten",
              ].map((item, index) => (
                <span key={item} className="contents">
                  {index > 0 ? <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0 hidden sm:block" aria-hidden /> : null}
                  <p className="text-[17px] m-0">{item}</p>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="particulier" className="bg-white py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Particuliere financiering</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Wilt u een grote aankoop doen, uw woning verbeteren of heeft u extra financiële ruimte nodig? Wij helpen u
                inzicht te krijgen in uw financieringsmogelijkheden en de gevolgen voor uw maandlasten.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {PRIVATE_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{service.title}</h3>
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                      {paragraph}
                    </p>
                  ))}
                  <div className="mt-auto pt-4">
                    <LeadButton onderwerp="financiering" plek={service.plek} className={`${primaryClass} w-full sm:w-auto`}>
                      {service.cta}
                    </LeadButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="zakelijk" className="bg-nbg-lighter-green py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Zakelijke financiering voor ondernemers</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Een onderneming starten, uitbreiden of investeren brengt financiële keuzes met zich mee. Bij Haruna krijgt u
                persoonlijk advies over zakelijke financieringen die aansluiten bij uw onderneming en financiële situatie.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {BUSINESS_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{service.title}</h3>
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                      {paragraph}
                    </p>
                  ))}
                  <div className="mt-auto pt-4">
                    <LeadButton
                      onderwerp="financiering"
                      plek={service.plek}
                      className={`${primaryClass} w-full min-h-[4.5rem] text-center`}
                    >
                      {service.cta}
                    </LeadButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                  Een keuken, badkamer of verbouwing financieren
                </h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Wilt u geld lenen voor een nieuwe keuken, badkamer of andere verbetering van uw woning? Dan is het belangrijk
                  om niet alleen naar het benodigde bedrag te kijken, maar ook naar de totale kosten en maandlasten.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                  Welke mogelijkheid passend is, hangt onder andere af van uw inkomen, bestaande financiële verplichtingen,
                  woningwaarde en het benodigde financieringsbedrag.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                  Bij Haruna helpen wij u inzicht te krijgen in uw mogelijkheden en de financiële gevolgen van uw keuze.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                  Wilt u onderzoeken of u uw verbouwing via uw hypotheek kunt financieren? Bekijk ook ons{" "}
                  <Link href="/hypotheken" className={textLinkClass}>
                    onafhankelijk hypotheekadvies
                  </Link>
                  .
                </p>
              </div>
              <aside className="rounded-2xl bg-nbg-lighter-green/70 p-6 sm:p-8 border border-nbg-light-gray/50 flex flex-col h-full">
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Afhankelijk van uw persoonlijke situatie kunt u verschillende mogelijkheden onderzoeken:
                </p>
                <BulletList items={RENOVATION_OPTIONS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="financiering" plek="financiering-keuken" className={`${primaryClass} w-full text-center`}>
                    Vraag advies over uw verbouwing
                  </LeadButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Welke invloed heeft een lening of leaseauto op uw hypotheek?
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Wilt u binnenkort een woning kopen en heeft u een particuliere lening, private leaseauto of zakelijke leaseauto?
                Bestaande financiële verplichtingen kunnen invloed hebben op uw hypotheekmogelijkheden.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Private lease en hypotheek</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                  De financiële verplichtingen van een private leasecontract kunnen invloed hebben op het bedrag dat u voor een
                  woning kunt lenen.
                </p>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Het is daarom verstandig om rekening te houden met uw toekomstige woonplannen voordat u een leasecontract
                  afsluit.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Zakelijke lease en hypotheek</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                  Heeft u als ondernemer een auto van de zaak of een zakelijke financial lease? Dan kan de financiering indirect
                  invloed hebben op uw hypotheekmogelijkheden, bijvoorbeeld via uw ondernemersinkomen of persoonlijke financiële
                  verplichtingen.
                </p>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  De gevolgen hangen af van uw ondernemingsvorm, leaseovereenkomst en persoonlijke financiële situatie.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Een hypotheek met een bestaande lening</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                  Ook een persoonlijke lening of andere kredietverplichting kan invloed hebben op uw maximale hypotheek.
                </p>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Wilt u weten wat uw bestaande financiering betekent voor uw hypotheekmogelijkheden? Met onze{" "}
                  <Link href="/hypotheken/hypotheek-berekenen" className={textLinkClass}>
                    hypotheekcalculator
                  </Link>{" "}
                  krijgt u een eerste indicatie. Voor een persoonlijke berekening kijken wij naar uw volledige financiële
                  situatie.
                </p>
              </article>
            </div>
            <div className="mt-8">
              <LeadButton onderwerp="financiering" plek="financiering-hypotheek" className={primaryClass}>
                Bespreek uw financiering en hypotheek
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 lg:gap-10 items-stretch">
                <div>
                  <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                    Waar moet u op letten bij het afsluiten van een financiering?
                  </h2>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                    Een passende financiering draait om meer dan alleen een aantrekkelijk rentepercentage. Ook de looptijd,
                    voorwaarden en totale kosten zijn belangrijk.
                  </p>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                    Zo krijgt u meer inzicht in de financiële gevolgen van het afsluiten van een financiering.
                  </p>
                </div>
                <aside className="rounded-2xl bg-white p-6 sm:p-7 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                  <h3 className="text-nbg-blue text-lg font-bold m-0">Bij financieringsadvies kijken wij onder andere naar:</h3>
                  <BulletList items={ATTENTION_POINTS} />
                </aside>
              </div>
              <div className="mt-6">
                <LeadButton onderwerp="financiering" plek="financiering-letten" className={primaryClass}>
                  Ontvang persoonlijk financieringsadvies
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Hoe werkt financieringsadvies bij Haruna?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              <ol className="contents list-none p-0 m-0">
                {STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className={`rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] h-full ${
                      index % 2 === 0 ? "bg-white" : "bg-nbg-lighter-green"
                    }`}
                  >
                    <p className="text-nbg-green font-bold text-sm m-0 mb-2">{index + 1}</p>
                    <h3 className="text-nbg-blue text-lg font-bold m-0 mb-2">{step.title}</h3>
                    <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-8">
              <LeadButton
                onderwerp="financiering"
                plek="financiering-stappen"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-blue font-semibold text-[15px] px-6 py-3.5 hover:bg-white/95 transition-colors"
              >
                Plan een vrijblijvend kennismakingsgesprek
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-center">
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 lg:w-[230px] lg:h-[230px] rounded-full overflow-hidden bg-nbg-light-gray ring-4 ring-white">
                  <img
                    src="https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/harmjan%20schouwstra.png"
                    alt="Harm Jan Schouwstra, financieel adviseur bij Haruna"
                    width={230}
                    height={230}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Maak kennis met uw financieel adviseur</h2>
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-4">
                  <Link href="/over-ons" className="hover:underline">
                    Harm Jan Schouwstra
                  </Link>
                </h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij het afsluiten van een particuliere of zakelijke financiering is het belangrijk om inzicht te hebben in de
                  financiële gevolgen van uw keuzes.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Harm Jan Schouwstra helpt particulieren en ondernemers bij uiteenlopende financiële vraagstukken, van het
                  financieren van een verbouwing tot zakelijke investeringen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna heeft u rechtstreeks contact met uw financieel adviseur en ontvangt u persoonlijk advies dat
                  aansluit bij uw situatie.
                </p>
                <BulletList items={ADVISOR_POINTS} />
                <div className="mt-6 flex flex-wrap gap-4">
                  <LeadButton onderwerp="financiering" plek="financiering-harmjan" className={primaryClass}>
                    Maak vrijblijvend kennis met Harm Jan
                  </LeadButton>
                  <Link href="/over-ons" className={secondaryClass}>
                    Meer over Haruna
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-nbg-lighter-green/60 rounded-2xl p-6 sm:p-8 lg:p-10 border border-nbg-light-gray/50">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Online financieringsadvies in heel Nederland</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Bij Haruna kunt u uw particuliere of zakelijke financieringsvraag eenvoudig bespreken via videobellen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                U hoeft hiervoor niet naar een kantoor te reizen. Samen met uw financieel adviseur bespreekt u uw plannen,
                financiële mogelijkheden en de aandachtspunten die bij uw financiering horen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Onze dienstverlening is gericht op particulieren en ondernemers in Nederland.
              </p>
              <LeadButton onderwerp="financiering" plek="financiering-online" className={primaryClass}>
                Neem vrijblijvend contact op
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Praktische gidsen over financieringen</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Wilt u zich eerst verdiepen in de verschillende financieringsmogelijkheden? Lees onze praktische artikelen over
                particuliere leningen, zakelijke financieringen en leasing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GUIDES.map((guide) => (
                <article
                  key={guide.href}
                  className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full"
                >
                  <h3 className="text-nbg-blue text-lg font-bold m-0 mb-3">
                    <Link href={guide.href} className="hover:text-nbg-green">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0 flex-1">{guide.text}</p>
                  <Link href={guide.href} className="mt-4 text-nbg-green font-semibold text-[15px] hover:underline">
                    {guide.cta}
                  </Link>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/nieuws" className={secondaryClass}>
                Bekijk alle financiële artikelen
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 lg:py-16" aria-labelledby="faq-heading">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="faq-heading" className="text-nbg-blue text-2xl font-bold mb-6">
              Veelgestelde vragen over financieringsadvies
            </h2>
            <div className="border-t border-nbg-light-gray">
              {FAQS.map((item) => (
                <details key={item.question} className="group border-b border-nbg-light-gray">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-4 text-nbg-blue font-semibold text-[17px] [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span className="text-nbg-green text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden>
                      +
                    </span>
                  </summary>
                  <div className="pb-4 text-nbg-blue/85 text-[17px] leading-relaxed">
                    <p className="m-0">{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-12 lg:py-14">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Bespreek uw financieringsmogelijkheden</h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-3">
              Wilt u een verbouwing financieren, een auto aanschaffen of investeren in uw onderneming?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-6">
              Bespreek uw plannen met Harm Jan Schouwstra en krijg inzicht in de financieringsmogelijkheden die aansluiten bij uw
              situatie.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <LeadButton
                onderwerp="financiering"
                plek="financiering-slot"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors"
              >
                Vraag vrijblijvend financieringsadvies aan
              </LeadButton>
              <a
                href="tel:0786849331"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white text-white font-semibold text-[15px] px-6 py-3 hover:bg-white hover:text-nbg-green transition-colors"
              >
                Bel 078 684 93 31
              </a>
            </div>
            <p className="m-0 mb-2">
              <a href="mailto:contact@haruna.nl" className="text-white font-medium hover:underline">
                contact@haruna.nl
              </a>
            </p>
            <p className="text-white/85 text-[15px] m-0">Persoonlijk · Deskundig · Vertrouwelijk</p>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto rounded-2xl bg-nbg-lighter-green/60 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Vraag een vrijblijvend financieringsgesprek aan</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Laat uw gegevens achter. Wij nemen contact met u op om uw financieringsvraag te bespreken.
              </p>
              <LeadButton onderwerp="financiering" plek="financiering-formulier" className={primaryClass}>
                Neem vrijblijvend contact met mij op
              </LeadButton>
              <p className="text-nbg-blue/70 text-sm m-0 mt-4">Uw gegevens worden vertrouwelijk behandeld.</p>
              <p className="text-nbg-blue/70 text-sm m-0 mt-1">Het eerste kennismakingsgesprek is gratis en vrijblijvend.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
