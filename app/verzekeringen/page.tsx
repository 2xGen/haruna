import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import Footer from "../components/Footer";

const TITLE = "Onafhankelijk verzekeringsadvies | Zakelijk & Particulier | Haruna";
const DESCRIPTION =
  "Onafhankelijk verzekeringsadvies voor particulieren en ondernemers. Advies over schadeverzekeringen, bedrijfsverzekeringen en verzekeringen bij uw hypotheek.";
const PAGE_URL = "https://haruna.nl/verzekeringen";
const VERGELIJKINGSKAART_RISICO =
  "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Risicos%20afdekken.pdf";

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

const OVERVIEW_ITEMS = [
  "Particuliere verzekeringen",
  "Zakelijke verzekeringen",
  "Schadeverzekeringen",
  "Verzekeringen bij uw hypotheek",
  "Risicoverzekeringen",
  "Verzekeringspakketten en beheer",
];

const MAIN_CATEGORIES = [
  {
    title: "Particuliere verzekeringen",
    paragraphs: [
      "Bescherm uw woning, bezittingen en gezin tegen onverwachte financiële gevolgen.",
      "Wij adviseren over woonhuisverzekeringen, inboedelverzekeringen, aansprakelijkheid, rechtsbijstand en andere verzekeringen voor uw dagelijks leven.",
    ],
    cta: "Bespreek uw particuliere verzekeringen",
    plek: "verzekeringen-particulier",
  },
  {
    title: "Zakelijke verzekeringen",
    paragraphs: [
      "Als ondernemer wilt u uw bedrijf beschermen tegen financiële risico's.",
      "Wij kijken samen met u naar de risico's binnen uw onderneming en adviseren over passende verzekeringen voor uw bedrijf, bezittingen en personeel.",
    ],
    cta: "Bespreek uw bedrijfsverzekeringen",
    plek: "verzekeringen-zakelijk",
  },
  {
    title: "Verzekeringen bij uw hypotheek",
    paragraphs: [
      "Bij het kopen van een woning of aanpassen van uw hypotheek is het belangrijk om ook naar uw verzekeringen te kijken.",
      "Wij adviseren over risicoverzekeringen en andere verzekeringsmogelijkheden die aansluiten bij uw hypotheek en financiële situatie.",
    ],
    cta: "Bespreek uw hypotheekverzekeringen",
    plek: "verzekeringen-hypotheek-kaart",
  },
];

const PRIVATE_CATEGORIES = [
  {
    title: "Woonhuis- en inboedelverzekering",
    paragraphs: [
      "Bescherm uw woning en persoonlijke bezittingen tegen verzekerde schade, bijvoorbeeld door brand, storm of diefstal.",
      "Wij helpen u inzicht te krijgen in de dekking, voorwaarden en verzekeringsmogelijkheden die bij uw woonsituatie passen.",
    ],
  },
  {
    title: "Aansprakelijkheidsverzekering",
    paragraphs: [
      "Wanneer u per ongeluk schade veroorzaakt aan anderen of hun bezittingen, kunnen daar financiële gevolgen aan verbonden zijn.",
      "Wij adviseren over een particuliere aansprakelijkheidsverzekering die aansluit bij uw persoonlijke situatie.",
    ],
  },
  {
    title: "Autoverzekering",
    paragraphs: [
      "Een passende autoverzekering hangt onder andere af van uw voertuig, gebruik en gewenste dekking.",
      "Wij helpen u inzicht te krijgen in de verzekeringsmogelijkheden, voorwaarden en kosten.",
    ],
  },
  {
    title: "Rechtsbijstandverzekering",
    paragraphs: [
      "Een juridisch conflict kan onverwachte kosten met zich meebrengen.",
      "Wij adviseren over rechtsbijstandverzekeringen en de mogelijkheden om juridische risico's binnen uw persoonlijke situatie af te dekken.",
    ],
  },
  {
    title: "Ongevallenverzekering",
    paragraphs: [
      "Een ongeval kan financiële gevolgen hebben voor u en uw gezin.",
      "Wij helpen u inzicht te krijgen in de mogelijkheden van een ongevallenverzekering en welke dekking aansluit bij uw persoonlijke omstandigheden.",
    ],
  },
  {
    title: "Reisverzekering",
    paragraphs: [
      "Gaat u regelmatig op vakantie of maakt u af en toe een reis?",
      "Wij adviseren over reisverzekeringen en helpen u bepalen welke dekking past bij uw reisgedrag en persoonlijke situatie.",
    ],
  },
];

