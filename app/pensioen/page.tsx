import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import Footer from "../components/Footer";

const TITLE = "Onafhankelijk pensioenadvies | Particulier & Zakelijk | Haruna";
const DESCRIPTION =
  "Persoonlijk pensioenadvies voor particulieren, werkgevers, werknemers en DGA's. Aanvullend pensioen opbouwen of uw pensionering voorbereiden? Haruna helpt u.";
const PAGE_URL = "https://haruna.nl/pensioen";
const VERGELIJKINGSKAART_VERMOGEN =
  "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%202026%20Vermogen%20opbouwen.pdf";
const VERGELIJKINGSKAART_WERKGEVER =
  "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Vergelijkingskaart%20Pensioenvraag%202026%20werkgever.pdf";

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
  "Aanvullend pensioen opbouwen",
  "Banksparen en lijfrente",
  "Pensioen voor werkgevers en werknemers",
  "Pensioenadvies voor ondernemers en DGA's",
  "Pensioen- en inkomensplanning",
  "Second opinion over uw pensioen",
];

const SERVICES = [
  {
    title: "Aanvullend pensioen opbouwen",
    paragraphs: [
      "Wilt u naast uw AOW en werkgeverspensioen extra inkomen voor later opbouwen?",
      "Wij adviseren over banksparen en lijfrente en kijken welke mogelijkheden aansluiten bij uw financiële situatie, fiscale ruimte en toekomstplannen.",
    ],
    cta: "Bespreek uw pensioenopbouw",
    plek: "pensioen-opbouw",
  },
  {
    title: "Pensioenadvies voor werkgevers",
    paragraphs: [
      "Wilt u een collectieve pensioenregeling opzetten, verlengen of aanpassen?",
      "Wij adviseren werkgevers over pensioenregelingen, pensioencommunicatie, administratie en de controle van de pensioenuitvoerder.",
    ],
    cta: "Bespreek uw pensioenregeling",
    plek: "pensioen-werkgevers",
  },
  {
    title: "Pensioenadvies voor werknemers",
    paragraphs: [
      "Wilt u meer inzicht in uw huidige pensioenregeling en de gevolgen van veranderingen in uw werksituatie?",
      "Wij helpen u uw pensioenvoorziening te begrijpen en adviseren over onder andere waardeoverdracht en een second opinion.",
    ],
    cta: "Vraag persoonlijk pensioenadvies aan",
    plek: "pensioen-werknemers",
  },
  {
    title: "Pensioenadvies voor ondernemers en DGA's",
    paragraphs: [
      "Als directeur-grootaandeelhouder heeft u specifieke mogelijkheden en aandachtspunten bij het regelen van uw pensioen.",
      "Wij adviseren over verzekerde pensioenregelingen, pensioenberekeningen, fiscaal-juridische vraagstukken en de Wet toekomst pensioenen.",
    ],
    cta: "Bespreek uw pensioen als DGA",
    plek: "pensioen-dga-kaart",
  },
  {
    title: "Pensioenplanning rond uw pensionering",
    paragraphs: [
      "Gaat u binnenkort met pensioen en wilt u weten welk inkomen u kunt verwachten?",
      "Wij helpen u inzicht te krijgen in uw huidige pensioenvoorzieningen, inkomensplanning en de financiële gevolgen van uw pensioendatum.",
    ],
    cta: "Plan een pensioengesprek",
    plek: "pensioen-planning-kaart",
  },
  {
    title: "Second opinion over uw pensioen",
    paragraphs: [
      "Heeft u al een pensioenregeling of pensioenadvies ontvangen, maar wilt u weten of dit nog aansluit bij uw situatie?",
      "Met een second opinion krijgt u aanvullend inzicht in uw bestaande pensioenvoorziening en de mogelijkheden die u heeft.",
    ],
    cta: "Vraag een second opinion aan",
    plek: "pensioen-second-opinion",
  },
];

