import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";
import { LeadButton } from "./components/lead/LeadForm";
import HeroHypotheekCalculator from "./components/HeroHypotheekCalculator";
import Footer from "./components/Footer";
import BankLogosCarousel from "./components/BankLogosCarousel";
import NewsletterForm from "./components/NewsletterForm";
import TrackedLink from "./components/TrackedLink";
import TestimonialsSection from "./components/TestimonialsSection";
import ArticleCard from "./nieuws/ArticleCard";
import { ARTICLES, type Article } from "./nieuws/articles-data";

const TITLE = "Online financieel adviseur | Hypotheek & Pensioen | Haruna";
const DESCRIPTION =
  "Online financieel advies in Nederland over hypotheken, pensioen, financieringen en verzekeringen. Persoonlijk en deskundig. Neem vrijblijvend contact op.";
const AFM_REGISTER_URL =
  "https://www.afm.nl/nl-nl/sector/registers/vergunningenregisters/financiele-dienstverleners";
const SEH_REGISTER_URL = "https://www.erkendadvies.nl/";
const VERGELIJKINGSKAARTEN = [
  {
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Hypotheek.pdf",
    label: "Vergelijkingskaart hypotheek",
  },
  {
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Risicos%20afdekken.pdf",
    label: "Vergelijkingskaart risico's afdekken",
  },
  {
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Vermogen%20opbouwen.pdf",
    label: "Vergelijkingskaart vermogen opbouwen",
  },
  {
    href: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%20Pensioenvraag%202026%20werkgever.pdf",
    label: "Vergelijkingskaart pensioenvraag werkgever",
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "online financieel adviseur",
    "online financieel advies",
    "online hypotheekadvies",
    "online pensioenadvies",
    "onafhankelijk hypotheekadvies",
    "financieel advies Nederland",
  ],
  alternates: { canonical: "https://haruna.nl" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://haruna.nl",
    type: "website",
    locale: "nl_NL",
  },
};

const primaryClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-6 py-3.5 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]";
const secondaryClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] px-6 py-3.5 hover:bg-nbg-primary hover:text-white transition-colors";
const textLinkClass = "text-nbg-green font-medium hover:underline";

const FEATURED_SLUGS = ["huis-kopen-56-plusser", "aflossingsvrije-hypotheek-nieuwe-regels-2026", "pensioen-uitstellen"];

const featuredArticles = FEATURED_SLUGS.map((slug) => ARTICLES.find((article) => article.slug === slug)).filter(
  (article): article is Article => Boolean(article)
);

const SERVICES = [
  {
    title: "Online hypotheekadvies",
    text: "Wilt u een woning kopen in Nederland, verhuizen, uw hypotheek oversluiten of uw overwaarde benutten? Wij helpen u inzicht te krijgen in uw mogelijkheden en begeleiden u bij uw hypotheekaanvraag.",
    points: [
      { label: "Hypotheek voor starters" },
      { label: "Hypotheek oversluiten" },
      { label: "Hypotheek voor ondernemers" },
      { label: "Hypotheek voor senioren", href: "/nieuws/huis-kopen-56-plusser" },
      { label: "Overwaarde benutten" },
      { label: "Verhuizen naar een andere woning" },
    ],
    href: "/hypotheken",
    label: "Meer over hypotheekadvies",
  },
  {
    title: "Persoonlijk pensioenadvies",
    text: "Weet u hoeveel inkomen u later ontvangt? Wilt u eerder stoppen met werken, langer doorwerken of uw pensioen aanvullen? Samen brengen wij uw financiële toekomst in kaart en onderzoeken wij welke mogelijkheden aansluiten bij uw wensen.",
    points: [
      { label: "Persoonlijke pensioenplanning" },
      { label: "Pensioen uitstellen", href: "/nieuws/pensioen-uitstellen" },
      { label: "Pensioen voor ondernemers en DGA's" },
      { label: "Aanvullende pensioenvoorzieningen" },
      { label: "Inzicht in uw toekomstige inkomen" },
    ],
    href: "/pensioen",
    label: "Meer over pensioenadvies",
  },
  {
    title: "Particuliere en zakelijke financiering",
    text: "Heeft u financiering nodig voor een persoonlijke investering of voor uw onderneming? Wij helpen u bij het onderzoeken van passende financieringsmogelijkheden.",
    points: [
      { label: "Zakelijke financiering", href: "/financiering" },
      { label: "Bedrijfsinvesteringen" },
      { label: "Bedrijfsauto financieren" },
      { label: "Particuliere leningen" },
      { label: "Kredietmogelijkheden" },
    ],
    href: "/financiering",
    label: "Meer over financiering",
  },
  {
    title: "Verzekeringsadvies",
    text: "Bescherm uzelf, uw gezin en uw onderneming tegen financiële risico's. Wij kijken welke verzekeringen aansluiten bij uw persoonlijke of zakelijke situatie.",
    points: [
      { label: "Particuliere verzekeringen" },
      { label: "Zakelijke verzekeringen" },
      { label: "Verzekeringen rondom uw hypotheek" },
      { label: "Financiële bescherming van uw gezin" },
      { label: "Risico's voor ondernemers" },
    ],
    href: "/verzekeringen",
    label: "Meer over verzekeringen",
  },
];

