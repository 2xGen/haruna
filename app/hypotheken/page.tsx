import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import Footer from "../components/Footer";
import HeroHypotheekCalculator from "../components/HeroHypotheekCalculator";
import BankLogosCarousel from "../components/BankLogosCarousel";

const TITLE = "Onafhankelijk hypotheekadvies in Nederland | Haruna";
const DESCRIPTION =
  "Onafhankelijk hypotheekadvies voor starters, doorstromers, ondernemers en senioren. Online in heel Nederland. Vraag vrijblijvend hypotheekadvies aan.";
const PAGE_URL = "https://haruna.nl/hypotheken";
const VERGELIJKINGSKAART_HYPOTHEEK =
  "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Hypotheek.pdf";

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

const SITUATIONS = [
  {
    title: "Uw eerste huis kopen",
    paragraphs: [
      "Hoeveel kunt u lenen, hoeveel eigen geld heeft u nodig en welke hypotheekvorm past bij u?",
      "Wij brengen uw hypotheekmogelijkheden in kaart en begeleiden u bij het vergelijken en aanvragen van een passende hypotheek voor uw eerste koopwoning.",
    ],
    cta: "Bespreek uw eerste hypotheek",
    plek: "hypotheken-eerste-woning",
  },
  {
    title: "Verhuizen naar een andere woning",
    paragraphs: [
      "Wilt u verhuizen naar een grotere, kleinere of andere woning? Uw bestaande hypotheek, overwaarde en rentevoorwaarden spelen hierbij een belangrijke rol.",
      "Wij onderzoeken uw financieringsmogelijkheden en bekijken of u bestaande hypotheekvoorwaarden kunt meenemen naar uw volgende woning.",
    ],
    cta: "Bespreek uw verhuizing",
    plek: "hypotheken-verhuizen",
  },
  {
    title: "Uw hypotheek oversluiten",
    paragraphs: [
      "Wilt u uw maandlasten verlagen of uw hypotheek aanpassen aan uw huidige financiële situatie? Dan kan oversluiten interessant zijn.",
      "Wij vergelijken de mogelijkheden en kijken naar de hypotheekrente, eventuele oversluitkosten en voorwaarden, zodat u een weloverwogen beslissing kunt nemen.",
    ],
    cta: "Vraag advies over oversluiten",
    plek: "hypotheken-oversluiten",
  },
  {
    title: "Hypotheek voor ondernemers en zzp'ers",
    paragraphs: [
      "Als ondernemer of zzp'er heeft u vaak een wisselend inkomen. Geldverstrekkers hanteren verschillende voorwaarden voor het beoordelen van ondernemersinkomen.",
      "Wij onderzoeken uw hypotheekmogelijkheden op basis van uw ondernemingsvorm, financiële resultaten en persoonlijke situatie en begeleiden u bij de aanvraag.",
    ],
    cta: "Vraag hypotheekadvies aan",
    plek: "hypotheken-ondernemers",
  },
  {
    title: "Hypotheek voor senioren en 57-plussers",
    paragraphs: [
      "Ook richting uw pensioen kunt u een woning kopen, verhuizen of uw hypotheek aanpassen.",
    ],
    extra: (
      <>
        Wij kijken naar uw toekomstige pensioeninkomen, overwaarde en financieringsmogelijkheden. Lees meer over een{" "}
        <Link href="/nieuws/huis-kopen-56-plusser" className={textLinkClass}>
          hypotheek als 57-plusser
        </Link>{" "}
        of bekijk ons{" "}
        <Link href="/pensioen" className={textLinkClass}>
          pensioenadvies
        </Link>
        .
      </>
    ),
    cta: "Bespreek uw mogelijkheden",
    plek: "hypotheken-senioren",
  },
  {
    title: "Overwaarde benutten",
    paragraphs: [
      "Wilt u de overwaarde van uw woning gebruiken voor een verbouwing, verduurzaming of andere financiële doelen?",
      "Wij onderzoeken of u uw hypotheek kunt verhogen of een aanvullende hypotheek kunt afsluiten, rekening houdend met uw inkomen, maandlasten en financiële toekomst.",
    ],
    cta: "Vraag advies over overwaarde",
    plek: "hypotheken-overwaarde",
  },
];