const ADVICE_POINTS = [
  "Uw bestaande pensioenvoorzieningen",
  "Uw gewenste inkomen na pensionering",
  "Uw beschikbare financiële middelen",
  "Uw fiscale mogelijkheden",
  "De voorwaarden en kosten van verschillende pensioenproducten",
  "De mogelijkheden voor aanvullende pensioenopbouw",
];

const DGA_POINTS = [
  "Pensioenberekeningen in het kader van de Wet toekomst pensioenen",
  "Advies over verzekerde pensioenregelingen",
  "Fiscaal-juridische pensioenvraagstukken",
  "Het opstellen van juridische documenten",
  "Herverzekeren van nabestaandenpensioen",
  "Verzekeren van arbeidsongeschiktheid",
];

const WTP_POINTS = [
  "Veranderingen in bestaande pensioenregelingen",
  "Toekomstige pensioenopbouw",
  "Collectieve pensioenvoorzieningen",
  "Financiële en fiscale aandachtspunten",
  "Gevolgen voor werkgevers en werknemers",
  "Relevante keuzes voor uw pensioenregeling",
];

const PLANNING_POINTS = [
  "Uw verwachte AOW",
  "Uw opgebouwde werkgeverspensioen",
  "Aanvullende pensioenvoorzieningen",
  "Uw gewenste pensioendatum",
  "Uw verwachte inkomsten en uitgaven",
  "Uw financiële situatie na pensionering",
];

const STEPS = [
  {
    title: "Vrijblijvend kennismakingsgesprek",
    text: "Wij bespreken uw pensioenvraag, huidige situatie en wensen voor de toekomst.",
  },
  {
    title: "Inzicht in uw pensioenvoorziening",
    text: "Samen kijken wij naar uw bestaande pensioenregelingen, financiële mogelijkheden en relevante aandachtspunten.",
  },
  {
    title: "Persoonlijk pensioenadvies",
    text: "Wij bespreken de mogelijkheden die aansluiten bij uw persoonlijke of zakelijke situatie en de bijbehorende vervolgstappen.",
  },
];

const ADVISOR_POINTS = [
  "Onafhankelijk financieel advies",
  "SEH Erkend Financieel Adviseur",
  "Financiële dienstverlening onder AFM-vergunning",
  "Pensioenadvies voor particulieren en ondernemers",
  "Persoonlijk advies via videobellen",
];

const ONLINE_BENEFITS = [
  "Rechtstreeks contact met uw financieel adviseur",
  "Geen reistijd of kantoorbezoek nodig",
  "Flexibele afspraken",
  "Persoonlijke uitleg over uw pensioenmogelijkheden",
  "Advies afgestemd op uw financiële situatie",
];

const GUIDES = [
  {
    title: "Pensioen uitstellen",
    text: "Ontdek welke gevolgen later met pensioen gaan kan hebben voor uw pensioenuitkering, AOW en financiële situatie.",
    href: "/nieuws/pensioen-uitstellen",
    cta: "Lees meer →",
  },
  {
    title: "Pensioen voor werkgevers en werknemers",
    text: "Lees meer over collectieve pensioenregelingen en de gevolgen van de Wet toekomst pensioenen.",
    href: "/nieuws/pensioen-voor-werkgevers-en-werknemers",
    cta: "Lees meer →",
  },
  {
    title: "Pensioen als ondernemer en DGA",
    text: "Ontdek de mogelijkheden en aandachtspunten bij het regelen van uw pensioen als directeur-grootaandeelhouder.",
    href: "/nieuws/pensioen-als-ondernemer-dga",
    cta: "Lees meer →",
  },
  {
    title: "Een huis kopen richting uw pensioen",
    text: "Lees welke rol uw toekomstige pensioeninkomen speelt bij het afsluiten of aanpassen van een hypotheek.",
    href: "/nieuws/huis-kopen-56-plusser",
    cta: "Lees meer →",
  },
];