const BUSINESS_CATEGORIES = [
  {
    title: "Brand, diefstal en overval",
    paragraphs: [
      "Brand, diefstal of een overval kunnen grote financiële gevolgen hebben voor uw onderneming.",
      "Wij adviseren over verzekeringsmogelijkheden die aansluiten bij de risico's en omstandigheden van uw bedrijf.",
    ],
  },
  {
    title: "Schade aan bedrijfspand en inventaris",
    paragraphs: [
      "Uw bedrijfspand, inventaris en bedrijfsmiddelen vormen een belangrijk onderdeel van uw onderneming.",
      "Wij helpen u inzicht te krijgen in passende schadeverzekeringen voor uw zakelijke bezittingen en de bijbehorende dekking.",
    ],
  },
  {
    title: "Juridische risico's",
    paragraphs: [
      "Juridische conflicten kunnen leiden tot onverwachte kosten en gevolgen voor uw bedrijfsvoering.",
      "Wij adviseren over verzekeringsmogelijkheden om juridische risico's binnen uw onderneming af te dekken.",
    ],
  },
  {
    title: "Ziekte en ongevallen",
    paragraphs: [
      "Ziekte of een ongeval van uzelf of uw personeel kan financiële gevolgen hebben voor uw onderneming.",
      "Wij denken met u mee over passende verzekeringen en voorzieningen die aansluiten bij uw zakelijke situatie.",
    ],
  },
];

const MORTGAGE_PRODUCTS = [
  "Spaarverzekeringen",
  "Risicoverzekeringen",
  "Hypotheekrisicoverzekeringen",
  "Uitvaartverzekeringen",
  "Studieverzekeringen",
];

const DAMAGE_EXAMPLES = [
  "Woonhuisverzekeringen",
  "Inboedelverzekeringen",
  "Autoverzekeringen",
  "Aansprakelijkheidsverzekeringen",
  "Zakelijke schadeverzekeringen",
];

const PACKAGE_POINTS = [
  "Meer overzicht over uw verzekeringen",
  "Minder afzonderlijke administratie",
  "Mogelijk pakketkorting",
  "Inzicht in uw totale verzekeringskosten",
  "Centraal beheer van uw verzekeringen",
];

const ATTENTION_POINTS = [
  "Uw persoonlijke of zakelijke risico's",
  "Uw bestaande verzekeringen",
  "De gewenste verzekeringsdekking",
  "De premie en totale verzekeringskosten",
  "Het eigen risico",
  "De polisvoorwaarden en uitsluitingen",
  "Mogelijke overlap tussen verzekeringen",
  "Veranderingen in uw persoonlijke of zakelijke situatie",
];

const CLAIM_POINTS = [
  "Uw naam",
  "Uw polisnummer",
  "Een korte omschrijving van de schade",
  "De datum waarop de schade is ontstaan",
  "Eventuele relevante foto's of documenten",
];

const STEPS = [
  {
    title: "Vrijblijvend kennismakingsgesprek",
    text: "Wij bespreken uw verzekeringsvraag, persoonlijke of zakelijke situatie en de risico's waarover u advies wilt.",
  },
  {
    title: "Inzicht in uw verzekeringen",
    text: "Samen bekijken wij uw bestaande verzekeringen, gewenste dekking en financiële aandachtspunten.",
  },
  {
    title: "Persoonlijk verzekeringsadvies",
    text: "Wij bespreken passende verzekeringsmogelijkheden, voorwaarden, kosten en eventuele vervolgstappen.",
  },
];