const INDEPENDENT_POINTS = [
  "Uw inkomen en financiële verplichtingen",
  "Uw huidige en toekomstige maandlasten",
  "Verschillende Nederlandse geldverstrekkers",
  "Hypotheekrente en rentevaste perioden",
  "Hypotheekvormen en aflossingsmogelijkheden",
  "Uw eigen geld en eventuele overwaarde",
  "Veranderingen in uw persoonlijke situatie",
  "Uw financiële situatie na pensionering",
];

const COST_POINTS = [
  "Het kopen van een eerste of volgende woning",
  "Het oversluiten of aanpassen van een bestaande hypotheek",
  "Uw situatie als particulier of ondernemer",
  "De complexiteit van uw financiële situatie",
  "Of u advies, bemiddeling of beide nodig heeft",
];

const STEPS = [
  {
    title: "Vrijblijvend kennismakingsgesprek",
    text: "Tijdens een eerste gesprek bespreken wij uw woonwensen, financiële situatie en vragen. U krijgt inzicht in wat wij voor u kunnen betekenen.",
  },
  {
    title: "Uw hypotheekmogelijkheden onderzoeken",
    text: "Wij brengen uw inkomen, financiële verplichtingen, eigen middelen en toekomstplannen in kaart. Ook bespreken wij de kosten van onze dienstverlening.",
  },
  {
    title: "Persoonlijk hypotheekadvies",
    text: "Wij onderzoeken verschillende hypotheekmogelijkheden en bespreken de voorwaarden, maandlasten en aandachtspunten met u.",
  },
  {
    title: "Uw hypotheek aanvragen",
    text: "Besluit u verder te gaan? Dan begeleiden wij u bij de hypotheekaanvraag en het aanleveren van de benodigde documenten.",
  },
  {
    title: "Begeleiding tijdens het traject",
    text: "Wij houden u op de hoogte van de voortgang en helpen u bij vragen tijdens het hypotheektraject.",
  },
];

const ADVISOR_POINTS = [
  "Persoonlijk en onafhankelijk hypotheekadvies",
  "Ervaring met uiteenlopende financiële situaties",
  "SEH Erkend Financieel Adviseur",
  "Financiële dienstverlening onder AFM-vergunning",
  "Online advies in heel Nederland",
];

const ONLINE_BENEFITS = [
  "Geen reistijd of kantoorbezoek nodig",
  "Rechtstreeks contact met uw hypotheekadviseur",
  "Flexibele afspraken",
  "Documenten digitaal aanleveren",
  "Persoonlijke begeleiding tijdens het hypotheektraject",
];

const CHECKLIST_POINTS = [
  "Inkomensgegevens en werkgeversdocumenten",
  "Gegevens over bestaande financiële verplichtingen",
  "Documenten over uw huidige of toekomstige woning",
  "Aanvullende documenten voor ondernemers",
  "Praktische voorbereiding op uw hypotheekgesprek",
];

const GUIDES = [
  {
    title: "Hypotheek berekenen",
    text: "Bereken een indicatief hypotheekbedrag en ontdek wat verschillende hypotheekbedragen betekenen voor uw bruto maandlasten.",
    href: "/hypotheken/hypotheek-berekenen",
    cta: "Bereken uw hypotheek →",
  },
  {
    title: "Hypotheek als 56- of 57-plusser",
    text: "Ontdek welke hypotheekmogelijkheden u heeft wanneer uw pensioenleeftijd dichterbij komt.",
    href: "/nieuws/huis-kopen-56-plusser",
    cta: "Lees meer →",
  },
  {
    title: "Aflossingsvrije hypotheek",
    text: "Lees meer over de voorwaarden, risico's en ontwikkelingen rondom aflossingsvrije hypotheken.",
    href: "/nieuws/aflossingsvrije-hypotheek-nieuwe-regels-2026",
    cta: "Lees meer →",
  },
  {
    title: "Annuïtair of lineair aflossen",
    text: "Vergelijk beide hypotheekvormen en ontdek de belangrijkste verschillen in aflossing en maandlasten.",
    href: "/nieuws/annuitair-vs-lineair-aflossen",
    cta: "Lees meer →",
  },
  {
    title: "Samenwonen en een huis kopen",
    text: "Ontdek welke financiële en juridische aandachtspunten belangrijk zijn wanneer u samen een woning koopt.",
    href: "/nieuws/samenwonen-wat-moet-u-regelen",
    cta: "Lees meer →",
  },
  {
    title: "Verzekeringen bij uw hypotheek",
    text: "Ontdek welke verzekeringen bij een hypotheek horen en welke dekking bij uw persoonlijke situatie past.",
    href: "/nieuws/verzekeringen-bij-uw-hypotheek",
    cta: "Lees meer →",
  },
];