const REASONS = [
  { title: "Persoonlijk advies", text: "Uw financiële situatie, wensen en toekomstplannen staan centraal. U krijgt advies dat aansluit bij uw persoonlijke omstandigheden." },
  { title: "Deskundigheid en ervaring", text: "Jarenlange ervaring in financiële dienstverlening, gecombineerd met actuele kennis van de Nederlandse wet- en regelgeving." },
  { title: "Onafhankelijk hypotheekadvies", text: "Wij onderzoeken verschillende hypotheekmogelijkheden en kijken welke oplossing aansluit bij uw situatie." },
  { title: "Duidelijkheid over kosten", text: "Wij bespreken vooraf welke dienstverlening bij u past en welke kosten daarbij horen. Zo weet u waar u aan toe bent." },
  { title: "Online en flexibel", text: "Persoonlijk financieel advies via videobellen, zonder reistijd. Ook buiten reguliere kantoortijden zijn afspraken in overleg mogelijk." },
  { title: "Erkend financieel adviseur", text: "Haruna is SEH Erkend Financieel Adviseur en beschikt over een AFM-vergunning." },
];

const STEPS = [
  { title: "Vrijblijvend kennismaken", text: "Tijdens een eerste gesprek bespreken wij uw vragen, wensen en financiële situatie. U ontdekt wat Haruna voor u kan betekenen." },
  { title: "Uw mogelijkheden onderzoeken", text: "Wij brengen uw financiële mogelijkheden in kaart en bespreken welke dienstverlening bij uw situatie past. Ook maken wij duidelijk welke kosten hieraan verbonden zijn." },
  { title: "Persoonlijk financieel advies", text: "Besluit u verder te gaan? Dan ontvangt u advies dat aansluit bij uw persoonlijke omstandigheden, wensen en financiële toekomst." },
  { title: "Begeleiding en vervolgstappen", text: "Afhankelijk van de gekozen dienstverlening begeleiden wij u bij de uitvoering en beantwoorden wij uw vragen." },
];

const ONLINE_BENEFITS = [
  "Rechtstreeks contact met uw persoonlijke financieel adviseur",
  "Inzicht in voorwaarden, kosten en financiële risico's",
  "Flexibele afspraken via videobellen",
  "Documenten eenvoudig digitaal aanleveren",
];