const ADVISOR_POINTS = [
  "Onafhankelijk financieel advies",
  "SEH Erkend Financieel Adviseur",
  "Financiële dienstverlening onder AFM-vergunning",
  "Particulier en zakelijk verzekeringsadvies",
  "Persoonlijk advies via videobellen",
];

const ONLINE_BENEFITS = [
  "Rechtstreeks contact met uw financieel adviseur",
  "Geen reistijd of kantoorbezoek nodig",
  "Flexibele afspraken",
  "Persoonlijke uitleg over uw verzekeringen",
  "Advies afgestemd op uw situatie",
];

const GUIDES = [
  {
    title: "Welke verzekeringen heeft uw onderneming nodig?",
    text: "Ontdek welke zakelijke verzekeringen relevant kunnen zijn voor ondernemers en waar u op moet letten bij het afdekken van bedrijfsrisico's.",
    href: "/nieuws/welke-verzekeringen-heeft-uw-onderneming-nodig",
  },
  {
    title: "Verzekeringen bij uw hypotheek",
    text: "Lees meer over risicoverzekeringen, spaarverzekeringen en andere verzekeringen die een rol kunnen spelen bij uw hypotheek.",
    href: "/nieuws/verzekeringen-bij-uw-hypotheek",
  },
  {
    title: "Wat kunt u als particulier verzekeren?",
    text: "Ontdek welke particuliere verzekeringen er zijn voor uw woning, bezittingen, aansprakelijkheid, auto en dagelijks leven.",
    href: "/nieuws/wat-kunt-u-als-particulier-verzekeren",
  },
];

