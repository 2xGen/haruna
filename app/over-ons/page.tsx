import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import Footer from "../components/Footer";

const TITLE = "Over Haruna | Harm Jan Schouwstra, Financieel Adviseur";
const DESCRIPTION =
  "Maak kennis met Harm Jan Schouwstra, SEH Erkend Financieel Adviseur met meer dan 30 jaar ervaring. Onafhankelijk en persoonlijk financieel advies bij Haruna.";
const PAGE_URL = "https://haruna.nl/over-ons";
const PHOTO_URL = "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/harmjan%20schouwstra.png";
const AFM_REGISTER =
  "https://www.afm.nl/nl-nl/sector/registers/vergunningenregisters/financiele-dienstverleners";
const SEH_URL = "https://www.erkendadvies.nl/";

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
const cardCtaClass = `${primaryClass} w-full min-h-[4.5rem] text-center`;

const HERO_POINTS = [
  "Meer dan 30 jaar ervaring",
  "SEH Erkend Financieel Adviseur",
  "Onafhankelijk financieel advies",
  "Persoonlijk contact",
];

const QUALIFICATIONS = [
  "Meer dan 30 jaar ervaring in financieel advies",
  "SEH Erkend Financieel Adviseur",
  "SEH-registratienummer 18934",
  "Gecertificeerd hypotheekadviseur",
  "Financiële dienstverlening onder AFM-vergunning",
  "Advies voor particulieren en ondernemers",
];

const SERVICES = [
  {
    title: "Hypotheekadvies",
    text: "Onafhankelijk hypotheekadvies voor het kopen van een woning, verhuizen, oversluiten of het benutten van uw overwaarde.",
    href: "/hypotheken",
    cta: "Meer over hypotheekadvies",
  },
  {
    title: "Pensioenadvies",
    text: "Persoonlijk pensioenadvies over aanvullende pensioenopbouw, pensioenregelingen en uw financiële situatie rond pensionering.",
    href: "/pensioen",
    cta: "Meer over pensioenadvies",
  },
  {
    title: "Financieringsadvies",
    text: "Advies over particuliere en zakelijke financieringen, afgestemd op uw financiële mogelijkheden, wensen en verplichtingen.",
    href: "/financiering",
    cta: "Meer over financieringsadvies",
  },
  {
    title: "Verzekeringsadvies",
    text: "Persoonlijk advies over particuliere verzekeringen, bedrijfsverzekeringen en verzekeringen die aansluiten bij uw hypotheek.",
    href: "/verzekeringen",
    cta: "Meer over verzekeringsadvies",
  },
];

const REASONS = [
  {
    title: "Meer dan 30 jaar ervaring",
    text: "Jarenlange ervaring in financiële dienstverlening helpt ons om uw financiële vraagstukken vanuit verschillende invalshoeken te bekijken.",
  },
  {
    title: "Onafhankelijk financieel advies",
    text: "Wij kijken naar uw persoonlijke situatie en financiële mogelijkheden, waarbij uw wensen en belangen centraal staan.",
  },
  {
    title: "Begrijpelijke communicatie",
    text: "Wij leggen financiële mogelijkheden, voorwaarden en risico's uit in gewone taal, zodat u begrijpt welke keuzes u maakt.",
  },
  {
    title: "Transparantie over kosten",
    text: "Wij vinden het belangrijk dat u weet wat u van onze dienstverlening kunt verwachten en welke kosten daarbij horen.",
  },
  {
    title: "Persoonlijk contact",
    text: "U heeft rechtstreeks contact met uw financieel adviseur, die uw situatie kent en met u meedenkt.",
  },
  {
    title: "Online en flexibel",
    text: "Via videobellen ontvangt u persoonlijk financieel advies zonder reistijd, eenvoudig vanuit uw eigen vertrouwde omgeving.",
  },
];

const STEPS = [
  {
    title: "Vrijblijvend kennismaken",
    text: "Tijdens een eerste gesprek bespreken wij uw financiële vraag, persoonlijke situatie en wensen.",
  },
  {
    title: "Inzicht in uw mogelijkheden",
    text: "Wij brengen de relevante financiële aandachtspunten in kaart en bespreken welke mogelijkheden bij uw situatie passen.",
  },
  {
    title: "Persoonlijk financieel advies",
    text: "U krijgt begrijpelijke uitleg over uw mogelijkheden, voorwaarden, kosten en eventuele vervolgstappen.",
  },
];

const ONLINE_POINTS = [
  "Persoonlijke gesprekken via videobellen",
  "Rechtstreeks contact met uw financieel adviseur",
  "Flexibele afspraken",
  "Bereikbaar via telefoon en e-mail",
  "Geen reistijd of kantoorbezoek nodig",
];