const FAQS: {
  question: string;
  answer: string;
  links?: { href: string; label: string; external?: boolean }[];
}[] = [
  {
    question: "Wat doet een hypotheekadviseur?",
    answer:
      "Een hypotheekadviseur helpt u bij het onderzoeken, vergelijken en aanvragen van een hypotheek. Daarbij wordt gekeken naar uw inkomen, financiële verplichtingen, woonwensen en toekomstige financiële situatie.",
  },
  {
    question: "Wat is onafhankelijk hypotheekadvies?",
    answer:
      "Bij onafhankelijk hypotheekadvies worden de mogelijkheden bij verschillende geldverstrekkers onderzocht. Uw persoonlijke situatie en wensen staan centraal bij het advies.",
  },
  {
    question: "Is een onafhankelijke hypotheekadviseur beter dan een bank?",
    answer:
      "Een bank adviseert doorgaans over haar eigen hypotheekproducten. Een onafhankelijk hypotheekadviseur kan mogelijkheden bij verschillende geldverstrekkers onderzoeken. Welke aanpak het beste bij u past, hangt af van uw situatie en wensen.",
  },
  {
    question: "Hoeveel kost een hypotheekadviseur?",
    answer:
      "De kosten zijn afhankelijk van uw situatie en de gewenste dienstverlening. Bij Haruna bespreken wij vooraf welke kosten bij uw adviestraject horen. Raadpleeg onze vergelijkingskaart voor meer informatie.",
    links: [{ href: VERGELIJKINGSKAART_HYPOTHEEK, label: "Vergelijkingskaart hypotheek", external: true }],
  },
  {
    question: "Is het eerste hypotheekgesprek gratis?",
    answer:
      "Het eerste kennismakingsgesprek bij Haruna is gratis en vrijblijvend. Tijdens dit gesprek bespreken wij uw vragen en leggen wij uit wat wij voor u kunnen betekenen.",
  },
  {
    question: "Kan ik volledig online hypotheekadvies krijgen?",
    answer:
      "Ja. Bij Haruna ontvangt u persoonlijk hypotheekadvies via videobellen. Documenten kunnen digitaal worden aangeleverd en u wordt begeleid tijdens het hypotheektraject.",
  },
  {
    question: "Hoeveel hypotheek kan ik krijgen?",
    answer:
      "Uw maximale hypotheek is onder andere afhankelijk van uw inkomen, financiële verplichtingen, hypotheekrente en de geldende financieringsnormen. Gebruik onze hypotheekcalculator voor een eerste indicatie of vraag een persoonlijke berekening aan.",
    links: [{ href: "/hypotheken/hypotheek-berekenen", label: "Hypotheek berekenen" }],
  },
  {
    question: "Kan ik als zzp'er een hypotheek krijgen?",
    answer:
      "Ja, ook ondernemers en zzp'ers kunnen in aanmerking komen voor een hypotheek. Geldverstrekkers hanteren verschillende voorwaarden voor het beoordelen van ondernemersinkomen. Wij helpen u uw mogelijkheden te onderzoeken.",
  },
  {
    question: "Kan ik na mijn 57e nog een hypotheek afsluiten?",
    answer:
      "Ja. Ook wanneer uw pensioenleeftijd dichterbij komt, kunt u hypotheekmogelijkheden hebben. Uw toekomstige pensioeninkomen kan een belangrijke rol spelen bij de beoordeling van uw aanvraag.",
    links: [{ href: "/nieuws/huis-kopen-56-plusser", label: "Hypotheek voor senioren" }],
  },
  {
    question: "Kan ik mijn bestaande hypotheek meenemen naar een andere woning?",
    answer:
      "Sommige hypotheken bieden een verhuisregeling waarmee u bepaalde bestaande rentevoorwaarden kunt meenemen. Dit hangt af van uw hypotheekvoorwaarden, geldverstrekker en nieuwe financiële situatie.",
  },
  {
    question: "Kan ik mijn overwaarde gebruiken voor een verbouwing?",
    answer:
      "Mogelijk kunt u uw overwaarde benutten door uw bestaande hypotheek te verhogen of een aanvullende hypotheek af te sluiten. Uw inkomen, woningwaarde en hypotheekvoorwaarden bepalen mede welke mogelijkheden u heeft.",
  },
  {
    question: "Helpt Haruna ook bij het oversluiten van een hypotheek?",
    answer:
      "Ja. Wij onderzoeken of het oversluiten of aanpassen van uw hypotheek aansluit bij uw financiële situatie. Daarbij houden wij rekening met eventuele vergoedingen, advieskosten en andere bijkomende kosten.",
  },
  {
    question: "Met welke geldverstrekkers werkt Haruna?",
    answer:
      "Wij onderzoeken hypotheekmogelijkheden bij verschillende Nederlandse geldverstrekkers. Tijdens het adviestraject bespreken wij welke aanbieders en voorwaarden aansluiten bij uw situatie.",
  },
  {
    question: "Adviseert Haruna over woningen in het buitenland?",
    answer: "Onze hypotheekdienstverlening is gericht op woningen in Nederland en de Nederlandse hypotheekmarkt.",
  },
  {
    question: "Moet ik eerst de gratis situatiecheck invullen?",
    answer:
      "Nee. U kunt rechtstreeks een vrijblijvend hypotheekgesprek aanvragen. De situatiecheck is een aanvullende mogelijkheid om zelf uw financiële situatie in kaart te brengen.",
    links: [{ href: "/situatieschets", label: "Gratis situatiecheck" }],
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
        { "@type": "ListItem", position: 2, name: "Hypotheken", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Onafhankelijk hypotheekadvies",
      serviceType: "Hypotheekadvies",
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

export default function HypothekenPage() {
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
                <li className="text-nbg-blue font-medium">Hypotheken</li>
              </ol>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-start">
              <div>
                <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">
                  Onafhankelijk · Persoonlijk · Deskundig
                </p>
                <h1 className="text-nbg-blue text-[1.85rem] sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] max-w-2xl">
                  Onafhankelijk hypotheekadvies in Nederland
                </h1>
                <p className="mt-3 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Een woning kopen, verhuizen, uw hypotheek oversluiten of overwaarde benutten? Wij vergelijken verschillende
                  geldverstrekkers en begeleiden u bij het vinden van een passende hypotheek.
                </p>
                <p className="mt-2 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Persoonlijk hypotheekadvies via videobellen, in heel Nederland.
                </p>
                <div className="mt-5 flex flex-wrap lg:flex-nowrap gap-3">
                  <LeadButton
                    onderwerp="hypotheek"
                    plek="hypotheken-hero"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]"
                  >
                    Vraag vrijblijvend hypotheekadvies aan
                  </LeadButton>
                  <Link
                    href="/hypotheken/hypotheek-berekenen"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] px-5 py-3 hover:bg-nbg-primary hover:text-white transition-colors"
                  >
                    Bereken uw hypotheek
                  </Link>
                </div>
                <p className="mt-2 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is vrijblijvend.</p>
              </div>
              <div id="bereken" className="scroll-mt-24 min-w-0 lg:pt-0">
                <HeroHypotheekCalculator embedded variant="lead" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {[
                "Onafhankelijk hypotheekadvies",
                "SEH Erkend Financieel Adviseur",
                "AFM-vergunninghouder",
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

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Hypotheekadvies voor iedere levensfase</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Of u nu uw eerste woning koopt, wilt verhuizen, ondernemer bent of binnenkort met pensioen gaat: bij Haruna
                krijgt u onafhankelijk hypotheekadvies dat aansluit bij uw inkomen, wensen en toekomstplannen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {SITUATIONS.map((situation) => (
                <article
                  key={situation.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{situation.title}</h3>
                  {situation.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                      {paragraph}
                    </p>
                  ))}
                  {situation.extra ? <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">{situation.extra}</p> : null}
                  <div className="mt-auto pt-4">
                    <LeadButton onderwerp="hypotheek" plek={situation.plek} className={`${primaryClass} w-full sm:w-auto`}>
                      {situation.cta}
                    </LeadButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Waarom onafhankelijk hypotheekadvies?</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een hypotheek afsluiten gaat verder dan het vinden van een lage hypotheekrente.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Ook de voorwaarden, rentevaste periode, aflossingsmogelijkheden en flexibiliteit kunnen grote invloed hebben op
                  uw financiële situatie.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Bij Haruna kijken wij naar het totaalplaatje:</p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-none p-0 m-0">
                  {INDEPENDENT_POINTS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-nbg-blue/85 text-[16px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0 mt-2.5" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Zo krijgt u inzicht in welke hypotheekmogelijkheden aansluiten bij uw wensen en financiële omstandigheden.
                </p>
              </div>
              <aside className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Wij vergelijken verschillende Nederlandse geldverstrekkers</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Wij onderzoeken de hypotheekmogelijkheden en voorwaarden bij verschillende geldverstrekkers. Daarbij kijken wij
                  verder dan alleen de rente.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="hypotheek" plek="hypotheken-vergelijken" className={`${primaryClass} w-full text-center`}>
                    Ontdek welke hypotheek bij u past
                  </LeadButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <BankLogosCarousel />

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Bereken uw hypotheek en maandlasten</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Wilt u eerst zelf een indicatie krijgen van uw hypotheekmogelijkheden?
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Met onze gratis hypotheekcalculator krijgt u inzicht in een indicatief hypotheekbedrag en de bijbehorende bruto
                maandlasten.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="rounded-2xl bg-nbg-lighter-green p-6 sm:p-8 flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Hoeveel hypotheek kunt u krijgen?</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Uw inkomen, financiële verplichtingen en persoonlijke omstandigheden bepalen mede hoeveel u daadwerkelijk kunt
                  lenen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Gebruik onze calculator voor een eerste indicatie of vraag een persoonlijke hypotheekberekening aan.
                </p>
                <div className="mt-auto">
                  <Link href="/hypotheken/hypotheek-berekenen" className={primaryClass}>
                    Bereken uw hypotheek en maandlasten
                  </Link>
                </div>
              </article>
              <article className="rounded-2xl bg-white p-6 sm:p-8 flex flex-col h-full border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Wat worden uw maandlasten?</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  De hoogte van uw hypotheek, rente, looptijd en hypotheekvorm bepalen hoeveel u maandelijks betaalt.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Met onze hypotheekcalculator kunt u verschillende bedragen, rentepercentages en looptijden vergelijken.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="hypotheekberekening" plek="hypotheken-maandlasten" className={secondaryClass}>
                    Vraag een persoonlijke hypotheekberekening aan
                  </LeadButton>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Welke hypotheekvorm past bij u?</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Er zijn verschillende hypotheekvormen, elk met eigen kenmerken en financiële gevolgen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Annuïteitenhypotheek</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Bij een annuïteitenhypotheek betaalt u gedurende een rentevaste periode in beginsel hetzelfde bruto
                  maandbedrag. In het begin bestaat een groter deel van uw betaling uit rente. Naarmate u meer aflost, verandert
                  deze verhouding.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Lineaire hypotheek</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Bij een lineaire hypotheek lost u iedere maand een vast bedrag af. Uw rentelasten nemen af naarmate uw
                  hypotheekschuld daalt. Hierdoor worden uw bruto maandlasten gedurende de looptijd doorgaans lager.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Aflossingsvrije hypotheek</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                  Bij een aflossingsvrije hypotheek lost u tijdens de looptijd niet verplicht periodiek af op het aflossingsvrije
                  deel. De schuld blijft bestaan en moet uiteindelijk worden terugbetaald.
                </p>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  De mogelijkheden zijn afhankelijk van uw bestaande hypotheek, persoonlijke omstandigheden en de voorwaarden van
                  de geldverstrekker.
                </p>
              </article>
            </div>
            <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-8">
              Lees meer over de verschillen tussen{" "}
              <Link href="/nieuws/annuitair-vs-lineair-aflossen" className={textLinkClass}>
                annuïtair en lineair aflossen
              </Link>{" "}
              en de ontwikkelingen rondom{" "}
              <Link href="/nieuws/aflossingsvrije-hypotheek-nieuwe-regels-2026" className={textLinkClass}>
                aflossingsvrije hypotheken
              </Link>
              .
            </p>
            <div className="mt-6">
              <LeadButton onderwerp="hypotheek" plek="hypotheken-vorm" className={primaryClass}>
                Ontvang persoonlijk advies over uw hypotheekvorm
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Hoe werkt online hypotheekadvies?</h2>
              <p className="text-white/80 text-[17px] leading-relaxed m-0">
                Bij Haruna kunt u hypotheekadvies ontvangen via videobellen. U hoeft hiervoor niet naar een fysiek kantoor te
                komen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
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
              <article className="rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] bg-nbg-lighter-green h-full flex flex-col">
                <h3 className="text-nbg-blue text-lg font-bold m-0 mb-2">Neem contact met ons op</h3>
                <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0 mb-5">
                  Wilt u weten welke hypotheekmogelijkheden bij u passen? Plan een vrijblijvend kennismakingsgesprek via
                  videobellen.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="hypotheek" plek="hypotheken-stappen" className={`${primaryClass} w-full text-center`}>
                    Plan een kennismakingsgesprek
                  </LeadButton>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 lg:gap-10 items-stretch">
                <div>
                  <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Wat kost hypotheekadvies?</h2>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                    De kosten van hypotheekadvies zijn afhankelijk van uw persoonlijke situatie en de dienstverlening die u nodig
                    heeft.
                  </p>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-1">
                    Tijdens het vrijblijvende kennismakingsgesprek bespreken wij welke dienstverlening bij u past en welke kosten
                    hieraan verbonden zijn.
                  </p>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                    In onze vergelijkingskaart vindt u meer informatie over onze dienstverlening en gemiddelde advieskosten.
                  </p>
                </div>
                <aside className="rounded-2xl bg-white p-6 sm:p-7 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                  <h3 className="text-nbg-blue text-lg font-bold m-0">De kosten kunnen onder andere afhangen van:</h3>
                  <BulletList items={COST_POINTS} />
                </aside>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href={VERGELIJKINGSKAART_HYPOTHEEK} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                  Bekijk de vergelijkingskaart hypotheek
                </a>
                <LeadButton onderwerp="hypotheek" plek="hypotheken-kosten" className={primaryClass}>
                  Vraag vrijblijvend hypotheekadvies aan
                </LeadButton>
              </div>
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
                    alt="Harm Jan Schouwstra, hypotheekadviseur bij Haruna"
                    width={230}
                    height={230}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Maak kennis met uw hypotheekadviseur</h2>
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-4">
                  <Link href="/over-ons" className="hover:underline">
                    Harm Jan Schouwstra
                  </Link>
                </h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij het afsluiten van een hypotheek wilt u kunnen vertrouwen op deskundig en persoonlijk advies.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  <Link href="/over-ons" className={textLinkClass}>
                    Harm Jan Schouwstra
                  </Link>{" "}
                  helpt particulieren en ondernemers met uiteenlopende hypotheekvraagstukken, van het kopen van een eerste woning
                  tot het aanpassen van een hypotheek richting pensionering.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna heeft u rechtstreeks contact met uw financieel adviseur. U krijgt duidelijke uitleg over uw
                  mogelijkheden, voorwaarden en de financiële gevolgen van uw keuzes.
                </p>
                <BulletList items={ADVISOR_POINTS} />
                <div className="mt-6 flex flex-wrap gap-4">
                  <LeadButton onderwerp="hypotheek" plek="hypotheken-harmjan" className={primaryClass}>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <div className="bg-nbg-lighter-green/60 rounded-2xl p-6 sm:p-8 lg:p-10 border border-nbg-light-gray/50 flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Online hypotheekadvies in heel Nederland</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een hypotheekadviseur hoeft niet bij u in de buurt gevestigd te zijn om u persoonlijk te kunnen begeleiden.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Via videobellen ontvangt u bij Haruna deskundig hypotheekadvies, kunt u uw vragen bespreken en samen met uw
                  adviseur uw mogelijkheden onderzoeken.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Onze dienstverlening is gericht op woningen in Nederland en de Nederlandse hypotheekmarkt.
                </p>
                <h3 className="text-nbg-blue text-lg font-bold m-0 mt-6">De voordelen van online hypotheekadvies</h3>
                <BulletList items={ONLINE_BENEFITS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="hypotheek" plek="hypotheken-online" className={primaryClass}>
                    Neem vrijblijvend contact op
                  </LeadButton>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-nbg-light-gray/50 flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Goed voorbereid op uw hypotheekaanvraag</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Met onze gratis hypotheekchecklist krijgt u inzicht in welke documenten u mogelijk nodig heeft voor uw
                  hypotheekaanvraag.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een goede voorbereiding helpt u om het hypotheekgesprek gerichter te voeren en voorkomt onnodige vertraging
                  tijdens de aanvraag.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Welke stukken u nodig heeft, hangt af van uw inkomen, woonsituatie en of u als ondernemer een hypotheek
                  aanvraagt.
                </p>
                <h3 className="text-nbg-blue text-lg font-bold m-0 mt-6">Wat u mogelijk nodig heeft</h3>
                <BulletList items={CHECKLIST_POINTS} />
                <div className="mt-auto pt-6">
                  <Link href="/hypotheek-checklist" className={secondaryClass}>
                    Bekijk de gratis hypotheekchecklist
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Liever eerst zelf uw financiële situatie onderzoeken?
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Met de gratis situatiecheck van Haruna brengt u stap voor stap uw financiële situatie in kaart.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Na het invullen ontvangt u een PDF met indicaties en mogelijke vervolgstappen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                De situatiecheck is gratis en vrijblijvend en duurt ongeveer 20 minuten.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                U hoeft de situatiecheck niet in te vullen om hypotheekadvies aan te vragen.
              </p>
              <Link href="/situatieschets" className={secondaryClass}>
                Start de gratis situatiecheck
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Alles wat u moet weten over hypotheken</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Ontdek onze praktische gidsen over hypotheken, woningfinanciering en financiële planning.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

        <section className="bg-nbg-lighter-green py-12 lg:py-16" aria-labelledby="faq-heading">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="faq-heading" className="text-nbg-blue text-2xl font-bold mb-6">
              Veelgestelde vragen over hypotheekadvies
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
                    {item.links?.length ? (
                      <ul className="mt-3 mb-0 pl-0 list-none space-y-1">
                        {item.links.map((link) => (
                          <li key={link.href}>
                            {link.external ? (
                              <a href={link.href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                                {link.label} →
                              </a>
                            ) : (
                              <Link href={link.href} className={textLinkClass}>
                                {link.label} →
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-12 lg:py-14">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Ontdek uw persoonlijke hypotheekmogelijkheden</h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-3">
              Wilt u een woning kopen, verhuizen, uw hypotheek oversluiten of weten hoeveel u kunt lenen?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-6">
              Bespreek uw mogelijkheden met Harm Jan Schouwstra. Samen kijken wij welke vervolgstappen aansluiten bij uw
              persoonlijke situatie.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <LeadButton
                onderwerp="hypotheek"
                plek="hypotheken-slot"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors"
              >
                Vraag vrijblijvend hypotheekadvies aan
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
            <p className="text-white/85 text-[15px] m-0 mt-1">Online hypotheekadvies in heel Nederland.</p>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto rounded-2xl bg-nbg-lighter-green/60 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Vraag een vrijblijvend hypotheekgesprek aan</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Laat uw gegevens achter. Wij nemen contact met u op om uw hypotheekvragen te bespreken.
              </p>
              <LeadButton onderwerp="hypotheek" plek="hypotheken-formulier" className={primaryClass}>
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