const FAQS: {
  question: string;
  answer: string;
  links?: { href: string; label: string; external?: boolean }[];
}[] = [
  {
    question: "Wat doet een financieel adviseur?",
    answer: "Een financieel adviseur helpt u bij het maken van financiële keuzes rondom hypotheken, pensioen, financieringen en verzekeringen. Bij Haruna kijken wij naar uw persoonlijke omstandigheden, wensen en financiële toekomst.",
  },
  {
    question: "Wat is het verschil tussen een hypotheekadviseur en een financieel adviseur?",
    answer: "Een hypotheekadviseur richt zich voornamelijk op hypotheken en woningfinanciering. Een financieel adviseur kijkt breder naar uw financiële situatie, waaronder pensioen, verzekeringen en financieringen. Bij Haruna kunt u voor deze verschillende financiële vraagstukken terecht.",
  },
  {
    question: "Wat is het voordeel van onafhankelijk hypotheekadvies?",
    answer: "Een onafhankelijk hypotheekadviseur onderzoekt de mogelijkheden bij verschillende geldverstrekkers. Daarbij wordt niet alleen gekeken naar de hypotheekrente, maar ook naar de voorwaarden, maandlasten en uw toekomstige financiële situatie.",
  },
  {
    question: "Hoe kies ik een financieel adviseur?",
    answer: "Let bij het kiezen van een financieel adviseur op deskundigheid, ervaring, professionele kwalificaties, onafhankelijkheid en duidelijkheid over de advieskosten. Controleer ook of de financiële dienstverlener over de benodigde AFM-vergunning beschikt.",
    links: [{ href: AFM_REGISTER_URL, label: "Controleer de AFM-vergunning", external: true }],
  },
  {
    question: "Kan ik volledig online hypotheekadvies krijgen?",
    answer: "Ja. Bij Haruna kunt u persoonlijk hypotheekadvies ontvangen via videobellen. Documenten kunnen digitaal worden aangeleverd en wij begeleiden u tijdens het adviestraject.",
  },
  {
    question: "Is Haruna beschikbaar in heel Nederland?",
    answer: "Ja. Dankzij onze online dienstverlening kunnen wij particulieren en ondernemers in heel Nederland adviseren. U hoeft niet naar een fysiek kantoor te komen.",
  },
  {
    question: "Adviseert Haruna ook over woningen in het buitenland?",
    answer: "Onze hypotheekdienstverlening is gericht op de Nederlandse woningmarkt en Nederlandse geldverstrekkers.",
  },
  {
    question: "Is het eerste gesprek vrijblijvend?",
    answer: "Ja. Tijdens een vrijblijvend kennismakingsgesprek bespreken wij uw vragen en leggen wij uit wat Haruna voor u kan betekenen. Daarna bepaalt u zelf of u verder wilt.",
  },
  {
    question: "Wat kost financieel advies bij Haruna?",
    answer: "De kosten zijn afhankelijk van uw persoonlijke situatie en de dienstverlening die u nodig heeft. Tijdens het kennismakingsgesprek bespreken wij de mogelijkheden en bijbehorende kosten. Meer informatie vindt u in onze vergelijkingskaarten.",
    links: VERGELIJKINGSKAARTEN.map((kaart) => ({ href: kaart.href, label: kaart.label, external: true })),
  },
  {
    question: "Met welke geldverstrekkers werkt Haruna?",
    answer: "Wij vergelijken verschillende Nederlandse geldverstrekkers en onderzoeken welke hypotheekmogelijkheden en voorwaarden aansluiten bij uw persoonlijke situatie.",
  },
  {
    question: "Kan ik hypotheekadvies en pensioenadvies combineren?",
    answer: "Ja. Uw hypotheek en pensioen kunnen nauw met elkaar samenhangen. Vooral wanneer uw pensioenleeftijd dichterbij komt, is het belangrijk om beide onderwerpen gezamenlijk te bekijken.",
  },
  {
    question: "Helpt Haruna ook ondernemers en zzp'ers?",
    answer: "Ja. Wij adviseren ondernemers onder andere over hypotheken, zakelijke financieringen, pensioenvoorzieningen en verzekeringen.",
  },
  {
    question: "Kan ik buiten kantoortijden een afspraak maken?",
    answer: "Ja. In overleg zijn ook afspraken buiten reguliere kantoortijden mogelijk.",
  },
  {
    question: "Moet ik eerst de situatiecheck invullen?",
    answer: "Nee. U kunt rechtstreeks contact met ons opnemen. De gratis situatiecheck is een aanvullende mogelijkheid wanneer u eerst zelf inzicht wilt krijgen in uw financiële situatie.",
  },
  {
    question: "Is Haruna een erkend financieel adviseur?",
    answer: "Haruna is SEH Erkend Financieel Adviseur en beschikt over een vergunning van de Autoriteit Financiële Markten onder vergunningsnummer 12017699.",
    links: [
      { href: SEH_REGISTER_URL, label: "SEH Erkend Financieel Adviseur", external: true },
      { href: AFM_REGISTER_URL, label: "AFM-vergunningenregister", external: true },
    ],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

function BulletList({ items }: { items: Array<string | { label: string; href?: string }> }) {
  return (
    <ul className="mt-4 space-y-2 list-none p-0 m-0">
      {items.map((item) => {
        const label = typeof item === "string" ? item : item.label;
        const href = typeof item === "string" ? undefined : item.href;
        return (
          <li key={label} className="flex items-start gap-3 text-nbg-blue/85 text-[16px]">
            <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0 mt-2.5" aria-hidden />
            {href ? (
              <Link href={href} className={textLinkClass}>
                {label}
              </Link>
            ) : (
              <span>{label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="min-w-0 w-full">
        <section className="bg-nbg-lighter-green pt-4 sm:pt-8 lg:pt-10 pb-14 sm:pb-16 lg:pb-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14 items-start">
              <div className="lg:pr-4 lg:pt-1">
                <p className="text-nbg-primary font-semibold text-base uppercase tracking-wider mb-2 sm:mb-3">Onafhankelijk · Deskundig · Persoonlijk</p>
                <h1 className="text-nbg-blue text-4xl sm:text-5xl lg:text-[3rem] font-bold leading-[1.12] tracking-tight">
                  Uw online financieel adviseur in Nederland
                </h1>
                <p className="mt-3 sm:mt-4 text-nbg-blue/80 text-lg sm:text-xl max-w-xl leading-relaxed">
                  Een huis kopen, uw pensioen voorbereiden of uw financiële mogelijkheden ontdekken? Bij Haruna krijgt u persoonlijk en deskundig advies over hypotheken, pensioen, financieringen en verzekeringen.
                </p>
                <p className="mt-2 sm:mt-3 text-nbg-blue/80 text-lg max-w-xl leading-relaxed">
                  Wij helpen particulieren en ondernemers in heel Nederland. Eenvoudig via videobellen, telefonisch of per e-mail.
                </p>
                <div className="mt-5 sm:mt-6 flex flex-wrap gap-4">
                  <LeadButton onderwerp="overig" plek="home-hero" className={primaryClass}>
                    Neem vrijblijvend contact op
                  </LeadButton>
                  <Link href="/hypotheken/hypotheek-berekenen" className={secondaryClass}>
                    Hypotheek berekenen
                  </Link>
                </div>
                <p className="mt-3 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is vrijblijvend.</p>
                <p className="mt-8 text-nbg-blue/70 text-base">
                  <span className="font-semibold text-nbg-blue">Snel naar:</span>{" "}
                  <Link href="/hypotheken/hypotheek-berekenen" className="text-nbg-green font-medium hover:underline">
                    Hypotheek berekenen
                  </Link>
                  {" · "}
                  <Link href="/situatieschets" className="text-nbg-green font-medium hover:underline">
                    Gratis situatiecheck
                  </Link>
                  {" · "}
                  <Link href="/verzekeringen#schade" className="text-nbg-green font-medium hover:underline">
                    Schade melden
                  </Link>
                </p>
              </div>
              <div id="bereken" className="scroll-mt-24 min-w-0">
                <HeroHypotheekCalculator embedded variant="lead" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {["Onafhankelijk hypotheekadvies", "Persoonlijke begeleiding", "Duidelijkheid over kosten", "Online advies", "SEH Erkend Financieel Adviseur"].map(
                (item, index) => (
                  <span key={item} className="contents">
                    {index > 0 ? <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0 hidden sm:block" aria-hidden /> : null}
                    <p className="text-[17px] m-0">{item}</p>
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-3">Onze financiële dienstverlening</h2>
              <p className="text-white/80 text-[17px] leading-relaxed m-0">
                Van uw eerste woning tot uw pensioen: bij Haruna heeft u één aanspreekpunt voor uw financiële vragen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {SERVICES.map((service, index) => {
                const isGreenCard = index === 1 || index === 2;
                return (
                <article
                  key={service.href}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-white/10 ${
                    isGreenCard ? "bg-nbg-lighter-green" : "bg-white"
                  }`}
                >
                  <div className="border-l-4 border-nbg-green pl-5 mb-4">
                    <h3 className="text-nbg-blue text-xl font-bold m-0">
                      <Link href={service.href} className="hover:underline">
                        {service.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">{service.text}</p>
                  <BulletList items={service.points} />
                  <Link href={service.href} className="mt-auto pt-5 inline-flex items-center gap-1 text-nbg-green font-semibold text-[15px] hover:underline">
                    {service.label}
                    <span aria-hidden>→</span>
                  </Link>
                </article>
                );
              })}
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
                  Bij belangrijke financiële beslissingen wilt u kunnen vertrouwen op iemand die uw situatie begrijpt.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  <Link href="/over-ons" className={textLinkClass}>
                    Harm Jan Schouwstra
                  </Link>{" "}
                  helpt particulieren en ondernemers met uiteenlopende financiële vraagstukken, van het kopen van een woning tot het voorbereiden van hun pensioen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna krijgt u persoonlijke aandacht, duidelijke uitleg en deskundige begeleiding. Geen ingewikkelde verhalen, maar financieel advies waarmee u verder kunt.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Via videobellen heeft u rechtstreeks contact met uw adviseur. Ook buiten reguliere kantoortijden zijn afspraken in overleg mogelijk.
                </p>
                <LeadButton onderwerp="overig" plek="home-harmjan" className={primaryClass}>
                  Maak vrijblijvend kennis
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white pt-16 lg:pt-20 pb-0">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-nbg-lighter-green/60 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] mb-8">
              <div className="border-l-4 border-nbg-green pl-5 mb-5">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0">Onafhankelijk hypotheekadvies</h2>
              </div>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Een hypotheek afsluiten is een belangrijke financiële beslissing. Niet alleen de rente, maar ook de voorwaarden, flexibiliteit en uw toekomstige financiële situatie spelen een belangrijke rol.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Met{" "}
                <Link href="/hypotheken" className={textLinkClass}>
                  online hypotheekadvies
                </Link>{" "}
                vergelijken wij verschillende Nederlandse geldverstrekkers en onderzoeken wij welke hypotheekmogelijkheden aansluiten bij uw inkomen, wensen en toekomstplannen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Of u nu uw eerste woning koopt, ondernemer bent, wilt verhuizen of bijna met pensioen gaat: wij helpen u bij het maken van een passende keuze. Wilt u eerst zelf een indicatie? Dan kunt u uw{" "}
                <Link href="/hypotheken/hypotheek-berekenen" className={textLinkClass}>
                  hypotheek berekenen
                </Link>
                .
              </p>
              <Link href="/hypotheken" className={secondaryClass}>
                Ontdek uw hypotheekmogelijkheden
              </Link>
            </div>
          </div>
        </section>

        <BankLogosCarousel />

        {/* Erkenningen – SEH, AFM, NVB, gecertificeerd */}
        <section className="bg-white pt-1 pb-8 lg:pb-10">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center items-center gap-3">
              <a
                href={SEH_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-nbg-lighter-green/80 text-nbg-blue text-[14px] font-medium hover:underline"
              >
                <svg className="w-4 h-4 shrink-0 text-nbg-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                SEH Erkend Financieel Adviseur
              </a>
              <a
                href={AFM_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-nbg-lighter-green/80 text-nbg-blue text-[14px] font-medium hover:underline"
              >
                <svg className="w-4 h-4 shrink-0 text-nbg-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Vergunninghouder AFM
              </a>
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-nbg-lighter-green/80 text-nbg-blue text-[14px] font-medium">
                <svg className="w-4 h-4 shrink-0 text-nbg-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Lid van de NVB
              </div>
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-nbg-lighter-green/80 text-nbg-blue text-[14px] font-medium">
                <svg className="w-4 h-4 shrink-0 text-nbg-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Gecertificeerd hypotheekadviseur
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-14 lg:py-16">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center">
              <div>
                <p className="text-white text-3xl lg:text-4xl font-bold m-0 tracking-tight">800+</p>
                <p className="text-white/80 text-[15px] m-0 mt-2">Klanten geholpen</p>
              </div>
              <div>
                <p className="text-white text-3xl lg:text-4xl font-bold m-0 tracking-tight">30+</p>
                <p className="text-white/80 text-[15px] m-0 mt-2">Jaar ervaring</p>
              </div>
              <div>
                <p className="text-white text-3xl lg:text-4xl font-bold m-0 tracking-tight">4,9</p>
                <p className="text-white/80 text-[15px] m-0 mt-2">Sterren beoordeling</p>
              </div>
              <div>
                <p className="text-white text-3xl lg:text-4xl font-bold m-0 tracking-tight">Onafhankelijk</p>
                <p className="text-white/80 text-[15px] m-0 mt-2">hypotheekadvies</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-8">Waarom kiezen voor Haruna?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {REASONS.map((reason) => (
                <article key={reason.title} className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50">
                  <h3 className="text-nbg-blue text-lg font-bold m-0 mb-2">{reason.title}</h3>
                  <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0">{reason.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <div className="bg-nbg-lighter-green/60 rounded-2xl p-6 sm:p-8 lg:p-10 border border-nbg-light-gray/50 flex flex-col h-full">
                <div className="border-l-4 border-nbg-green pl-5 mb-5">
                  <h2 className="text-nbg-blue text-xl lg:text-2xl font-bold m-0">Online financieel advies in heel Nederland</h2>
                </div>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna krijgt u persoonlijk financieel advies via videobellen, zonder naar een kantoor te reizen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-4">
                  Wij helpen particulieren, zzp&apos;ers en ondernemers in heel Nederland met hypotheken, pensioen, financieringen en verzekeringen.
                </p>
                <BulletList items={ONLINE_BENEFITS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="overig" plek="home-online" className={primaryClass}>
                    Neem vrijblijvend contact op
                  </LeadButton>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-nbg-light-gray/50 flex flex-col h-full">
                <div className="border-l-4 border-nbg-green pl-5 mb-5">
                  <h2 className="text-nbg-blue text-xl lg:text-2xl font-bold m-0">Liever eerst zelf uw financiële situatie onderzoeken?</h2>
                </div>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Met de gratis situatiecheck van Haruna brengt u stap voor stap uw financiële situatie in kaart.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-4">Na het invullen ontvangt u een PDF met indicaties en mogelijke vervolgstappen.</p>
                <BulletList items={["Gratis en vrijblijvend", "Ongeveer 20 minuten", "Inzicht in uw financiële mogelijkheden", "Een goede voorbereiding op een adviesgesprek"]} />
                <p className="text-nbg-blue/80 text-[17px] leading-relaxed m-0 mt-4 mb-6">
                  U hoeft de situatiecheck niet in te vullen om contact met ons op te nemen.
                </p>
                <div className="mt-auto pt-2">
                  <Link href="/situatieschets" className={secondaryClass}>
                    Start de gratis situatiecheck
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-8">Hoe werkt financieel advies bij Haruna?</h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 list-none p-0 m-0">
              {STEPS.map((step, index) => (
                <li key={step.title} className={`rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] ${index % 2 === 0 ? "bg-white" : "bg-nbg-lighter-green"}`}>
                  <p className="text-nbg-green font-bold text-sm m-0 mb-2">{index + 1}</p>
                  <h3 className="text-nbg-blue text-lg font-bold m-0 mb-2">{step.title}</h3>
                  <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0">{step.text}</p>
                </li>
              ))}
            </ol>
            <LeadButton onderwerp="overig" plek="home-stappen" className={`${primaryClass} mt-8`}>
              Vraag een vrijblijvend kennismakingsgesprek aan
            </LeadButton>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-12 lg:py-16">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
              <div className="max-w-2xl">
                <h2 className="text-nbg-blue text-2xl font-bold m-0 mb-2">Financiële kennis en praktische tips</h2>
                <p className="text-nbg-blue/75 text-[16px] m-0">
                  Blijf op de hoogte van ontwikkelingen rondom hypotheken, pensioen, financieringen en verzekeringen in Nederland.
                </p>
              </div>
              <Link href="/nieuws" className="text-nbg-primary font-semibold text-[16px] hover:underline">
                Bekijk alle artikelen
              </Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 list-none p-0 m-0 items-stretch">
              <li className="flex">
                <article className="bg-nbg-blue text-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] h-full flex flex-col p-6 w-full">
                  <h3 className="text-white text-lg font-bold m-0">
                    <Link href="/hypotheken/hypotheek-berekenen" className="hover:text-nbg-lighter-green">
                      Hypotheek berekenen
                    </Link>
                  </h3>
                  <p className="mt-2 text-white/80 text-[15px] leading-relaxed flex-1">
                    Ontdek hoe uw inkomen, hypotheekrente en looptijd invloed hebben op uw hypotheekmogelijkheden en maandlasten.
                  </p>
                  <Link href="/hypotheken/hypotheek-berekenen" className="mt-4 text-white font-semibold text-[15px] hover:underline">
                    Bereken uw hypotheek →
                  </Link>
                </article>
              </li>
              {featuredArticles.map((article) => (
                <li key={article.slug} className="flex">
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <TestimonialsSection />

        <section className="bg-white py-12 lg:py-16" aria-labelledby="faq-heading">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="faq-heading" className="text-nbg-blue text-2xl font-bold mb-6">
              Veelgestelde vragen over online financieel advies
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
                              <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-nbg-green font-medium hover:underline">
                                {link.label} →
                              </a>
                            ) : (
                              <Link href={link.href} className="text-nbg-green font-medium hover:underline">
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-white text-xl lg:text-2xl font-bold m-0 mb-2">Goed voorbereid op uw hypotheekaanvraag</h2>
                <p className="text-white/90 text-[17px] m-0 mb-2">Wilt u weten welke documenten u nodig heeft voor een hypotheekaanvraag in Nederland?</p>
                <p className="text-white/90 text-[17px] m-0">Bekijk onze gratis hypotheekchecklist en bereid u goed voor op uw hypotheekaanvraag of adviesgesprek.</p>
              </div>
              <Link href="/hypotheek-checklist" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors shrink-0">
                Bekijk de hypotheekchecklist
              </Link>
            </div>
          </div>
        </section>

        <section className="pt-12 pb-8 lg:pt-16">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center">
              <div className="flex flex-shrink-0 flex-col items-center gap-3">
                <div className="w-40 h-40 lg:w-[230px] lg:h-[230px] rounded-full overflow-hidden bg-nbg-light-gray ring-4 ring-nbg-lighter-green/50">
                  <img
                    src="https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/harmjan%20schouwstra.png"
                    alt="Harm Jan Schouwstra, financieel adviseur bij Haruna"
                    width={230}
                    height={230}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Link href="/over-ons" className="text-nbg-blue font-medium text-[17px] hover:underline">
                  Harm Jan Schouwstra
                </Link>
              </div>
              <div className="flex-1">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold mb-4">Laten we uw financiële mogelijkheden bespreken</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-2">
                  Heeft u een vraag over uw hypotheek, pensioen, financiering of verzekeringen? Of wilt u weten welke financiële mogelijkheden u heeft?
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-5">Neem gerust contact op. Wij denken graag met u mee.</p>
                <p className="text-nbg-blue/70 text-[15px] m-0 mb-6">Uw persoonlijk financieel adviseur</p>
                <div className="flex flex-wrap gap-3 mb-5">
                  <LeadButton onderwerp="overig" plek="home-slot" className={primaryClass}>
                    Neem vrijblijvend contact op
                  </LeadButton>
                  <TrackedLink href="tel:0786849331" event="telefoon_click" eventData={{ plek: "home" }} className={secondaryClass}>
                    Bel 078 684 93 31
                  </TrackedLink>
                </div>
                <p className="m-0 mb-2">
                  <TrackedLink href="mailto:contact@haruna.nl" event="email_click" eventData={{ plek: "home" }} className="text-nbg-green font-semibold hover:underline">
                    contact@haruna.nl
                  </TrackedLink>
                </p>
                <p className="text-nbg-blue/70 text-[15px] m-0">Persoonlijk · Deskundig · Vertrouwelijk</p>
                <p className="text-nbg-blue/70 text-[15px] m-0 mt-1">Online via videobellen, telefonisch of per e-mail.</p>
                <div className="mt-4 pt-4 border-t border-nbg-light-gray flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-nbg-lighter-green/80 text-nbg-blue px-4 py-2 text-[15px] font-medium">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-nbg-green/15 text-nbg-green">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </span>
                    Veilig & vertrouwd
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-nbg-lighter-green/80 text-nbg-blue px-4 py-2 text-[15px] font-medium">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-nbg-green/15 text-nbg-green">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </span>
                    Uw gegevens worden vertrouwelijk behandeld
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-12">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-white text-2xl font-bold m-0 mb-2">Op de hoogte blijven?</h2>
            <p className="text-white/90 text-[16px] m-0 mb-5">
              Ontvang praktische inzichten over hypotheken, pensioen en andere financiële onderwerpen in Nederland.
            </p>
            <NewsletterForm
              source="nieuws"
              variant="nieuws"
              id="home-newsletter-email"
              inputClassName="w-full rounded-lg border border-white bg-white px-4 py-3 text-nbg-blue placeholder:text-nbg-blue/45 text-[15px] focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
              buttonClassName="rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 w-full sm:w-auto sm:self-start hover:bg-white/90 transition-colors disabled:opacity-60"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