const FAQS = [
  {
    question: "Wat doet een pensioenadviseur?",
    answer:
      "Een pensioenadviseur helpt u inzicht te krijgen in uw bestaande pensioenvoorzieningen, toekomstige inkomen en mogelijkheden voor aanvullende pensioenopbouw. Ook werkgevers en ondernemers kunnen advies krijgen over pensioenregelingen.",
  },
  {
    question: "Wanneer is pensioenadvies verstandig?",
    answer:
      "Pensioenadvies kan nuttig zijn wanneer u extra pensioen wilt opbouwen, van baan verandert, ondernemer wordt of richting uw pensionering gaat. Ook bij veranderingen in uw persoonlijke of zakelijke situatie kan pensioenadvies inzicht bieden.",
  },
  {
    question: "Hoe weet ik of ik voldoende pensioen opbouw?",
    answer:
      "Dat hangt af van uw verwachte pensioeninkomen, gewenste levensstandaard en toekomstige uitgaven. Met pensioenplanning kunt u inzicht krijgen in het verschil tussen uw verwachte inkomen en uw financiële wensen.",
  },
  {
    question: "Hoe kan ik aanvullend pensioen opbouwen?",
    answer:
      "Aanvullend pensioen opbouwen kan onder andere via banksparen of een lijfrente. Welke mogelijkheid passend is, hangt af van uw financiële situatie, fiscale ruimte en wensen voor later.",
  },
  {
    question: "Is mijn pensioeninleg fiscaal aftrekbaar?",
    answer:
      "Onder bepaalde voorwaarden kan inleg voor een lijfrente fiscaal aftrekbaar zijn. Dit hangt onder andere af van uw beschikbare jaarruimte en reserveringsruimte.",
  },
  {
    question: "Wat is het verschil tussen AOW en aanvullend pensioen?",
    answer:
      "AOW is de wettelijke basisvoorziening voor ouderen in Nederland. Aanvullend pensioen kan bestaan uit pensioen dat u via uw werkgever heeft opgebouwd en pensioenvoorzieningen die u zelf heeft geregeld.",
  },
  {
    question: "Kan ik als DGA aanvullend pensioen opbouwen?",
    answer:
      "Ja, voor directeur-grootaandeelhouders bestaan verschillende mogelijkheden voor pensioenopbouw. Welke mogelijkheden passend zijn, hangt af van uw persoonlijke en zakelijke financiële situatie.",
  },
  {
    question: "Adviseert Haruna over collectieve pensioenregelingen?",
    answer:
      "Ja. Haruna adviseert werkgevers en werknemers over het opzetten, verlengen en aanpassen van collectieve pensioenregelingen, pensioencommunicatie en pensioenbeheer.",
  },
  {
    question: "Kan ik mijn pensioen uitstellen?",
    answer:
      "Afhankelijk van de voorwaarden van uw pensioenregeling kunt u mogelijk uw pensioeningangsdatum uitstellen. Het is belangrijk om vooraf inzicht te krijgen in de financiële en fiscale gevolgen.",
  },
  {
    question: "Heeft mijn pensioen invloed op mijn hypotheek?",
    answer:
      "Ja. Wanneer uw pensionering dichterbij komt, kan uw toekomstige pensioeninkomen een rol spelen bij het bepalen van uw hypotheekmogelijkheden.",
  },
  {
    question: "Kan ik een second opinion over mijn pensioen aanvragen?",
    answer:
      "Ja. Haruna biedt een second opinion over uw bestaande pensioenvoorziening of pensioenadvies, zodat u meer inzicht krijgt in uw mogelijkheden.",
  },
  {
    question: "Wat kost onafhankelijk pensioenadvies?",
    answer:
      "De kosten hangen af van uw pensioenvraag en de benodigde dienstverlening. Tijdens een vrijblijvend kennismakingsgesprek bespreken wij uw situatie en de mogelijkheden voor verdere advisering.",
  },
  {
    question: "Kan ik online pensioenadvies krijgen?",
    answer: "Ja. Bij Haruna kunt u op afspraak een persoonlijk pensioengesprek voeren via videobellen.",
  },
  {
    question: "Is het eerste pensioengesprek vrijblijvend?",
    answer:
      "Ja. Het eerste kennismakingsgesprek is vrijblijvend. U beslist daarna of u gebruik wilt maken van verdere dienstverlening.",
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
        { "@type": "ListItem", position: 2, name: "Pensioen", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Onafhankelijk pensioenadvies",
      serviceType: "Pensioenadvies",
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

export default function PensioenPage() {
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
                <li className="text-nbg-blue font-medium">Pensioen</li>
              </ol>
            </nav>
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 items-start">
              <div>
                <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">
                  Onafhankelijk · Persoonlijk · Deskundig
                </p>
                <h1 className="text-nbg-blue text-[1.85rem] sm:text-4xl lg:text-[2.5rem] font-bold tracking-tight leading-[1.15] max-w-2xl">
                  Onafhankelijk pensioenadvies in Nederland
                </h1>
                <p className="mt-3 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Extra pensioen opbouwen, een pensioenregeling voor uw medewerkers organiseren of uw pensionering
                  voorbereiden? Bij Haruna krijgt u persoonlijk pensioenadvies dat aansluit bij uw financiële situatie en
                  toekomstplannen.
                </p>
                <p className="mt-2 text-nbg-blue/80 text-[17px] leading-relaxed max-w-xl">
                  Online pensioenadvies voor particulieren, werkgevers, werknemers en ondernemers in heel Nederland.
                </p>
                <div className="mt-5 flex flex-wrap lg:flex-nowrap gap-3">
                  <LeadButton
                    onderwerp="pensioen"
                    plek="pensioen-hero"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors shadow-[0_4px_14px_rgba(118,163,72,0.3)]"
                  >
                    Vraag vrijblijvend pensioenadvies aan
                  </LeadButton>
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
                  onderwerp="pensioen"
                  plek="pensioen-overzicht"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 w-full hover:bg-nbg-green/90 transition-colors"
                >
                  Plan een pensioengesprek
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-green text-white py-4 px-4">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap justify-evenly items-center gap-y-3 gap-x-2">
              {[
                "Onafhankelijk pensioenadvies",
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
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Pensioenadvies voor iedere levensfase</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Een passende pensioenvoorziening begint met inzicht in uw huidige situatie en uw wensen voor later. Of u nog
                jarenlang pensioen wilt opbouwen of binnenkort met pensioen gaat: Haruna helpt u uw mogelijkheden te
                onderzoeken.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {SERVICES.map((service) => (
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
                    <LeadButton onderwerp="pensioen" plek={service.plek} className={cardCtaClass}>
                      {service.cta}
                    </LeadButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Extra pensioen opbouwen met banksparen of lijfrente
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Uw AOW en eventuele werkgeverspensioen zijn niet altijd voldoende om uw gewenste levensstandaard na
                pensionering te behouden.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Door aanvullend pensioen op te bouwen, kunt u extra inkomen voor later reserveren.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Pensioen opbouwen met banksparen</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Met banksparen kunt u binnen de geldende fiscale voorwaarden vermogen opbouwen voor uw pensioen. Afhankelijk
                  van uw beschikbare fiscale ruimte kan uw inleg aftrekbaar zijn.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Pensioen opbouwen met lijfrente</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Een lijfrente biedt mogelijkheden om aanvullend inkomen voor later op te bouwen. De fiscale behandeling,
                  voorwaarden en mogelijkheden hangen af van uw persoonlijke situatie en het gekozen product.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Persoonlijk advies over uw aanvullende pensioen</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Haruna adviseert over pensioenproducten van onder andere Brand New Day, Nationale Nederlanden en ASR.
                </p>
              </article>
            </div>
            <div className="mt-8">
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Wij kijken samen met u naar:</p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                {[ADVICE_POINTS.slice(0, 3), ADVICE_POINTS.slice(3)].map((column) => (
                  <ul key={column[0]} className="space-y-2 list-none p-0 m-0">
                    {column.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-nbg-blue/85 text-[16px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0 mt-2.5" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <div className="mt-6">
                <LeadButton onderwerp="pensioen" plek="pensioen-aanvullend" className={primaryClass}>
                  Ontdek uw mogelijkheden voor aanvullend pensioen
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                Pensioenadvies voor werkgevers en werknemers
              </h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Een collectieve pensioenregeling is een belangrijke arbeidsvoorwaarde. Voor werkgevers brengt een
                pensioenregeling bovendien administratieve, financiële en juridische aandachtspunten met zich mee.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Haruna adviseert werkgevers en werknemers over bestaande en nieuwe pensioenregelingen.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article className="rounded-2xl bg-nbg-lighter-green/70 p-6 border border-nbg-light-gray/50 h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Collectieve pensioenregelingen</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Wij adviseren over het opzetten, verlengen en aanpassen van collectieve pensioenregelingen.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Pensioencommunicatie</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Wij helpen werkgevers bij het informeren van medewerkers over hun pensioenregeling en relevante
                  veranderingen.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-6 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Pensioenadministratie en pensioenbeheer</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Wij ondersteunen bij pensioenadministratie, beheer en de controle van de pensioenuitvoerder.
                </p>
              </article>
              <article className="rounded-2xl bg-nbg-lighter-green/70 p-6 border border-nbg-light-gray/50 h-full">
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-3">Waardeoverdracht en pensioenberekeningen</h3>
                <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0">
                  Wij informeren over waardeoverdrachten, actuariële berekeningen en de mogelijkheden voor een second opinion.
                </p>
              </article>
            </div>
            <div className="mt-8">
              <LeadButton onderwerp="pensioen" plek="pensioen-collectief" className={primaryClass}>
                Vraag advies over uw collectieve pensioenregeling
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)] gap-8 lg:gap-10 items-stretch">
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Pensioenadvies voor DGA&apos;s en ondernemers</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Als directeur-grootaandeelhouder regelt u uw pensioen anders dan veel werknemers. Uw persoonlijke financiële
                  situatie en de financiële positie van uw onderneming spelen hierbij een belangrijke rol.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Haruna adviseert DGA&apos;s over pensioenvoorzieningen en de bijbehorende financiële en fiscaal-juridische
                  vraagstukken.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Wilt u meer weten over de mogelijkheden om als directeur-grootaandeelhouder pensioen op te bouwen? Lees ook
                  onze gids over{" "}
                  <Link href="/nieuws/pensioen-als-ondernemer-dga" className={textLinkClass}>
                    pensioen als ondernemer en DGA
                  </Link>
                  .
                </p>
              </div>
              <aside className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">Onze dienstverlening omvat onder andere:</p>
                <BulletList items={DGA_POINTS} />
                <div className="mt-auto pt-6">
                  <LeadButton onderwerp="pensioen" plek="pensioen-dga" className={`${primaryClass} w-full text-center`}>
                    Vraag pensioenadvies als DGA aan
                  </LeadButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                  Wat betekent de Wet toekomst pensioenen voor u?
                </h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  De Wet toekomst pensioenen brengt veranderingen met zich mee voor het Nederlandse pensioenstelsel. Dit kan
                  gevolgen hebben voor uw bestaande pensioenregeling en toekomstige pensioenopbouw.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Wij helpen werkgevers, werknemers en DGA&apos;s inzicht te krijgen in:
                </p>
                <BulletList items={WTP_POINTS} />
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Haruna helpt u begrijpen welke veranderingen relevant zijn voor uw persoonlijke of zakelijke situatie.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3 mb-6">
                  Lees meer over{" "}
                  <Link href="/nieuws/pensioen-voor-werkgevers-en-werknemers" className={textLinkClass}>
                    pensioen voor werkgevers en werknemers
                  </Link>
                  .
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="pensioen" plek="pensioen-wtp" className={primaryClass}>
                    Bespreek uw pensioenregeling
                  </LeadButton>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">
                  Pensioenplanning: welk inkomen heeft u later?
                </h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                  Wanneer uw pensioenleeftijd dichterbij komt, wordt het steeds belangrijker om inzicht te krijgen in uw
                  toekomstige inkomsten, uitgaven en financiële mogelijkheden.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Bij pensioen- en inkomensplanning kijken wij onder andere naar:
                </p>
                <BulletList items={PLANNING_POINTS} />
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-4">
                  Haruna helpt u uw pensioenvoorzieningen in kaart te brengen en de financiële gevolgen van uw keuzes te
                  begrijpen.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mt-3 mb-6">
                  Ook bij ontslagvergoedingen en begeleiding bij ontslag denken wij met u mee.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="pensioen" plek="pensioen-planning" className={primaryClass}>
                    Vraag advies over uw pensioenplanning
                  </LeadButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Eerder of later met pensioen gaan</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Wilt u eerder stoppen met werken of juist langer doorwerken? Uw pensioendatum kan invloed hebben op uw
                  pensioenuitkering, toekomstige inkomen en financiële situatie.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Het is daarom belangrijk om vooraf inzicht te krijgen in de financiële en fiscale gevolgen van uw keuze.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna helpen wij u uw pensioenmogelijkheden in kaart te brengen en uw gewenste pensioendatum af te
                  stemmen op uw financiële situatie.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Lees meer over{" "}
                  <Link href="/nieuws/pensioen-uitstellen" className={textLinkClass}>
                    pensioen uitstellen
                  </Link>{" "}
                  en bespreek uw persoonlijke mogelijkheden met uw pensioenadviseur.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="pensioen" plek="pensioen-datum" className={primaryClass}>
                    Bespreek uw gewenste pensioendatum
                  </LeadButton>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col h-full">
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Pensioen en hypotheek</h2>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Wilt u richting uw pensionering een woning kopen, verhuizen of uw hypotheek aanpassen? Uw toekomstige
                  pensioeninkomen kan invloed hebben op uw hypotheekmogelijkheden en maandlasten.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Het is daarom belangrijk om uw hypotheek en pensioenvoorziening in samenhang te bekijken.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna kunt u terecht voor persoonlijk pensioenadvies en{" "}
                  <Link href="/hypotheken" className={textLinkClass}>
                    onafhankelijk hypotheekadvies
                  </Link>
                  , afgestemd op uw huidige en toekomstige financiële situatie.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                  Lees meer over{" "}
                  <Link href="/nieuws/huis-kopen-56-plusser" className={textLinkClass}>
                    een hypotheek afsluiten als 56- of 57-plusser
                  </Link>{" "}
                  en ontdek uw mogelijkheden.
                </p>
                <div className="mt-auto">
                  <LeadButton onderwerp="pensioen" plek="pensioen-hypotheek" className={primaryClass}>
                    Bespreek uw pensioen en hypotheek
                  </LeadButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-blue py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Hoe werkt pensioenadvies bij Haruna?</h2>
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
                onderwerp="pensioen"
                plek="pensioen-stappen"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-blue font-semibold text-[15px] px-6 py-3.5 hover:bg-white/95 transition-colors"
              >
                Plan een vrijblijvend pensioengesprek
              </LeadButton>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8 lg:p-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Wat kost pensioenadvies?</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                De kosten van pensioenadvies zijn afhankelijk van uw situatie, de complexiteit van uw pensioenvraag en de
                dienstverlening die u nodig heeft.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Tijdens het vrijblijvende kennismakingsgesprek bespreken wij uw vraag en de mogelijkheden voor verdere
                dienstverlening.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Voor meer informatie over onze dienstverlening en kosten kunt u onze vergelijkingskaarten bekijken.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href={VERGELIJKINGSKAART_VERMOGEN} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                  Bekijk de vergelijkingskaart Vermogen Opbouwen
                </a>
                <a href={VERGELIJKINGSKAART_WERKGEVER} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                  Bekijk de vergelijkingskaart Pensioenvraag Werkgever
                </a>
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
                    alt="Harm Jan Schouwstra, pensioenadviseur bij Haruna"
                    width={230}
                    height={230}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Maak kennis met uw pensioenadviseur</h2>
                <h3 className="text-nbg-blue text-xl font-bold m-0 mb-4">
                  <Link href="/over-ons" className="hover:underline">
                    Harm Jan Schouwstra
                  </Link>
                </h3>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Pensioen is een belangrijk onderdeel van uw financiële toekomst. Tegelijkertijd kunnen pensioenregelingen,
                  fiscale voorwaarden en veranderende wetgeving ingewikkeld zijn.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Harm Jan Schouwstra helpt particulieren, werkgevers, werknemers en ondernemers inzicht te krijgen in hun
                  pensioenmogelijkheden.
                </p>
                <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                  Bij Haruna heeft u rechtstreeks contact met uw financieel adviseur en ontvangt u persoonlijk advies dat
                  aansluit bij uw situatie.
                </p>
                <BulletList items={ADVISOR_POINTS} />
                <div className="mt-6 flex flex-wrap gap-4">
                  <LeadButton onderwerp="pensioen" plek="pensioen-harmjan" className={primaryClass}>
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
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Online pensioenadvies in heel Nederland</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Bij Haruna ontvangt u persoonlijk pensioenadvies via videobellen. U hoeft hiervoor niet naar een kantoor te
                reizen.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-3">
                Samen met uw financieel adviseur bespreekt u uw pensioenvoorzieningen, financiële wensen en de mogelijkheden
                voor uw toekomst.
              </p>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Onze dienstverlening is gericht op particulieren, werkgevers, werknemers en ondernemers in Nederland.
              </p>
              <h3 className="text-nbg-blue text-lg font-bold m-0 mt-6">De voordelen van online pensioenadvies</h3>
              <BulletList items={ONLINE_BENEFITS} />
              <div className="mt-6">
                <LeadButton onderwerp="pensioen" plek="pensioen-online" className={primaryClass}>
                  Vraag vrijblijvend pensioenadvies aan
                </LeadButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-nbg-lighter-green py-16 lg:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Praktische gidsen over pensioen</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0">
                Verdiep u in pensioenopbouw, pensioenregelingen en de financiële keuzes rondom uw pensionering.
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
              Veelgestelde vragen over pensioenadvies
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
            <h2 className="text-white text-2xl lg:text-3xl font-bold m-0 mb-4">Krijg inzicht in uw pensioenmogelijkheden</h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-3">
              Wilt u aanvullend pensioen opbouwen, uw bestaande pensioenregeling laten beoordelen of uw pensionering
              voorbereiden?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-6">
              Bespreek uw wensen en financiële situatie met Harm Jan Schouwstra en ontdek welke mogelijkheden aansluiten bij uw
              toekomstplannen.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <LeadButton
                onderwerp="pensioen"
                plek="pensioen-slot"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-nbg-green font-semibold text-[15px] px-6 py-3 hover:bg-white/95 transition-colors"
              >
                Vraag vrijblijvend pensioenadvies aan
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
              <h2 className="text-nbg-blue text-2xl lg:text-3xl font-bold m-0 mb-4">Vraag een vrijblijvend pensioengesprek aan</h2>
              <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-6">
                Laat uw gegevens achter. Wij nemen contact met u op om uw pensioenvraag te bespreken.
              </p>
              <LeadButton onderwerp="pensioen" plek="pensioen-formulier" className={primaryClass}>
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