const FAQS = [
  {
    question: "Wat doet een onafhankelijk verzekeringsadviseur?",
    answer:
      "Een onafhankelijk verzekeringsadviseur helpt u inzicht te krijgen in uw verzekeringsbehoefte, mogelijke dekking, kosten en voorwaarden. Het advies wordt afgestemd op uw persoonlijke of zakelijke situatie.",
  },
  {
    question: "Welke particuliere verzekeringen heb ik nodig?",
    answer:
      "Dat hangt af van uw woonsituatie, gezin, bezittingen en financiële risico's. Veelvoorkomende particuliere verzekeringen zijn woonhuis-, inboedel-, aansprakelijkheids- en autoverzekeringen.",
  },
  {
    question: "Welke verzekeringen heb ik nodig als ondernemer?",
    answer:
      "De benodigde bedrijfsverzekeringen hangen af van uw werkzaamheden, bedrijfsmiddelen, personeel en zakelijke risico's. Een verzekeringsgesprek helpt u inzicht te krijgen in welke verzekeringen relevant zijn.",
  },
  {
    question: "Wat is het verschil tussen een schadeverzekering en een risicoverzekering?",
    answer:
      "Een schadeverzekering biedt binnen de polisvoorwaarden dekking tegen bepaalde financiële schade. Een risicoverzekering kan een afgesproken uitkering bieden wanneer een specifieke verzekerde gebeurtenis plaatsvindt.",
  },
  {
    question: "Wat is het verschil tussen een woonhuisverzekering en een inboedelverzekering?",
    answer:
      "Een woonhuisverzekering, ook wel opstalverzekering genoemd, verzekert doorgaans de woning zelf. Een inboedelverzekering biedt dekking voor persoonlijke bezittingen in uw woning, afhankelijk van de polisvoorwaarden.",
  },
  {
    question: "Welke verzekeringen horen bij een hypotheek?",
    answer:
      "Dat hangt af van uw hypotheekvoorwaarden en persoonlijke situatie. Een woonhuisverzekering en bepaalde risicoverzekeringen kunnen hierbij een belangrijke rol spelen.",
  },
  {
    question: "Kan ik meerdere verzekeringen in één pakket afsluiten?",
    answer:
      "Ja. Bij Haruna kunt u advies krijgen over afzonderlijke verzekeringen en verzekeringspakketten. Een pakket kan meer overzicht en mogelijk een premiekorting bieden.",
  },
  {
    question: "Kan ik mijn bestaande verzekeringen laten beoordelen?",
    answer:
      "Ja. Wij bekijken samen met u uw bestaande verzekeringen, dekking en financiële risico's om inzicht te krijgen in de mogelijkheden.",
  },
  {
    question: "Regelt Haruna ook het beheer van mijn verzekeringen?",
    answer: "Ja. Haruna verzorgt het beheer van uw verzekeringen, zodat u hiervoor een centraal aanspreekpunt heeft.",
  },
  {
    question: "Hoe kan ik schade melden?",
    answer:
      "U kunt uw schade melden via schade@haruna.nl. Vermeld uw polisnummer en een korte omschrijving van de schade.",
  },
  {
    question: "Wat kost verzekeringsadvies?",
    answer:
      "De kosten hangen af van uw verzekeringsvraag en de benodigde dienstverlening. Tijdens een vrijblijvend kennismakingsgesprek bespreken wij uw situatie en de mogelijke vervolgstappen.",
  },
  {
    question: "Kan ik online verzekeringsadvies krijgen?",
    answer:
      "Ja. Bij Haruna kunt u uw particuliere of zakelijke verzekeringen bespreken tijdens een persoonlijk videogesprek.",
  },
  {
    question: "Is het eerste verzekeringsgesprek vrijblijvend?",
    answer:
      "Ja. Het eerste kennismakingsgesprek is gratis en vrijblijvend. U beslist daarna of u gebruik wilt maken van verdere dienstverlening.",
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
        { "@type": "ListItem", position: 2, name: "Verzekeringen", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Onafhankelijk verzekeringsadvies",
      serviceType: "Verzekeringsadvies",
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

export default function VerzekeringenPage() {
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
                <li className="text-nbg-blue font-medium">Verzekeringen</li>
              </ol>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-start">
              <div>
                <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">
                  Onafhankelijk · Persoonlijk · Deskundig
                </p>
                <h1 className="text-nbg-blue text-[1.85rem] sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] max-w-2xl">
                  Onafhankelijk verzekeringsadvies in Nederland
                </h1>
                <p className="mt-3 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Uw woning, gezin of onderneming goed verzekeren? Bij Haruna krijgt u persoonlijk advies over particuliere
                  verzekeringen, zakelijke verzekeringen en verzekeringen bij uw hypotheek.
                </p>
                <p className="mt-2 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Online verzekeringsadvies, afgestemd op uw financiële situatie en de risico&apos;s die u wilt afdekken.
                </p>
                <div className="mt-5 flex flex-wrap lg:flex-nowrap gap-3">
                  <LeadButton
                    onderwerp="verzekeringen"
                    plek="verzekeringen-hero"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]"
                  >
                    Vraag vrijblijvend verzekeringsadvies aan
                  </LeadButton>
                  <Link
                    href="#schade"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] px-5 py-3 hover:bg-nbg-primary hover:text-white transition-colors"
                  >
                    Schade melden
                  </Link>
                </div>
                <p className="mt-2 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is vrijblijvend.</p>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <h3 className="text-nbg-blue font-bold text-lg m-0 mb-3">Waar kunnen wij u mee helpen?</h3>
                <ul className="space-y-1.5 mb-5 text-nbg-blue/85 text-sm list-none p-0 m-0">
                  {OVERVIEW_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <LeadButton
                  onderwerp="verzekeringen"
                  plek="verzekeringen-overzicht"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 w-full hover:bg-nbg-green/90 transition-colors"
                >
                  Bespreek uw verzekeringen
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {[
                "Onafhankelijk verzekeringsadvies",
                "Zakelijk & particulier",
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
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Verzekeringsadvies voor uw persoonlijke en zakelijke situatie
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Welke verzekeringen heeft u nodig en welke risico&apos;s wilt u afdekken? Bij Haruna kijken wij naar uw
                persoonlijke of zakelijke situatie en helpen wij u passende verzekeringsmogelijkheden te vinden.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {MAIN_CATEGORIES.map((category) => (
                <article
                  key={category.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{category.title}</h3>
                  {category.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
                      {paragraph}
                    </p>
                  ))}
                  <div className="mt-auto pt-4">
                    <LeadButton onderwerp="verzekeringen" plek={category.plek} className={cardCtaClass}>
                      {category.cta}
                    </LeadButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="particulier" className="bg-nbg-lighter-green py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Particuliere verzekeringen voor uw woning en dagelijks leven
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Een passende particuliere verzekering helpt u de financiële gevolgen van onverwachte gebeurtenissen te
                beperken.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Bij Haruna krijgt u advies over verschillende particuliere schadeverzekeringen en andere verzekeringen voor uw
                persoonlijke situatie.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {PRIVATE_CATEGORIES.map((category) => (
                <article
                  key={category.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full min-h-[22rem] shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{category.title}</h3>
                  {category.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <div className="mt-8">
              <LeadButton onderwerp="verzekeringen" plek="verzekeringen-particulier-grid" className={primaryClass}>
                Vraag advies over uw particuliere verzekeringen
              </LeadButton>
            </div>
          </div>
        </section>

        <section id="zakelijk" className="bg-white py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Zakelijke verzekeringen voor ondernemers</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Als ondernemer krijgt u te maken met uiteenlopende financiële en bedrijfsrisico&apos;s. Schade aan uw
                bedrijfspand, diefstal, juridische conflicten of ziekte kunnen gevolgen hebben voor uw onderneming.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Bij Haruna kijken wij samen met u welke risico&apos;s relevant zijn en welke zakelijke verzekeringen daarbij
                passen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {BUSINESS_CATEGORIES.map((category) => (
                <article
                  key={category.title}
                  className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50 bg-white"
                >
                  <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">{category.title}</h3>
                  {category.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <div className="mt-8">
              <LeadButton onderwerp="verzekeringen" plek="verzekeringen-zakelijk-grid" className={primaryClass}>
                Vraag vrijblijvend advies over bedrijfsverzekeringen
              </LeadButton>
            </div>
          </div>
        </section>

        <section id="hypotheek" className="bg-nbg-lighter-green py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Verzekeringen bij uw hypotheek</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een hypotheek afsluiten gaat verder dan het financieren van uw woning. Ook uw inkomen, gezinssituatie en
                  financiële zekerheid spelen een belangrijke rol.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna bekijken wij uw hypotheek en verzekeringsbehoefte in samenhang.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Welke verzekeringen passend zijn, hangt af van uw persoonlijke situatie, bestaande voorzieningen en de
                  financiële risico&apos;s die u wilt afdekken.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                  Wilt u een woning kopen, uw hypotheek oversluiten of uw bestaande verzekeringen opnieuw bekijken? Lees ook
                  meer over ons{" "}
                  <Link href="/hypotheken" className={textLinkClass}>
                    onafhankelijk hypotheekadvies
                  </Link>
                  .
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3">
                  Voor vragen over uw inkomen later kunt u ook terecht bij ons{" "}
                  <Link href="/pensioen" className={textLinkClass}>
                    pensioenadvies
                  </Link>
                  .
                </p>
              </div>
              <aside className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Wij adviseren onder andere over:</p>
                <BulletList items={MORTGAGE_PRODUCTS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="verzekeringen" plek="verzekeringen-hypotheek" className={`${primaryClass} w-full text-center`}>
                    Bespreek uw hypotheek en verzekeringen
                  </LeadButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Schadeverzekeringen en risicoverzekeringen</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Verzekeringen kunnen verschillende doelen hebben. Het is daarom belangrijk om te begrijpen welke risico&apos;s
                een verzekering afdekt en onder welke voorwaarden u verzekerd bent.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <article className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Wat is een schadeverzekering?</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Een schadeverzekering biedt binnen de polisvoorwaarden dekking tegen bepaalde financiële schade.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">Voorbeelden zijn:</p>
                <BulletList items={DAMAGE_EXAMPLES} />
              </article>
              <article className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Wat is een risicoverzekering?</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een risicoverzekering kan financiële bescherming bieden wanneer een vooraf bepaalde gebeurtenis plaatsvindt,
                  bijvoorbeeld overlijden.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Welke risicoverzekering passend is, hangt af van uw inkomen, gezinssituatie, financiële verplichtingen en
                  bestaande voorzieningen.
                </p>
              </article>
            </div>
            <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-8">
              Haruna helpt u inzicht te krijgen in de verschillen tussen verzekeringen en welke mogelijkheden aansluiten bij uw
              situatie.
            </p>
            <div className="mt-6">
              <LeadButton onderwerp="verzekeringen" plek="verzekeringen-schade-risico" className={primaryClass}>
                Bespreek welke verzekeringen bij u passen
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                  Uw verzekeringen in één pakket of afzonderlijk afsluiten
                </h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Heeft u meerdere particuliere verzekeringen? Dan kunt u ervoor kiezen om deze afzonderlijk of in een
                  verzekeringspakket af te sluiten.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Een verzekeringspakket is niet automatisch voordeliger of beter dan afzonderlijke verzekeringen. De dekking,
                  voorwaarden en totale kosten blijven belangrijk.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Bij Haruna adviseren wij over beide mogelijkheden en verzorgen wij het beheer van uw verzekeringen.
                </p>
              </div>
              <aside className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Een verzekeringspakket kan voordelen bieden, zoals:</p>
                <BulletList items={PACKAGE_POINTS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="verzekeringen" plek="verzekeringen-pakket" className={`${primaryClass} w-full text-center`}>
                    Vraag een persoonlijke verzekeringsberekening aan
                  </LeadButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 lg:gap-10 items-stretch">
                <div>
                  <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                    Waar moet u op letten bij het afsluiten van een verzekering?
                  </h2>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                    Een passende verzekering draait om meer dan alleen de premie. Ook de dekking, voorwaarden en eventuele
                    uitsluitingen bepalen welke bescherming u daadwerkelijk heeft.
                  </p>
                  <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                    Zo krijgt u meer inzicht in welke verzekeringen aansluiten bij uw behoeften.
                  </p>
                </div>
                <aside className="rounded-2xl bg-white p-6 sm:p-7 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                  <h3 className="text-nbg-blue text-lg font-bold m-0">Bij verzekeringsadvies kijken wij onder andere naar:</h3>
                  <BulletList items={ATTENTION_POINTS} />
                </aside>
              </div>
              <div className="mt-6">
                <LeadButton onderwerp="verzekeringen" plek="verzekeringen-letten" className={primaryClass}>
                  Laat uw verzekeringen beoordelen
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Hoe werkt verzekeringsadvies bij Haruna?</h2>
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
                onderwerp="verzekeringen"
                plek="verzekeringen-stappen"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-blue font-semibold text-[15px] px-6 py-3.5 hover:bg-white/95 transition-colors"
              >
                Plan een vrijblijvend verzekeringsgesprek
              </LeadButton>
            </div>
          </div>
        </section>

        <section id="schade" className="bg-white py-16 lg:py-20 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Schade melden bij Haruna</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Heeft u schade en loopt uw verzekering via Haruna? Meld uw schade dan zo snel mogelijk bij ons.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Vermeld in uw e-mail:</p>
                <BulletList items={CLAIM_POINTS} />
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Wij verwerken uw schademelding en nemen contact met u op. Binnen drie werkdagen ontvangt u een bevestiging
                  met een schadenummer waarmee u de voortgang kunt volgen.
                </p>
              </div>
              <aside className="rounded-2xl bg-nbg-lighter-green/70 p-6 sm:p-8 border border-nbg-light-gray/50 flex flex-col h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Schade melden</h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Heeft u schade en loopt uw verzekering via Haruna? Meld uw schade dan zo snel mogelijk bij ons.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Wij verwerken uw schademelding en nemen contact met u op. Binnen drie werkdagen ontvangt u een bevestiging
                  met een schadenummer waarmee u de voortgang kunt volgen.
                </p>
                <div className="mt-auto pt-6">
                  <a href="mailto:schade@haruna.nl" className={`${primaryClass} w-full text-center`}>
                    Meld uw schade via e-mail
                  </a>
                  <p className="mt-3 mb-0">
                    <a href="mailto:schade@haruna.nl" className={textLinkClass}>
                      schade@haruna.nl
                    </a>
                  </p>
                </div>
              </aside>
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
                  Een passende verzekering begint met inzicht in uw persoonlijke of zakelijke risico&apos;s.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Harm Jan Schouwstra helpt particulieren en ondernemers bij het beoordelen van hun verzekeringsbehoefte en het
                  vinden van passende verzekeringsmogelijkheden.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna heeft u rechtstreeks contact met uw financieel adviseur en ontvangt u advies dat aansluit bij uw
                  situatie.
                </p>
                <BulletList items={ADVISOR_POINTS} />
                <div className="mt-6 flex flex-wrap gap-4">
                  <LeadButton onderwerp="verzekeringen" plek="verzekeringen-harmjan" className={primaryClass}>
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
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Online verzekeringsadvies in heel Nederland</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Bij Haruna bespreekt u uw particuliere of zakelijke verzekeringen eenvoudig via videobellen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                U hoeft hiervoor niet naar een kantoor te reizen. Samen met uw financieel adviseur bekijkt u uw bestaande
                verzekeringen, gewenste dekking en financiële mogelijkheden.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Onze dienstverlening is gericht op particulieren en ondernemers in Nederland.
              </p>
              <h3 className="text-nbg-blue text-lg font-bold m-0 mt-6">De voordelen van online verzekeringsadvies</h3>
              <BulletList items={ONLINE_BENEFITS} />
              <div className="mt-6">
                <LeadButton onderwerp="verzekeringen" plek="verzekeringen-online" className={primaryClass}>
                  Vraag vrijblijvend verzekeringsadvies aan
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto rounded-2xl bg-white p-6 sm:p-8 lg:p-10 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Wat kost verzekeringsadvies?</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                De kosten zijn afhankelijk van uw verzekeringsvraag en de dienstverlening die u nodig heeft.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Tijdens het vrijblijvende kennismakingsgesprek bespreken wij uw situatie en de mogelijkheden voor verdere
                dienstverlening.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Voor meer informatie over onze dienstverlening en kosten kunt u onze vergelijkingskaart bekijken.
              </p>
              <a href={VERGELIJKINGSKAART_RISICO} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                Bekijk de vergelijkingskaart Risico&apos;s Afdekken
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Praktische gidsen over verzekeringen</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Wilt u meer weten over particuliere verzekeringen, zakelijke risico&apos;s of verzekeringen bij uw hypotheek?
                Lees onze praktische artikelen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                    Lees meer →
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
              Veelgestelde vragen over verzekeringsadvies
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
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Bespreek uw verzekeringen</h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-3">
              Wilt u weten of uw woning, gezin of onderneming passend verzekerd is? Of wilt u meer inzicht in uw bestaande
              verzekeringen en verzekeringskosten?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-6">
              Bespreek uw situatie met Harm Jan Schouwstra en ontdek welke verzekeringsmogelijkheden bij u passen.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <LeadButton
                onderwerp="verzekeringen"
                plek="verzekeringen-slot"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors"
              >
                Vraag vrijblijvend verzekeringsadvies aan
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
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Vraag een vrijblijvend verzekeringsgesprek aan
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Laat uw gegevens achter. Wij nemen contact met u op om uw verzekeringsvraag te bespreken.
              </p>
              <LeadButton onderwerp="verzekeringen" plek="verzekeringen-formulier" className={primaryClass}>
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
