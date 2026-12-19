import Link from "next/link";
import type { ReactNode } from "react";
import ArticleAuthorDisclaimer from "../components/ArticleAuthorDisclaimer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import ArticleFaqAccordion from "./ArticleFaqAccordion";
import OverwaardeCalculator from "./OverwaardeCalculator";
import type { Article } from "./articles-data";

const PAGE_URL = "https://haruna.nl/nieuws/huis-kopen-56-plusser";
const TITLE = "Hypotheek vanaf 57 jaar in 2027 | NHG & Seniorenregeling";
const DESCRIPTION =
  "Bijna 57 jaar of met pensioen? Ontdek uw hypotheekmogelijkheden in 2027, de 57-regel, NHG-seniorenregeling, overwaarde en lenen met AOW en pensioen.";
const PUBLISHED = "2026-03-06";
const MODIFIED = "2026-12-19";
const linkClass = "text-nbg-green font-semibold hover:underline";
const h2Class = "text-nbg-blue text-xl lg:text-2xl font-bold m-0 mb-3 scroll-mt-24";
const h3Class = "text-nbg-blue text-lg font-semibold m-0 mb-2 mt-6 scroll-mt-24";
const ctaClass =
  "inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors";

const TOC = [
  { href: "#later", label: "Een hypotheek afsluiten op latere leeftijd" },
  { href: "#57-regel", label: "De 57-regel bij hypotheken" },
  { href: "#bijna-57", label: "Bijna 57 jaar en een hypotheek afsluiten" },
  { href: "#na-57", label: "Hoeveel hypotheek na uw 57e?" },
  { href: "#nhg-senioren", label: "NHG-seniorenregeling in 2027" },
  { href: "#nhg-grens", label: "NHG-grens en kosten in 2027" },
  { href: "#verhuisregeling", label: "NHG Senioren Verhuisregeling" },
  { href: "#tijdelijk-tekort", label: "NHG Tijdelijk Tekort regeling" },
  { href: "#inkomen", label: "Welk inkomen telt mee?" },
  { href: "#doorwerken", label: "Doorwerken na de AOW-leeftijd" },
  { href: "#leeftijd", label: "Tot welke leeftijd een hypotheek?" },
  { href: "#aow-pensioen", label: "Een huis kopen met AOW en pensioen" },
  { href: "#overwaarde", label: "Overwaarde gebruiken als senior" },
  { href: "#verhuizen", label: "Verhuizen naar een passende woning" },
  { href: "#bestaand", label: "Uw bestaande hypotheek behouden" },
  { href: "#verzekering", label: "Overlijdensrisicoverzekering" },
  { href: "#documenten", label: "Welke documenten heeft u nodig?" },
  { href: "#advies", label: "Persoonlijk hypotheekadvies" },
  { href: "#faq", label: "Veelgestelde vragen" },
  { href: "#bronnen", label: "Bronnen" },
];

const FAQS = [
  {
    question: "Kan ik als 56-plusser nog een hypotheek krijgen?",
    answer:
      "Ja. Ook op latere leeftijd kunt u mogelijk een hypotheek afsluiten. Uw huidige en toekomstige inkomen, financiële verplichtingen en woningwaarde bepalen mede hoeveel u kunt lenen.",
  },
  {
    question: "Wat is de 57-regel bij hypotheken?",
    answer:
      "Vanaf tien jaar vóór uw AOW-leeftijd wordt bij een hypotheekaanvraag ook rekening gehouden met uw toekomstige pensioeninkomen. De exacte leeftijd waarop dit gebeurt, hangt af van uw persoonlijke AOW-leeftijd.",
  },
  {
    question: "Kan ik beter vóór mijn 57e een hypotheek afsluiten?",
    answer:
      "Het kan verstandig zijn om uw mogelijkheden vóór de pensioentoets te laten beoordelen. Eerder afsluiten is echter niet automatisch voordeliger. Uw toekomstige betaalbaarheid en persoonlijke omstandigheden blijven belangrijk.",
  },
  {
    question: "Hoeveel hypotheek kan ik krijgen met AOW en pensioen?",
    answer:
      "Dat hangt af van uw totale toetsinkomen, hypotheekrente, financiële verplichtingen en de toepasselijke financieringsnormen. Er bestaat geen standaard hypotheekbedrag voor gepensioneerden.",
  },
  {
    question: "Wat is de NHG-grens in 2027?",
    answer:
      "Vanaf 1 januari 2027 bedraagt de reguliere NHG-grens €500.000. Met kwalificerende energiebesparende voorzieningen kan de grens oplopen tot €530.000.",
  },
  {
    question: "Hoe werkt de NHG-seniorenregeling?",
    answer:
      "De regeling biedt onder voorwaarden mogelijkheden om een hypotheek te beoordelen op basis van de werkelijke hypotheeklasten, bijvoorbeeld bij verhuizing naar een andere koopwoning met gelijkblijvende of lagere lasten.",
  },
  {
    question: "Vanaf welke leeftijd geldt de NHG-seniorenregeling?",
    answer:
      "Voor de Senioren Verhuisregeling moet u binnen tien jaar de AOW-leeftijd bereiken of deze al hebben bereikt. Daarnaast moet u voldoen aan de overige voorwaarden.",
  },
  {
    question: "Kan ik als huurder gebruikmaken van de Senioren Verhuisregeling?",
    answer:
      "De regeling is in beginsel bedoeld voor bestaande huiseigenaren die naar een andere koopwoning verhuizen. Voor bepaalde situaties waarin een voormalige huiseigenaar tijdelijk huurt, bestaan uitzonderingen.",
  },
  {
    question: "Kan ik na mijn 65e nog een huis kopen?",
    answer:
      "Ja. Er geldt geen algemene wettelijke maximumleeftijd voor het kopen van een woning met een hypotheek. Uw inkomen, vermogen en de voorwaarden van de geldverstrekker bepalen mede uw mogelijkheden.",
  },
  {
    question: "Kan ik op mijn 70e nog een hypotheek krijgen?",
    answer:
      "Ook op uw 70e kan een hypotheek mogelijk zijn. Geldverstrekkers beoordelen of de hypotheek verantwoord en betaalbaar is op basis van uw financiële situatie.",
  },
  {
    question: "Kan ik overwaarde opnemen als ik met pensioen ben?",
    answer:
      "Dat kan onder voorwaarden mogelijk zijn. Uw inkomen, woningwaarde, bestaande hypotheekschuld en de gekozen financieringsvorm spelen hierbij een rol.",
  },
  {
    question: "Kan ik mijn hypotheek verhogen na mijn 57e?",
    answer:
      "Een hypotheekverhoging kan mogelijk zijn. De geldverstrekker beoordeelt uw financiële situatie opnieuw, waarbij ook uw toekomstige pensioeninkomen relevant kan zijn.",
  },
  {
    question: "Moet ik mijn hypotheek aflossen wanneer ik met pensioen ga?",
    answer:
      "Nee. Pensionering betekent niet automatisch dat uw bestaande hypotheek moet worden afgelost. Wel blijven de contractuele voorwaarden en einddatum van uw hypotheek gelden.",
  },
  {
    question: "Telt inkomen uit doorwerken na mijn AOW-leeftijd mee?",
    answer:
      "Onder specifieke voorwaarden kan dit inkomen relevant zijn. Bij NHG bestaan mogelijkheden om een tijdelijk inkomenstekort tussen de AOW-leeftijd en de wettelijke pensioenrichtleeftijd te overbruggen.",
  },
  {
    question: "Is een overlijdensrisicoverzekering verplicht voor senioren?",
    answer:
      "Niet bij iedere hypotheek. De noodzaak en mogelijkheden hangen af van uw hypotheekvoorwaarden, financiële situatie en de voorwaarden van de verzekeraar.",
  },
];