const DOCUMENTS = [
  { label: "Dienstverleningsdocument", href: "/dienstverleningsdocument" },
  {
    label: "Vergelijkingskaart Hypotheek",
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Hypotheek.pdf",
    external: true,
  },
  {
    label: "Vergelijkingskaart Risico's Afdekken",
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Risicos%20afdekken.pdf",
    external: true,
  },
  {
    label: "Vergelijkingskaart Vermogen Opbouwen",
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Vermogen%20opbouwen.pdf",
    external: true,
  },
  {
    label: "Vergelijkingskaart Pensioenvraag Werkgever",
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%20Pensioenvraag%202026%20werkgever.pdf",
    external: true,
  },
  { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
  { label: "Privacyverklaring", href: "/privacy" },
];

const FAQS = [
  {
    question: "Wie is Harm Jan Schouwstra?",
    answer:
      "Harm Jan Schouwstra is financieel adviseur bij Haruna. Hij heeft meer dan 30 jaar ervaring in hypotheek- en pensioenadvies en is SEH Erkend Financieel Adviseur.",
  },
  {
    question: "Is Haruna een onafhankelijk financieel adviseur?",
    answer:
      "Haruna biedt onafhankelijk financieel advies waarbij uw persoonlijke situatie, financiële mogelijkheden en belangen centraal staan.",
  },
  {
    question: "Is Haruna geregistreerd bij de AFM?",
    answer: "Ja. Haruna B.V. is geregistreerd bij de Autoriteit Financiële Markten onder vergunningsnummer 12017699.",
  },
  {
    question: "Wat betekent SEH Erkend Financieel Adviseur?",
    answer:
      "Een SEH Erkend Financieel Adviseur voldoet aan eisen op het gebied van deskundigheid, vakbekwaamheid en permanente educatie.",
  },
  {
    question: "Waarvoor kan ik bij Haruna terecht?",
    answer: "Haruna biedt advies over hypotheken, pensioen, particuliere en zakelijke financieringen en verzekeringen.",
  },
  {
    question: "Kan ik vanuit heel Nederland financieel advies krijgen?",
    answer:
      "Ja. Haruna biedt persoonlijk financieel advies via videobellen voor particulieren en ondernemers in heel Nederland.",
  },
  {
    question: "Wat kost financieel advies bij Haruna?",
    answer:
      "De kosten zijn afhankelijk van uw financiële vraag en de benodigde dienstverlening. Tijdens het eerste vrijblijvende gesprek bespreken wij uw situatie en de mogelijkheden voor verdere advisering.",
  },
  {
    question: "Is het eerste kennismakingsgesprek vrijblijvend?",
    answer:
      "Ja. Het eerste kennismakingsgesprek is gratis en vrijblijvend. U bepaalt daarna zelf of u gebruik wilt maken van verdere dienstverlening.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://haruna.nl/#website" },
      about: { "@id": "https://haruna.nl/#organization" },
      mainEntity: { "@id": "https://haruna.nl/#organization" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      inLanguage: "nl-NL",
    },
    {
      "@type": "Person",
      "@id": `${PAGE_URL}#harm-jan-schouwstra`,
      name: "Harm Jan Schouwstra",
      jobTitle: "SEH Erkend Financieel Adviseur",
      image: PHOTO_URL,
      url: PAGE_URL,
      worksFor: { "@id": "https://haruna.nl/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://haruna.nl" },
        { "@type": "ListItem", position: 2, name: "Over ons", item: PAGE_URL },
      ],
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

export default function OverOnsPage() {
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
                <li className="text-nbg-blue font-medium">Over ons</li>
              </ol>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-start">
              <div>
                <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">
                  Onafhankelijk · Ervaren · Persoonlijk
                </p>
                <h1 className="text-nbg-blue text-[1.85rem] sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] max-w-2xl">
                  Over Haruna – uw onafhankelijk financieel adviseur
                </h1>
                <p className="mt-3 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Bij Haruna geloven wij dat financiële beslissingen begrijpelijk moeten zijn. Met meer dan 30 jaar ervaring
                  biedt Harm Jan Schouwstra persoonlijk advies over hypotheken, pensioen, financieringen en verzekeringen.
                </p>
                <p className="mt-2 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Deskundig financieel advies via videobellen, voor particulieren en ondernemers in heel Nederland.
                </p>
                <div className="mt-5 flex flex-wrap lg:flex-nowrap gap-3">
                  <LeadButton
                    onderwerp="overig"
                    plek="over-ons-hero"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]"
                  >
                    Plan een vrijblijvend gesprek
                  </LeadButton>
                  <Link
                    href="#dienstverlening"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] px-5 py-3 hover:bg-nbg-primary hover:text-white transition-colors"
                  >
                    Ontdek onze dienstverlening
                  </Link>
                </div>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-nbg-light-gray ring-4 ring-nbg-lighter-green/50 shrink-0">
                    <img
                      src={PHOTO_URL}
                      alt="Harm Jan Schouwstra, financieel adviseur bij Haruna"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-nbg-blue font-bold text-lg m-0">Harm Jan Schouwstra</h3>
                    <p className="text-nbg-blue/70 text-sm m-0 mt-1">Erkend Financieel Adviseur</p>
                  </div>
                </div>
                <ul className="space-y-1.5 mb-5 text-nbg-blue/85 text-sm list-none p-0 m-0">
                  {HERO_POINTS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <LeadButton
                  onderwerp="overig"
                  plek="over-ons-hero-kaart"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 w-full hover:bg-nbg-green/90 transition-colors"
                >
                  Maak vrijblijvend kennis
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {[
                "Meer dan 30 jaar ervaring",
                "SEH Erkend Financieel Adviseur",
                "AFM-vergunninghouder",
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

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 lg:w-[230px] lg:h-[230px] rounded-full overflow-hidden bg-nbg-light-gray ring-4 ring-nbg-lighter-green/50">
                  <img
                    src={PHOTO_URL}
                    alt="Harm Jan Schouwstra, financieel adviseur bij Haruna"
                    width={230}
                    height={230}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Maak kennis met Harm Jan Schouwstra</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Harm Jan Schouwstra is de drijvende kracht achter Haruna. Met meer dan 30 jaar ervaring in hypotheek- en
                  pensioenadvies helpt hij particulieren en ondernemers bij belangrijke financiële beslissingen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Zijn aanpak is persoonlijk, direct en helder. Geen ingewikkeld vakjargon, maar begrijpelijke uitleg over uw
                  financiële mogelijkheden, voorwaarden en aandachtspunten.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Of u nu uw eerste woning koopt, uw pensioen voorbereidt, financiering nodig heeft of uw verzekeringen wilt
                  beoordelen: bij Haruna staat uw persoonlijke situatie centraal.
                </p>
                <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-7">
                  <h3 className="text-nbg-blue text-lg font-bold m-0">Ervaring en deskundigheid</h3>
                  <BulletList items={QUALIFICATIONS} />
                </div>
                <div className="mt-6">
                  <LeadButton onderwerp="overig" plek="over-ons-harmjan" className={primaryClass}>
                    Plan een gesprek met Harm Jan
                  </LeadButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-8">Waar Haruna voor staat</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <article className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Onze missie</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Wij willen financiële beslissingen begrijpelijk en toegankelijk maken. Of het nu gaat om uw hypotheek,
                  pensioen, financiering of verzekeringen: u krijgt persoonlijk advies in gewone taal.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Wij denken met u mee, zijn transparant over kosten en stellen uw belang centraal. Zo kunt u weloverwogen
                  financiële keuzes maken voor uw toekomst.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Onze visie</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Financieel advies moet toegankelijk zijn en aansluiten bij uw persoonlijke situatie. Daarom combineren wij
                  jarenlange ervaring met de mogelijkheden van online dienstverlening.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Wij geloven in persoonlijk contact, deskundigheid en langdurige klantrelaties. Niet het financiële product,
                  maar uw wensen en financiële toekomst staan centraal.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="dienstverlening" className="bg-white py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Onze financiële dienstverlening</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Bij Haruna kunt u terecht voor verschillende financiële vraagstukken. Wij kijken naar uw persoonlijke of
                zakelijke situatie en helpen u inzicht te krijgen in uw mogelijkheden.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {SERVICES.map((service) => (
                <article
                  key={service.href}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{service.title}</h3>
                  <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">{service.text}</p>
                  <div className="mt-auto pt-5">
                    <Link href={service.href} className={cardCtaClass}>
                      {service.cta}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-8">Waarom kiezen voor Haruna?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {REASONS.map((reason) => (
                <article
                  key={reason.title}
                  className="rounded-2xl bg-white p-6 sm:p-7 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full min-h-[12.75rem]"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{reason.title}</h3>
                  <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">{reason.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Erkend en deskundig financieel advies</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Bij belangrijke financiële beslissingen wilt u kunnen vertrouwen op de deskundigheid van uw financieel
                adviseur.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Haruna B.V. beschikt over een AFM-vergunning. Harm Jan Schouwstra is daarnaast SEH Erkend Financieel Adviseur.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <article className="rounded-2xl bg-nbg-lighter-green/70 p-6 sm:p-8 border border-nbg-light-gray/50 flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Autoriteit Financiële Markten (AFM)</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Haruna B.V. is geregistreerd bij de Autoriteit Financiële Markten onder vergunningsnummer 12017699.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  De AFM houdt toezicht op de financiële markten en financiële dienstverlening in Nederland.
                </p>
                <div className="mt-auto pt-6">
                  <a href={AFM_REGISTER} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                    Bekijk het AFM-register
                  </a>
                </div>
              </article>
              <article className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">SEH Erkend Financieel Adviseur</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Harm Jan Schouwstra is SEH Erkend Financieel Adviseur, met registratienummer 18934.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  De erkenning stelt eisen aan vakbekwaamheid, deskundigheid en permanente educatie. Zo blijft de financieel
                  adviseur op de hoogte van relevante ontwikkelingen in de financiële dienstverlening.
                </p>
                <div className="mt-auto pt-6">
                  <a href={SEH_URL} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                    Meer over SEH
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Hoe werkt financieel advies bij Haruna?</h2>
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
                onderwerp="overig"
                plek="over-ons-stappen"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-blue font-semibold text-[15px] px-6 py-3.5 hover:bg-white/95 transition-colors"
              >
                Plan een vrijblijvend kennismakingsgesprek
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-nbg-lighter-green/60 rounded-2xl p-6 sm:p-8 lg:p-10 border border-nbg-light-gray/50">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Online financieel advies in heel Nederland</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Bij Haruna combineren wij persoonlijk financieel advies met de toegankelijkheid van online dienstverlening.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Via videobellen bespreekt u uw financiële situatie rechtstreeks met Harm Jan Schouwstra. U hoeft hiervoor niet
                naar een kantoor te reizen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Onze dienstverlening is gericht op particulieren en ondernemers in Nederland en de Nederlandse financiële
                markt.
              </p>
              <BulletList items={ONLINE_POINTS} />
              <div className="mt-6">
                <LeadButton onderwerp="overig" plek="over-ons-online" className={primaryClass}>
                  Maak een afspraak voor online financieel advies
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Transparantie over onze dienstverlening</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Wij vinden het belangrijk dat u vooraf inzicht heeft in onze dienstverlening en de bijbehorende kosten.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  In onze vergelijkingskaarten en overige documenten vindt u meer informatie over onze financiële
                  dienstverlening.
                </p>
              </div>
              <aside className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-lg font-bold m-0 mb-4">Onze documenten</h3>
                <ul className="space-y-2 list-none p-0 m-0">
                  {DOCUMENTS.map((doc) => (
                    <li key={doc.href}>
                      {doc.external ? (
                        <a href={doc.href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                          {doc.label}
                        </a>
                      ) : (
                        <Link href={doc.href} className={textLinkClass}>
                          {doc.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto rounded-2xl bg-nbg-lighter-green/60 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-6">Bedrijfsgegevens Haruna</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 m-0">
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">Statutaire naam</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">HARUNA B.V.</dd>
                </div>
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">KvK-nummer</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">24425182</dd>
                </div>
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">AFM-vergunningsnummer</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">12017699</dd>
                </div>
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">SEH-registratienummer adviseur</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">18934</dd>
                </div>
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">Vestigingsadres</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">
                    Perengaarde 57
                    <br />
                    3344 PR Hendrik-Ido-Ambacht
                    <br />
                    Nederland
                  </dd>
                </div>
                <div>
                  <dt className="text-nbg-blue font-semibold text-[15px] m-0">Contact</dt>
                  <dd className="text-nbg-blue/85 text-[16px] m-0 mt-1">
                    <a href="tel:0786849331" className={textLinkClass}>
                      078 684 93 31
                    </a>
                    <br />
                    <a href="mailto:contact@haruna.nl" className={textLinkClass}>
                      contact@haruna.nl
                    </a>
                    <br />
                    www.haruna.nl
                  </dd>
                </div>
              </dl>
              <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mt-6">
                Persoonlijk financieel advies vindt plaats op afspraak via videobellen.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-12 lg:py-16" aria-labelledby="faq-heading">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="faq-heading" className="text-nbg-blue text-2xl font-bold mb-6">
              Veelgestelde vragen over Haruna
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
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Maak vrijblijvend kennis met Haruna</h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-3">
              Een woning kopen, uw pensioen voorbereiden of meer inzicht krijgen in uw financiële mogelijkheden?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-6">
              Bespreek uw situatie met Harm Jan Schouwstra en ontdek wat Haruna voor u kan betekenen.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <LeadButton
                onderwerp="overig"
                plek="over-ons-slot"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors"
              >
                Plan een vrijblijvend gesprek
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
            <p className="text-white/85 text-[15px] m-0">Meer dan 30 jaar ervaring · Persoonlijk · Deskundig · Vertrouwelijk</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