function Lijst({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-none p-0 m-0 space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-nbg-green shrink-0 mt-2.5" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border border-nbg-light-gray/60 my-4">
      <table className="w-full border-collapse text-[15px]" style={{ minWidth: "520px" }}>
        <caption className="text-left text-nbg-blue/75 text-sm font-normal px-4 py-3">{caption}</caption>
        <thead className="bg-nbg-lighter-green/60">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="text-left text-nbg-blue font-semibold px-4 py-3 align-top">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-nbg-light-gray/50">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={`${row[0]}-${index}`} scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue align-top">
                    {cell}
                  </th>
                ) : (
                  <td key={`${row[0]}-${index}`} className="px-4 py-3 text-nbg-blue/85 align-top">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cta({
  plek,
  onderwerp = "hypotheek",
  children,
}: {
  plek: string;
  onderwerp?: "hypotheek" | "hypotheekberekening";
  children: ReactNode;
}) {
  return (
    <LeadButton onderwerp={onderwerp} plek={plek} className={ctaClass}>
      {children}
    </LeadButton>
  );
}

function AowTijdlijn() {
  const stappen = [
    { label: "10 jaar vóór AOW", detail: "Start van de pensioentoets" },
    { label: "Pensioentoets", detail: "Huidig én toekomstig inkomen" },
    { label: "AOW-leeftijd", detail: "AOW en pensioen als toetsinkomen" },
  ];
  return (
    <ol className="mt-4 mb-0 grid grid-cols-1 sm:grid-cols-3 gap-3 list-none p-0">
      {stappen.map((stap, index) => (
        <li key={stap.label} className="relative rounded-2xl border border-nbg-light-gray/60 bg-white p-4">
          <p className="m-0 text-nbg-primary font-semibold text-sm">Stap {index + 1}</p>
          <p className="m-0 mt-1 text-nbg-blue font-semibold">{stap.label}</p>
          <p className="m-0 mt-1 text-nbg-blue/75 text-sm">{stap.detail}</p>
        </li>
      ))}
    </ol>
  );
}

function NhgGrenzen() {
  const items = [
    { label: "Reguliere NHG-grens 2027", value: "€500.000" },
    { label: "Met energiebesparende voorzieningen", value: "€530.000" },
    { label: "Eenmalige borgtochtprovisie", value: "0,4%" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-nbg-light-gray/60 bg-white p-4 h-full">
          <p className="m-0 text-nbg-blue/70 text-sm">{item.label}</p>
          <p className="m-0 mt-2 text-nbg-blue text-2xl font-bold tabular-nums">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

const articleSchema = (article: Article | undefined) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
  headline: article?.title ?? TITLE,
  description: DESCRIPTION,
  author: { "@type": "Person", name: "Matthijs van Reek" },
  publisher: { "@type": "Organization", name: "Haruna B.V.", url: "https://haruna.nl" },
  image: article?.image ? [article.image] : undefined,
  datePublished: `${PUBLISHED}T00:00:00.000Z`,
  dateModified: `${MODIFIED}T00:00:00.000Z`,
  inLanguage: "nl-NL",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://haruna.nl" },
    { "@type": "ListItem", position: 2, name: "Nieuws", item: "https://haruna.nl/nieuws" },
    { "@type": "ListItem", position: 3, name: "Hypotheek voor senioren", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HuisKopen56Article({ article }: { article: Article | undefined }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main className="min-w-0 w-full pb-24 md:pb-20">
        <section className="bg-nbg-lighter-green pt-10 lg:pt-14 pb-8 lg:pb-10 border-b border-nbg-light-gray/40">
          <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="text-[15px] text-nbg-blue/70 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-nbg-green">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/nieuws" className="hover:text-nbg-green">
                Nieuws
              </Link>
              <span className="mx-2">/</span>
              <span className="text-nbg-blue font-medium">Hypotheek voor senioren</span>
            </nav>
            <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">Hypotheken</p>
            <h1 className="text-nbg-blue text-3xl sm:text-4xl lg:text-[2.25rem] font-bold tracking-tight leading-tight mb-3">
              Hypotheek als 56- of 57-plusser in 2027: mogelijkheden, NHG en pensioeninkomen
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-nbg-blue/70">
              <span>
                Gepubliceerd <time dateTime={PUBLISHED}>{article?.date ?? "06-03-26"}</time>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-nbg-light-gray" aria-hidden />
              <span>
                Bijgewerkt <time dateTime={MODIFIED}>19 december 2026</time>
              </span>
            </div>
          </div>
        </section>

        <article className="min-w-0 max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 text-nbg-blue/85 text-[17px] leading-relaxed break-words">
          {article?.image ? (
            <div className="mb-8 rounded-2xl overflow-hidden bg-nbg-light-gray shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-nbg-light-gray/50">
              <img
                src={article.image}
                alt="Woning en hypotheek op latere leeftijd"
                className="w-full h-full max-h-[380px] object-cover"
              />
            </div>
          ) : null}

          <p className="m-0 mb-3">
            Bent u bijna 57 jaar, wilt u op latere leeftijd een huis kopen of gaat u binnenkort met pensioen? Dan is het
            verstandig om tijdig naar uw hypotheekmogelijkheden te kijken.
          </p>
          <p className="m-0 mb-3">
            Vanaf tien jaar vóór uw AOW-leeftijd wordt bij een hypotheekaanvraag ook rekening gehouden met uw toekomstige
            pensioeninkomen. Hierdoor kan uw maximale hypotheek lager uitvallen dan wanneer uitsluitend uw huidige inkomen
            wordt meegenomen.
          </p>
          <p className="m-0 mb-6">
            Toch zijn er ook op latere leeftijd mogelijkheden om een woning te kopen, uw hypotheek aan te passen of
            overwaarde te benutten. De NHG-seniorenregeling kan in bepaalde situaties extra mogelijkheden bieden.
          </p>

          <DataTable
            caption="Een hypotheek afsluiten op latere leeftijd: wat moet u weten?"
            headers={["Onderwerp", "Wat betekent dit voor u?"]}
            rows={[
              ["De 57-regel", "Uw toekomstige pensioeninkomen wordt meegenomen vanaf tien jaar vóór uw AOW-leeftijd."],
              ["Maximale leeftijd", "Er geldt geen algemene wettelijke maximumleeftijd voor het afsluiten van een hypotheek."],
              ["NHG-grens 2027", "€500.000, of maximaal €530.000 met kwalificerende energiebesparende voorzieningen."],
              ["NHG-seniorenregeling", "Onder voorwaarden kan worden gerekend met uw werkelijke hypotheeklasten."],
              ["Overwaarde", "Kan helpen om het benodigde hypotheekbedrag te verlagen."],
              ["AOW en pensioen", "Kunnen meetellen als toetsinkomen bij een hypotheekaanvraag."],
              ["Bestaande hypotheek", "U hoeft uw hypotheek niet automatisch aan te passen wanneer u 57 jaar wordt of met pensioen gaat."],
            ]}
          />

          <div className="mt-6">
            <Cta plek="56-plus-intro">Bespreek vrijblijvend uw hypotheekmogelijkheden</Cta>
          </div>

          <nav className="mt-8 rounded-2xl border border-nbg-light-gray/60 bg-white p-5 sm:p-6" aria-label="Inhoud">
            <p className="text-nbg-blue font-semibold m-0 mb-3">In dit artikel</p>
            <ol className="list-decimal pl-5 m-0 space-y-1.5">
              {TOC.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="later" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Een hypotheek afsluiten op latere leeftijd: wat moet u weten?</h2>
            <p className="m-0">
              Uw daadwerkelijke hypotheekmogelijkheden hangen af van uw inkomen, woningwaarde, financiële verplichtingen en
              de voorwaarden van de geldverstrekker.
            </p>
          </section>

          <section id="57-regel" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>De 57-regel bij hypotheken: wat verandert er?</h2>
            <p className="m-0 mb-3">
              De zogenoemde 57-regel is een belangrijk aandachtspunt voor iedereen die richting zijn pensionering gaat.
            </p>
            <p className="m-0 mb-3">
              Wanneer u binnen tien jaar de AOW-leeftijd bereikt, wordt bij een hypotheekaanvraag rekening gehouden met zowel
              uw huidige inkomen als uw inkomen na het bereiken van de AOW-leeftijd.
            </p>
            <p className="m-0">De exacte leeftijd waarop dit relevant wordt, hangt daarom af van uw persoonlijke AOW-leeftijd.</p>
            <AowTijdlijn />
            <h3 className={h3Class}>Wanneer gaat de pensioentoets in?</h3>
            <DataTable
              caption="Voorbeelden van de tienjaarsregel. Uw persoonlijke AOW-leeftijd hangt af van uw geboortedatum."
              headers={["Uw AOW-leeftijd", "Tien jaar vóór uw AOW-leeftijd"]}
              rows={[
                ["67 jaar", "57 jaar"],
                ["67 jaar en 3 maanden", "57 jaar en 3 maanden"],
                ["67 jaar en 6 maanden", "57 jaar en 6 maanden"],
                ["68 jaar", "58 jaar"],
              ]}
            />
            <p className="m-0 mb-3">
              Dit zijn voorbeelden van de werking van de tienjaarsregel. Uw persoonlijke AOW-leeftijd is afhankelijk van uw
              geboortedatum.
            </p>
            <p className="m-0">
              U kunt uw AOW-leeftijd bekijken bij de{" "}
              <a href="https://www.svb.nl/nl/aow" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Sociale Verzekeringsbank
              </a>
              .
            </p>
            <h3 className={h3Class}>Waarom telt uw pensioeninkomen mee?</h3>
            <p className="m-0 mb-3">
              Een hypotheek heeft vaak een looptijd van meerdere tientallen jaren. Geldverstrekkers willen daarom beoordelen
              of u de hypotheeklasten niet alleen nu, maar ook na uw pensionering kunt dragen.
            </p>
            <p className="m-0 mb-3">
              Uw inkomen na pensionering kan lager zijn dan uw huidige salaris of ondernemersinkomen. Daardoor kan uw maximale
              hypotheek afnemen.
            </p>
            <p className="m-0">Dit betekent echter niet automatisch dat u geen nieuwe hypotheek meer kunt afsluiten.</p>
          </section>

          <section id="bijna-57" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Bijna 57 jaar en een hypotheek afsluiten: is eerder aanvragen verstandig?</h2>
            <p className="m-0 mb-3">
              Bent u 55 of 56 jaar en overweegt u een woning te kopen, te verhuizen of uw bestaande hypotheek aan te passen?
              Dan kan het verstandig zijn om uw mogelijkheden alvast te laten beoordelen.
            </p>
            <p className="m-0 mb-3">Denk bijvoorbeeld aan:</p>
            <Lijst
              items={[
                "Een andere woning kopen",
                "Uw bestaande hypotheek oversluiten",
                "Uw hypotheek verhogen voor een verbouwing",
                "Overwaarde opnemen",
                "Uw woning verduurzamen",
                "Uw woning aanpassen voor later",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Wanneer u nog buiten de tienjaarsperiode vóór uw AOW-leeftijd valt, kan de inkomenstoets anders uitpakken dan
              wanneer uw toekomstige pensioeninkomen al moet worden meegenomen.
            </p>
            <p className="m-0 mb-3">
              Toch is eerder afsluiten niet automatisch voordeliger. Ook uw toekomstige betaalbaarheid, rente, advieskosten en
              persoonlijke omstandigheden zijn belangrijk.
            </p>
            <p className="m-0 mb-4">
              Laat daarom beoordelen of een hypotheekaanpassing nu of op een later moment bij uw situatie past.
            </p>
            <Cta plek="56-plus-bijna-57">Bespreek uw hypotheek voordat u met pensioen gaat</Cta>
          </section>

          <section id="na-57" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hoeveel hypotheek kan ik krijgen na mijn 57e?</h2>
            <p className="m-0 mb-3">
              Er bestaat geen vast hypotheekbedrag voor 57-plussers. Uw maximale hypotheek wordt bepaald aan de hand van uw
              persoonlijke financiële situatie.
            </p>
            <p className="m-0 mb-3">Geldverstrekkers kijken onder andere naar:</p>
            <Lijst
              items={[
                "Uw huidige bruto jaarinkomen",
                "Uw toekomstige AOW-uitkering",
                "Uw opgebouwde pensioen",
                "Het inkomen van uw eventuele partner",
                "Aanvullende pensioenvoorzieningen",
                "Uw bestaande hypotheekschuld",
                "Andere leningen en financiële verplichtingen",
                "De waarde van uw woning",
                "De hypotheekrente en looptijd",
              ]}
            />
            <h3 className={h3Class}>Rekenvoorbeeld: inkomen vóór en na pensionering</h3>
            <p className="m-0 mb-3">
              Stel dat uw huidige bruto jaarinkomen €60.000 bedraagt en uw totale bruto pensioeninkomen, inclusief AOW, naar
              verwachting €35.000 per jaar bedraagt.
            </p>
            <DataTable
              caption="Rekenvoorbeeld van het verschil tussen huidig inkomen en pensioeninkomen"
              headers={["Inkomen", "Bedrag"]}
              rows={[
                ["Huidig bruto jaarinkomen", "€60.000"],
                ["Toekomstig bruto pensioeninkomen", "€35.000"],
                ["Verschil per jaar", "€25.000"],
                ["Verschil per maand", "Circa €2.083"],
              ]}
            />
            <p className="m-0 mb-3">In dit voorbeeld neemt het bruto inkomen na pensionering met ongeveer 42% af.</p>
            <p className="m-0 mb-3">
              Dit betekent niet dat uw maximale hypotheek eveneens met 42% afneemt. De daadwerkelijke hypotheekberekening is
              afhankelijk van de toepasselijke financieringsnormen, rente, fiscale situatie en overige financiële
              omstandigheden.
            </p>
            <p className="m-0 mb-3">
              Wilt u een eerste indruk van uw hypotheeklasten? Gebruik onze{" "}
              <Link href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                hypotheekcalculator
              </Link>
              .
            </p>
            <p className="m-0 mb-4">
              De calculator geeft een vereenvoudigde indicatie en houdt geen rekening met de specifieke pensioentoets of
              NHG-seniorenregelingen.
            </p>
            <Cta plek="56-plus-berekening" onderwerp="hypotheekberekening">
              Vraag een persoonlijke hypotheekberekening aan
            </Cta>
          </section>

          <section id="nhg-senioren" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>NHG-seniorenregeling in 2027</h2>
            <p className="m-0 mb-3">
              De Nationale Hypotheek Garantie (NHG) biedt aanvullende mogelijkheden voor senioren die bij een reguliere
              hypotheektoets tegen beperkingen aanlopen.
            </p>
            <p className="m-0 mb-4">Er zijn twee belangrijke regelingen:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-nbg-blue text-lg font-semibold m-0 mb-2">NHG Senioren Verhuisregeling</h3>
                <p className="m-0">
                  Voor bestaande huiseigenaren die naar een andere koopwoning willen verhuizen en gelijkblijvende of lagere
                  hypotheeklasten krijgen.
                </p>
              </article>
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-nbg-blue text-lg font-semibold m-0 mb-2">NHG Tijdelijk Tekort regeling</h3>
                <p className="m-0">
                  Voor partners die op verschillende momenten de AOW-leeftijd bereiken en daardoor tijdelijk met een lager
                  gezamenlijk inkomen te maken krijgen.
                </p>
              </article>
            </div>
            <p className="m-0 mt-4">
              Beide regelingen kunnen onder specifieke voorwaarden een hypotheek mogelijk maken wanneer de reguliere
              inkomenstoets onvoldoende ruimte biedt.
            </p>
          </section>

          <section id="nhg-grens" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>NHG-grens en kosten in 2027</h2>
            <p className="m-0 mb-3">Vanaf 1 januari 2027 gelden de volgende NHG-bedragen:</p>
            <NhgGrenzen />
            <DataTable
              caption="NHG-grenzen en borgtochtprovisie in 2026 en 2027"
              headers={["NHG", "2026", "2027"]}
              rows={[
                ["Reguliere NHG-grens", "€470.000", "€500.000"],
                ["Met energiebesparende voorzieningen", "€498.200", "€530.000"],
                ["Eenmalige borgtochtprovisie", "0,4%", "0,4%"],
              ]}
            />
            <p className="m-0">
              De hogere grens voor energiebesparende voorzieningen is uitsluitend van toepassing wanneer het aanvullende
              bedrag aan kwalificerende maatregelen wordt besteed.
            </p>
            <h3 className={h3Class}>Wat kost NHG in 2027?</h3>
            <DataTable
              caption="Eenmalige NHG-kosten bij 0,4% borgtochtprovisie"
              headers={["Hypotheekbedrag", "Eenmalige NHG-kosten"]}
              rows={[
                ["€150.000", "€600"],
                ["€200.000", "€800"],
                ["€250.000", "€1.000"],
                ["€300.000", "€1.200"],
                ["€400.000", "€1.600"],
                ["€500.000", "€2.000"],
              ]}
            />
            <p className="m-0">
              De NHG-grens is geen garantie dat u dit bedrag daadwerkelijk kunt lenen. Uw inkomen, financiële situatie en de
              overige NHG-voorwaarden blijven bepalend.
            </p>
          </section>

          <section id="verhuisregeling" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hoe werkt de NHG Senioren Verhuisregeling?</h2>
            <p className="m-0 mb-3">
              De Senioren Verhuisregeling is bedoeld voor huiseigenaren die richting hun AOW-leeftijd gaan of deze al hebben
              bereikt en naar een andere koopwoning willen verhuizen.
            </p>
            <p className="m-0 mb-3">
              Bij de reguliere hypotheektoets wordt gerekend met een theoretische financieringslast. Hierdoor kan een
              hypotheek worden afgewezen, terwijl de werkelijke hypotheeklasten wel betaalbaar zijn.
            </p>
            <p className="m-0">
              Met de Senioren Verhuisregeling kan onder voorwaarden een beoordeling op basis van de werkelijke hypotheeklasten
              plaatsvinden.
            </p>
            <h3 className={h3Class}>Belangrijke voorwaarden</h3>
            <Lijst
              items={[
                "U bereikt binnen tien jaar de AOW-leeftijd of heeft deze al bereikt.",
                "U verhuist vanuit een bestaande koopwoning naar een andere koopwoning.",
                "Uw nieuwe hypotheeklasten zijn gelijk aan of lager dan uw huidige hypotheeklasten.",
                "Uw hypotheek voldoet aan de overige NHG-voorwaarden.",
                "De rente wordt in beginsel minimaal twintig jaar vastgezet, tenzij een toegestane uitzondering van toepassing is.",
              ]}
            />
            <h3 className={h3Class}>Rekenvoorbeeld: verhuizen met lagere hypotheeklasten</h3>
            <p className="m-0 mb-3">Stel dat u uw huidige koopwoning wilt verkopen en naar een kleinere woning wilt verhuizen.</p>
            <DataTable
              caption="Illustratief voorbeeld van lagere hypotheeklasten na verhuizing"
              headers={["Situatie", "Huidige woning", "Nieuwe woning"]}
              rows={[
                ["Hypotheekbedrag", "€220.000", "€180.000"],
                ["Bruto hypotheeklasten", "€950 per maand", "€750 per maand"],
              ]}
            />
            <p className="m-0 mb-3">Uw nieuwe hypotheeklasten zijn in dit voorbeeld €200 per maand lager.</p>
            <p className="m-0 mb-3">
              Wanneer de reguliere hypotheektoets onvoldoende ruimte biedt, kan de Senioren Verhuisregeling mogelijk uitkomst
              bieden.
            </p>
            <p className="m-0 mb-3">
              Dit is een illustratief voorbeeld. Of u daadwerkelijk voor de regeling in aanmerking komt, hangt af van uw
              volledige financiële situatie en de toepasselijke voorwaarden.
            </p>
            <p className="m-0 mb-4">
              Meer informatie vindt u bij de{" "}
              <a
                href="https://www.nhg.nl/het-krijgen-van-nhg/nhg-voor-senioren/senioren-verhuisregeling/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                NHG Senioren Verhuisregeling
              </a>
              .
            </p>
            <Cta plek="56-plus-nhg">Ontdek uw mogelijkheden met de NHG-seniorenregeling</Cta>
          </section>

          <section id="tijdelijk-tekort" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>NHG Tijdelijk Tekort regeling in 2027</h2>
            <p className="m-0 mb-3">
              Heeft u een partner die eerder of later de AOW-leeftijd bereikt dan u? Dan kan er tijdelijk een verschil
              ontstaan tussen uw huidige gezamenlijke inkomen en uw toekomstige gezamenlijke pensioeninkomen.
            </p>
            <p className="m-0 mb-3">
              De NHG Tijdelijk Tekort regeling kan in bepaalde situaties helpen om deze periode te overbruggen.
            </p>
            <p className="m-0 mb-3">
              Onder voorwaarden mag tijdens het tijdelijke inkomenstekort worden gerekend met de werkelijke hypotheeklasten.
            </p>
            <p className="m-0">De regeling kent een maximale tekortperiode van tien jaar.</p>
            <h3 className={h3Class}>Wat verandert er in 2027?</h3>
            <p className="m-0 mb-3">NHG heeft verduidelijkt hoe de tijdelijke tekortperiode wordt vastgesteld.</p>
            <p className="m-0 mb-3">
              De periode begint wanneer de oudste partner de AOW-leeftijd bereikt en eindigt uiterlijk wanneer de jongste
              partner zowel de AOW-leeftijd als de toepasselijke pensioenrichtleeftijd heeft bereikt, binnen de maximale
              periode van 120 maanden.
            </p>
            <p className="m-0 mb-3">De overige voorwaarden blijven van toepassing.</p>
            <p className="m-0">
              Lees meer over de{" "}
              <a
                href="https://www.nhg.nl/het-krijgen-van-nhg/nhg-voor-senioren/tijdelijk-tekort-regeling/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                NHG Tijdelijk Tekort regeling
              </a>
              .
            </p>
          </section>

          <section id="inkomen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Welk inkomen telt mee bij een hypotheek voor senioren?</h2>
            <p className="m-0 mb-3">
              Bij een hypotheekaanvraag op latere leeftijd kunnen verschillende inkomstenbronnen relevant zijn.
            </p>
            <h3 className={h3Class}>AOW-uitkering</h3>
            <p className="m-0">
              Uw AOW-uitkering vormt een onderdeel van uw toekomstige inkomen. De hoogte is onder andere afhankelijk van uw
              persoonlijke omstandigheden en opgebouwde AOW-rechten.
            </p>
            <h3 className={h3Class}>Werkgeverspensioen</h3>
            <p className="m-0">
              Uw opgebouwde pensioen bij een pensioenfonds of verzekeraar kan worden meegenomen bij het bepalen van uw
              toetsinkomen.
            </p>
            <h3 className={h3Class}>Aanvullend pensioen en lijfrente</h3>
            <p className="m-0">
              Inkomsten uit een aanvullende pensioenvoorziening, zoals een uitkerende lijfrente of bankspaarproduct, kunnen
              onder voorwaarden meetellen.
            </p>
            <h3 className={h3Class}>Inkomen van uw partner</h3>
            <p className="m-0">
              Wanneer u samen een hypotheek aanvraagt, kan ook het huidige en toekomstige inkomen van uw partner relevant
              zijn.
            </p>
            <h3 className={h3Class}>Spaargeld en beleggingen</h3>
            <p className="m-0">
              Eigen vermogen kan uw financiële mogelijkheden vergroten. Of en hoe inkomsten uit vermogen worden meegenomen in
              de hypotheektoets, hangt af van de geldverstrekker en de voorwaarden.
            </p>
            <h3 className={h3Class}>Inkomen uit werk of onderneming</h3>
            <p className="m-0 mb-3">
              Uw huidige arbeids- of ondernemersinkomen kan worden meegenomen zolang dit voldoet aan de toepasselijke
              voorwaarden.
            </p>
            <p className="m-0 mb-3">Voor inkomsten na de AOW-leeftijd gelden aanvullende aandachtspunten.</p>
            <p className="m-0">
              Wilt u inzicht krijgen in uw toekomstige pensioeninkomen? Bekijk uw pensioenvoorzieningen via{" "}
              <a href="https://www.mijnpensioenoverzicht.nl/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Mijnpensioenoverzicht.nl
              </a>{" "}
              of lees meer over ons{" "}
              <Link href="/pensioen" className={linkClass}>
                persoonlijk pensioenadvies
              </Link>
              .
            </p>
          </section>

          <section id="doorwerken" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Telt inkomen uit doorwerken na de AOW-leeftijd mee?</h2>
            <p className="m-0 mb-3">
              De AOW-leeftijd en de datum waarop uw aanvullend pensioen ingaat, hoeven niet hetzelfde te zijn.
            </p>
            <p className="m-0 mb-3">
              Onder de NHG-voorwaarden kan in specifieke situaties rekening worden gehouden met arbeids- of
              ondernemersinkomen om een tijdelijk inkomenstekort tussen de AOW-leeftijd en de wettelijke pensioenrichtleeftijd
              van 68 jaar te overbruggen.
            </p>
            <p className="m-0 mb-3">
              Dit betekent niet dat inkomsten uit doorwerken na uw AOW-leeftijd automatisch volledig meetellen bij iedere
              hypotheekaanvraag.
            </p>
            <p className="m-0 mb-3">
              De geldverstrekker moet beoordelen of het inkomen voldoende betrouwbaar is en of de hypotheek ook na deze
              tijdelijke periode verantwoord blijft.
            </p>
            <p className="m-0">
              Lees ook ons artikel over{" "}
              <Link href="/nieuws/pensioen-uitstellen" className={linkClass}>
                pensioen uitstellen
              </Link>
              .
            </p>
          </section>

          <section id="leeftijd" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Tot welke leeftijd kunt u een hypotheek afsluiten?</h2>
            <p className="m-0 mb-3">
              In Nederland bestaat geen algemene wettelijke maximumleeftijd voor het afsluiten van een hypotheek.
            </p>
            <p className="m-0 mb-3">
              Ook wanneer u 60, 65, 70 jaar of ouder bent, kan het mogelijk zijn om een hypotheek af te sluiten.
            </p>
            <p className="m-0 mb-3">
              Geldverstrekkers kunnen wel eigen voorwaarden hanteren met betrekking tot de looptijd, hypotheekvorm en
              eventuele verzekeringen.
            </p>
            <p className="m-0 mb-3">
              De belangrijkste vraag is of uw hypotheeklasten passen bij uw huidige en toekomstige financiële situatie.
            </p>
            <DataTable
              caption="Algemene aandachtspunten per leeftijd. Dit zijn geen wettelijke leeftijdsgrenzen."
              headers={["Leeftijd", "Belangrijk aandachtspunt"]}
              rows={[
                ["50 tot 55 jaar", "Vooruitkijken naar uw toekomstige pensioeninkomen."],
                ["55 tot 60 jaar", "Rekening houden met de naderende of geldende pensioentoets."],
                ["60 tot 65 jaar", "Betaalbaarheid van uw hypotheek na pensionering."],
                ["65 tot 70 jaar", "AOW, pensioeninkomen en bestaande hypotheekvoorzieningen."],
                ["70 jaar en ouder", "Inkomen, vermogen, overwaarde en voorwaarden van de geldverstrekker."],
              ]}
            />
            <p className="m-0">Deze leeftijdscategorieën zijn algemene aandachtspunten en geen wettelijke leeftijdsgrenzen.</p>
          </section>

          <section id="aow-pensioen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Een huis kopen met AOW en pensioen</h2>
            <p className="m-0 mb-3">Ook na uw pensionering kunt u mogelijk een woning kopen met een hypotheek.</p>
            <p className="m-0 mb-3">
              Wanneer u uitsluitend AOW ontvangt, kan uw maximale hypotheek beperkter zijn. Heeft u daarnaast aanvullend
              pensioen, eigen middelen of overwaarde uit een bestaande woning? Dan kunnen uw mogelijkheden anders uitpakken.
            </p>
            <p className="m-0 mb-3">Bij een hypotheekaanvraag na pensionering is het belangrijk om rekening te houden met:</p>
            <Lijst
              items={[
                "Uw totale pensioeninkomen",
                "De waarde van de woning die u wilt kopen",
                "Uw beschikbare eigen middelen",
                "Eventuele overwaarde",
                "Uw gewenste maandlasten",
                "De voorwaarden van de geldverstrekker",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Ook wanneer u op latere leeftijd voor het eerst een woning koopt, kan een reguliere hypotheek mogelijk zijn.
            </p>
            <p className="m-0 mb-4">
              De NHG Senioren Verhuisregeling is echter niet bedoeld voor iemand die vanuit een langdurige huursituatie voor
              het eerst een koopwoning koopt.
            </p>
            <Cta plek="56-plus-aow">Bespreek uw hypotheekmogelijkheden met AOW en pensioen</Cta>
          </section>

          <section id="overwaarde" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Overwaarde gebruiken als senior</h2>
            <p className="m-0 mb-3">
              Veel huiseigenaren hebben op latere leeftijd overwaarde opgebouwd. Overwaarde ontstaat wanneer uw woning meer
              waard is dan uw resterende hypotheekschuld.
            </p>
            <h3 className={h3Class}>Hoe berekent u uw overwaarde?</h3>
            <p className="m-0 mb-3">Overwaarde = actuele woningwaarde − resterende hypotheekschuld.</p>
            <DataTable
              caption="Rekenvoorbeeld van bruto overwaarde"
              headers={["Onderdeel", "Bedrag"]}
              rows={[
                ["Actuele woningwaarde", "€450.000"],
                ["Resterende hypotheekschuld", "€150.000"],
                ["Bruto overwaarde", "€300.000"],
              ]}
            />
            <p className="m-0 mb-4">
              Bij verkoop kunnen onder andere verkoopkosten invloed hebben op het bedrag dat daadwerkelijk beschikbaar komt.
            </p>
            <OverwaardeCalculator />
            <h3 className={h3Class}>Overwaarde gebruiken bij verhuizing</h3>
            <p className="m-0 mb-3">
              Wanneer u uw woning verkoopt, kunt u de beschikbare overwaarde mogelijk gebruiken voor de aankoop van een andere
              woning.
            </p>
            <p className="m-0">Hierdoor heeft u minder hypotheek nodig en kunnen uw maandlasten lager uitvallen.</p>
            <h3 className={h3Class}>Overwaarde gebruiken voor een verbouwing</h3>
            <p className="m-0 mb-3">
              Wilt u uw woning aanpassen, verduurzamen of geschikt maken voor uw volgende levensfase? Dan kan het mogelijk
              zijn om een deel van uw overwaarde te benutten via een hypotheekverhoging.
            </p>
            <p className="m-0">
              Een geldverstrekker beoordeelt daarbij onder andere uw inkomen, woningwaarde en financiële verplichtingen.
            </p>
            <h3 className={h3Class}>Overwaarde opnemen zonder te verhuizen</h3>
            <p className="m-0 mb-3">
              In bepaalde situaties kan een verzilverhypotheek of opeethypotheek een mogelijkheid zijn om vermogen uit uw
              woning beschikbaar te maken.
            </p>
            <p className="m-0 mb-3">
              Afhankelijk van het product kunnen rentekosten worden toegevoegd aan uw hypotheekschuld. Hierdoor kan uw schuld
              toenemen en uw resterende overwaarde afnemen.
            </p>
            <p className="m-0">
              De voorwaarden, kosten en gevolgen verschillen per product. Laat u daarom goed informeren voordat u een
              beslissing neemt.
            </p>
          </section>

          <section id="verhuizen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Verhuizen naar een passende woning op latere leeftijd</h2>
            <p className="m-0 mb-3">Uw woonwensen kunnen veranderen naarmate u ouder wordt.</p>
            <p className="m-0 mb-3">
              Misschien wilt u kleiner wonen, dichter bij familie wonen of verhuizen naar een woning die beter aansluit bij uw
              toekomstige behoeften.
            </p>
            <p className="m-0 mb-3">Denk bijvoorbeeld aan:</p>
            <Lijst
              items={[
                "Een gelijkvloerse woning",
                "Een appartement met lift",
                "Een kleinere woning met lagere onderhoudskosten",
                "Een energiezuinigere woning",
                "Een woning dichter bij winkels en voorzieningen",
                "Een woning dichter bij familie of zorgvoorzieningen",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Wanneer u overwaarde kunt inbrengen en uw nieuwe hypotheeklasten lager zijn, kan een verhuizing financieel
              haalbaar zijn.
            </p>
            <p className="m-0">
              Laat vooraf beoordelen welke hypotheekmogelijkheden u heeft en of de NHG Senioren Verhuisregeling relevant is.
            </p>
          </section>

          <section id="bestaand" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Uw bestaande hypotheek behouden na uw 57e</h2>
            <p className="m-0 mb-3">
              Wordt u binnenkort 57 jaar of bereikt u de AOW-leeftijd? Dan hoeft u uw bestaande hypotheek niet automatisch te
              wijzigen.
            </p>
            <p className="m-0 mb-3">Wel is het verstandig om tijdig te kijken naar:</p>
            <Lijst
              items={[
                "De einddatum van uw rentevaste periode",
                "De resterende looptijd van uw hypotheek",
                "Uw hypotheekschuld op de pensioendatum",
                "De betaalbaarheid van uw toekomstige maandlasten",
                "Eventuele aflossingsvrije hypotheekdelen",
                "Uw plannen om te verhuizen of te verbouwen",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Wanneer u uw hypotheek wilt verhogen, oversluiten of een nieuwe hypotheek wilt afsluiten, kan een nieuwe
              beoordeling van uw financiële situatie nodig zijn.
            </p>
            <p className="m-0">
              Lees ook meer over het{" "}
              <Link href="/nieuws/annuitair-vs-lineair-aflossen" className={linkClass}>
                verschil tussen annuïtair en lineair aflossen
              </Link>
              .
            </p>
          </section>

          <section id="verzekering" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Overlijdensrisicoverzekering voor 57-plussers</h2>
            <p className="m-0 mb-3">
              Bij het afsluiten of aanpassen van een hypotheek kan een overlijdensrisicoverzekering relevant zijn.
            </p>
            <p className="m-0 mb-3">
              Een dergelijke verzekering kan financiële bescherming bieden aan uw partner of nabestaanden wanneer u overlijdt.
            </p>
            <p className="m-0 mb-3">
              Op latere leeftijd kunnen de premies hoger zijn. Ook uw gezondheid en de acceptatievoorwaarden van de
              verzekeraar kunnen invloed hebben op de mogelijkheden.
            </p>
            <p className="m-0 mb-3">
              Een overlijdensrisicoverzekering is niet bij iedere hypotheek verplicht. De voorwaarden verschillen per
              geldverstrekker en persoonlijke situatie.
            </p>
            <p className="m-0">
              Lees meer over{" "}
              <Link href="/nieuws/verzekeringen-bij-uw-hypotheek" className={linkClass}>
                verzekeringen bij uw hypotheek
              </Link>
              .
            </p>
          </section>

          <section id="documenten" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hypotheekadvies voor senioren: welke documenten heeft u nodig?</h2>
            <p className="m-0 mb-3">
              Een goede voorbereiding helpt om uw hypotheekmogelijkheden op latere leeftijd inzichtelijk te maken.
            </p>
            <p className="m-0 mb-3">Verzamel indien van toepassing:</p>
            <Lijst
              items={[
                "Uw recente inkomensgegevens",
                "Uw pensioenoverzicht",
                "Informatie over uw AOW",
                "Gegevens van uw huidige hypotheek",
                "Een indicatie van uw actuele woningwaarde",
                "Gegevens over spaargeld en beleggingen",
                "Informatie over bestaande leningen",
                "Inkomens- en pensioengegevens van uw partner",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Met deze gegevens kan uw financieel adviseur uw huidige en toekomstige financiële situatie beter beoordelen.
            </p>
            <p className="m-0">
              <Link href="/hypotheek-checklist" className={linkClass}>
                Bekijk onze hypotheek checklist
              </Link>
            </p>
          </section>

          <section id="advies" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Persoonlijk hypotheekadvies voor 56-plussers en senioren</h2>
            <p className="m-0 mb-3">
              Bent u bijna 57 jaar, gaat u binnenkort met pensioen of wilt u uw woonwensen op latere leeftijd realiseren?
            </p>
            <p className="m-0 mb-3">Bij Haruna kijken wij naar uw hypotheek en pensioeninkomen in samenhang.</p>
            <p className="m-0 mb-3">Wij helpen u inzicht te krijgen in:</p>
            <Lijst
              items={[
                "Uw hypotheekmogelijkheden vóór en na pensionering",
                "De gevolgen van uw toekomstige pensioeninkomen",
                "De mogelijkheden van de NHG-seniorenregeling",
                "Het benutten van uw overwaarde",
                "Uw toekomstige hypotheeklasten",
                "Het aanpassen of oversluiten van uw bestaande hypotheek",
              ]}
            />
            <p className="m-0 mt-3 mb-4">
              U ontvangt persoonlijk en onafhankelijk hypotheekadvies via videobellen, in heel Nederland.
            </p>
            <Cta plek="56-plus-advies">Vraag vrijblijvend hypotheekadvies aan</Cta>
            <p className="m-0 mt-3 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is gratis en vrijblijvend.</p>
          </section>

          <section id="faq" className="mt-10 scroll-mt-24" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className={h2Class}>
              Veelgestelde vragen over hypotheken voor 56-plussers en senioren
            </h2>
            <ArticleFaqAccordion items={FAQS} />
          </section>

          <section className="mt-10">
            <h2 className={h2Class}>Meer informatie over hypotheken en pensioen</h2>
            <Lijst
              items={[
                <Link key="advies" href="/hypotheken" className={linkClass}>
                  Onafhankelijk hypotheekadvies
                </Link>,
                <Link key="calc" href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                  Bereken uw indicatieve hypotheekbedrag en maandlasten
                </Link>,
                <Link key="pensioen" href="/pensioen" className={linkClass}>
                  Persoonlijk pensioenadvies
                </Link>,
                <Link key="annuitair" href="/nieuws/annuitair-vs-lineair-aflossen" className={linkClass}>
                  Annuïtair of lineair aflossen
                </Link>,
                <Link key="uitstel" href="/nieuws/pensioen-uitstellen" className={linkClass}>
                  Pensioen uitstellen
                </Link>,
                <Link key="verz" href="/nieuws/verzekeringen-bij-uw-hypotheek" className={linkClass}>
                  Verzekeringen bij uw hypotheek
                </Link>,
              ]}
            />
          </section>

          <section id="bronnen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Bronnen en officiële informatie</h2>
            <Lijst
              items={[
                <a
                  key="nhg-2027"
                  href="https://www.nhg.nl/kennis-innovatie/voorwaarden-en-normen-2027/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  NHG – Voorwaarden en normen 2027
                </a>,
                <a
                  key="nhg-grens"
                  href="https://www.nhg.nl/nhg-actueel/nhg-grens-in-2027-naar-500000-euro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  NHG – NHG-grens in 2027 naar €500.000
                </a>,
                <a
                  key="nhg-verhuis"
                  href="https://www.nhg.nl/het-krijgen-van-nhg/nhg-voor-senioren/senioren-verhuisregeling/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  NHG – Senioren Verhuisregeling
                </a>,
                <a
                  key="nhg-tekort"
                  href="https://www.nhg.nl/het-krijgen-van-nhg/nhg-voor-senioren/tijdelijk-tekort-regeling/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  NHG – Tijdelijk Tekort regeling
                </a>,
                <a key="svb" href="https://www.svb.nl/nl/aow" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Sociale Verzekeringsbank – AOW
                </a>,
                <a
                  key="mijnpensioen"
                  href="https://www.mijnpensioenoverzicht.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Mijnpensioenoverzicht.nl
                </a>,
              ]}
            />
            <p className="m-0 mt-4">
              Dit artikel is bedoeld als algemene informatie en vervangt geen persoonlijk financieel advies. Uw daadwerkelijke
              hypotheekmogelijkheden zijn afhankelijk van uw financiële situatie en de voorwaarden van de geldverstrekker.
            </p>
          </section>

          <section className="mt-10 rounded-2xl bg-nbg-blue text-white p-6 sm:p-8">
            <h2 className="text-white text-xl lg:text-2xl font-bold m-0 mb-3">
              Ontdek uw hypotheekmogelijkheden op latere leeftijd
            </h2>
            <p className="text-white/90 m-0 mb-3">
              Bent u 55 jaar of ouder en denkt u na over een andere woning, uw pensioen of het aanpassen van uw hypotheek?
            </p>
            <p className="text-white/90 m-0 mb-5">
              Bespreek uw situatie met Harm Jan Schouwstra, SEH Erkend Financieel Adviseur met meer dan 30 jaar ervaring in
              hypotheek- en pensioenadvies.
            </p>
            <Cta plek="56-plus-slot">Bespreek vrijblijvend uw hypotheekmogelijkheden</Cta>
            <p className="mt-4 mb-1">
              <a href="tel:0786849331" className="text-white hover:underline">
                078 684 93 31
              </a>
            </p>
            <p className="m-0 mb-3">
              <a href="mailto:contact@haruna.nl" className="text-white hover:underline">
                contact@haruna.nl
              </a>
            </p>
            <p className="m-0 text-white/80 text-sm">Persoonlijk · Deskundig · Vertrouwelijk</p>
          </section>

          <ArticleAuthorDisclaimer className="mt-8" />

          <div className="mt-10 pt-6 border-t border-nbg-light-gray">
            <Link href="/nieuws" className="inline-flex items-center gap-2 text-nbg-green font-semibold text-[15px] hover:underline">
              <span className="rotate-180 inline-block">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 320 512">
                  <path d="M305 239c9.4 9.4 9.4 24.6 0 33.9L113 465c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l175-175L79 81c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0L305 239z" />
                </svg>
              </span>
              Terug naar nieuws
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
