import Link from "next/link";
import type { ReactNode } from "react";
import ArticleAuthorDisclaimer from "../components/ArticleAuthorDisclaimer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import type { LeadTopicValue } from "../components/lead/LeadForm";
import ArticleFaqAccordion from "./ArticleFaqAccordion";
import HuishoudenCalculator from "./HuishoudenCalculator";
import SamenwonenChecklist from "./SamenwonenChecklist";
import type { Article } from "./articles-data";

const PAGE_URL = "https://haruna.nl/nieuws/samenwonen-wat-moet-u-regelen";
const TITLE = "Samenwonen in 2027: Checklist, Hypotheek & Samenlevingscontract";
const DESCRIPTION =
  "Gaat u samenwonen in 2027? Bekijk de checklist en ontdek wat u moet regelen voor uw hypotheek, samenlevingscontract, verzekeringen, pensioen en belasting.";
const PUBLISHED = "2026-02-26";
const MODIFIED = "2026-12-19";
const linkClass = "text-nbg-green font-semibold hover:underline";
const h2Class = "text-nbg-blue text-xl lg:text-2xl font-bold m-0 mb-3 scroll-mt-24";
const h3Class = "text-nbg-blue text-lg font-semibold m-0 mb-2 mt-6 scroll-mt-24";
const ctaClass =
  "inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors";

const TOC = [
  { href: "#checklist", label: "Checklist samenwonen" },
  { href: "#hypotheek", label: "Hypotheek bij samenwonen zonder huwelijk" },
  { href: "#zonder-contract", label: "Samen een huis kopen zonder samenlevingscontract" },
  { href: "#huis-partner", label: "Samenwonen in het huis van uw partner" },
  { href: "#samenlevingscontract", label: "Samenlevingscontract: wat moet u regelen?" },
  { href: "#bankzaken", label: "Financiële afspraken en bankzaken" },
  { href: "#erfenis", label: "Erfenis en testament bij samenwonen" },
  { href: "#erfbelasting", label: "Erfbelasting bij samenwonen in 2027" },
  { href: "#pensioen", label: "Pensioen en partnerpensioen" },
  { href: "#fiscaal", label: "Fiscaal partnerschap bij samenwonen" },
  { href: "#toeslagen", label: "Samenwonen en toeslagen" },
  { href: "#verzekeringen", label: "Welke verzekeringen moet u regelen?" },
  { href: "#relatievorm", label: "Samenwonen, trouwen of geregistreerd partnerschap?" },
  { href: "#uit-elkaar", label: "Wat gebeurt er met uw hypotheek als u uit elkaar gaat?" },
  { href: "#rechten", label: "Welke rechten heeft u na jarenlang samenwonen?" },
  { href: "#advies", label: "Persoonlijk financieel advies" },
  { href: "#faq", label: "Veelgestelde vragen" },
  { href: "#bronnen", label: "Bronnen" },
];

const FAQS = [
  {
    question: "Wat moet ik regelen als ik ga samenwonen?",
    answer:
      "Maak afspraken over uw woonlasten, gezamenlijke uitgaven, bezittingen en financiële verplichtingen. Controleer daarnaast uw hypotheek, verzekeringen, pensioen, fiscaal partnerschap en toeslagen. Bespreek met een notaris of een samenlevingscontract en testament nodig zijn.",
  },
  {
    question: "Moet u getrouwd zijn om samen een huis te kopen?",
    answer: "Nee. Ongehuwde partners kunnen samen een woning kopen en een gezamenlijke hypotheek aanvragen.",
  },
  {
    question: "Is een samenlevingscontract verplicht bij een hypotheek?",
    answer:
      "Er bestaat geen algemene wettelijke verplichting om een samenlevingscontract te hebben voor een gezamenlijke hypotheek. Een geldverstrekker kan wel aanvullende voorwaarden stellen.",
  },
  {
    question: "Kan ik samen een huis kopen zonder samenlevingscontract?",
    answer:
      "Ja. Het is wel verstandig om duidelijke afspraken te maken over de eigendomsverhouding, financiële inbreng, woonlasten en wat er gebeurt bij overlijden of beëindiging van de relatie.",
  },
  {
    question: "Word ik mede-eigenaar als ik bij mijn partner intrek?",
    answer: "Nee. Samenwonen en meebetalen aan woonlasten maken u niet automatisch mede-eigenaar van de woning.",
  },
  {
    question: "Kan ik mijn partner bijschrijven op mijn hypotheek?",
    answer:
      "Dat kan onder voorwaarden mogelijk zijn. De geldverstrekker moet instemmen met een wijziging. Wanneer ook het eigendom verandert, is doorgaans een notariële overdracht nodig.",
  },
  {
    question: "Kunnen beide inkomens meetellen voor een gezamenlijke hypotheek?",
    answer:
      "Ja. Bij een gezamenlijke hypotheekaanvraag kunnen beide inkomens worden meegenomen, mits deze voldoen aan de toepasselijke voorwaarden.",
  },
  {
    question: "Hoe verdelen wij de woonlasten bij samenwonen?",
    answer:
      "U kunt de kosten bijvoorbeeld gelijk verdelen of naar verhouding van uw inkomen. Welke verdeling passend is, hangt af van uw persoonlijke situatie en onderlinge afspraken.",
  },
  {
    question: "Wat kost een samenlevingscontract in 2027?",
    answer:
      "De kosten verschillen per notaris en hangen af van uw wensen, de benodigde werkzaamheden en eventuele aanvullende juridische documenten. Vraag vooraf een offerte aan.",
  },
  {
    question: "Erft mijn partner automatisch als wij samenwonen?",
    answer:
      "Nee. Ongehuwde samenwonende partners zijn niet automatisch elkaars erfgenaam. Met een testament kunt u hierover afspraken vastleggen.",
  },
  {
    question: "Heb ik een testament nodig naast een samenlevingscontract?",
    answer:
      "Een samenlevingscontract maakt uw partner niet automatisch erfgenaam. Een testament kan daarom nodig zijn om uw persoonlijke bezittingen en vermogen aan uw partner na te laten.",
  },
  {
    question: "Heeft mijn partner automatisch recht op partnerpensioen?",
    answer:
      "Niet altijd. De voorwaarden verschillen per pensioenregeling. Controleer of u uw partner moet aanmelden en welke documenten daarvoor nodig zijn.",
  },
  {
    question: "Wanneer zijn wij fiscale partners?",
    answer:
      "Wanneer u op hetzelfde adres staat ingeschreven en aan een van de toepasselijke voorwaarden voldoet, kunt u fiscale partners zijn. Bijvoorbeeld door gezamenlijk woningbezit, een notarieel samenlevingscontract of een gezamenlijk kind.",
  },
  {
    question: "Heeft samenwonen gevolgen voor mijn toeslagen?",
    answer:
      "Ja, dat kan. Wanneer uw huishoudsituatie verandert of u toeslagpartners wordt, kunnen uw inkomen en dat van uw partner invloed hebben op uw toeslagen.",
  },
  {
    question: "Wat gebeurt er met onze hypotheek als wij uit elkaar gaan?",
    answer:
      "U kunt bijvoorbeeld de woning verkopen of onderzoeken of een van beide partners de woning en hypotheek kan overnemen. Voor het beëindigen van de hoofdelijke aansprakelijkheid is toestemming van de geldverstrekker nodig.",
  },
  {
    question: "Hebben wij na tien jaar samenwonen dezelfde rechten als gehuwden?",
    answer:
      "Nee. Langdurig samenwonen geeft u niet automatisch dezelfde juridische rechten als een huwelijk of geregistreerd partnerschap.",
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
  numeric = false,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
  numeric?: boolean;
}) {
  return (
    <div className="min-w-0 max-w-full overflow-x-auto rounded-xl border border-nbg-light-gray/60 my-4">
      <table className="w-full border-collapse text-[15px]" style={{ minWidth: "520px" }}>
        <caption className="text-left text-nbg-blue/75 text-sm font-normal px-4 py-3">{caption}</caption>
        <thead className="bg-nbg-lighter-green/60">
          <tr>
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`text-nbg-blue font-semibold px-4 py-3 align-top ${numeric && index > 0 ? "text-right" : "text-left"}`}
              >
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
                  <td
                    key={`${row[0]}-${index}`}
                    className={`px-4 py-3 text-nbg-blue/85 align-top ${numeric ? "text-right tabular-nums" : ""}`}
                  >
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
  onderwerp?: LeadTopicValue;
  children: ReactNode;
}) {
  return (
    <LeadButton onderwerp={onderwerp} plek={plek} className={ctaClass}>
      {children}
    </LeadButton>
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
    { "@type": "ListItem", position: 3, name: "Samenwonen: wat moet u regelen?", item: PAGE_URL },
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

export default function SamenwonenArticle({ article }: { article: Article | undefined }) {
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
              <span className="text-nbg-blue font-medium">Samenwonen: wat moet u regelen?</span>
            </nav>
            <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">Hypotheken</p>
            <h1 className="text-nbg-blue text-3xl sm:text-4xl lg:text-[2.25rem] font-bold tracking-tight leading-tight mb-3">
              Samenwonen in 2027: wat moet u regelen? Complete financiële checklist
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-nbg-blue/70">
              <span>
                Gepubliceerd <time dateTime={PUBLISHED}>{article?.date ?? "26-02-26"}</time>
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
                alt="Samenwonend stel dat financiële zaken bespreekt"
                className="w-full h-full max-h-[380px] object-cover"
              />
            </div>
          ) : null}

          <p className="m-0 mb-3">
            Gaat u samenwonen, trekt u bij uw partner in of wilt u samen een huis kopen? Dan is het belangrijk om duidelijke
            afspraken te maken over uw hypotheek, woonlasten, bezittingen, verzekeringen en financiële toekomst.
          </p>
          <p className="m-0 mb-3">
            U hoeft niet getrouwd te zijn om samen een woning te kopen of een hypotheek af te sluiten. Ongehuwd samenwonen
            geeft u echter niet automatisch dezelfde rechten als een huwelijk of geregistreerd partnerschap.
          </p>
          <p className="m-0 mb-6">
            Met deze checklist ontdekt u welke financiële en juridische zaken u moet regelen wanneer u in 2027 gaat
            samenwonen.
          </p>

          <section id="overzicht" className="scroll-mt-24">
            <h2 className={h2Class}>Samenwonen: wat moet u regelen?</h2>
            <DataTable
              caption="Samenwonen: wat moet u regelen?"
              headers={["Onderwerp", "Wat moet u regelen?"]}
              rows={[
                ["Gemeente", "Uw nieuwe woonadres doorgeven"],
                ["Woonlasten", "Afspraken maken over de verdeling van kosten"],
                ["Hypotheek", "Bepalen wie eigenaar en schuldenaar is"],
                ["Samenlevingscontract", "Financiële en persoonlijke afspraken vastleggen"],
                ["Bankzaken", "Gezamenlijke uitgaven en rekeningen regelen"],
                ["Testament", "Vastleggen wat uw partner erft"],
                ["Pensioen", "Partnerpensioen en aanmelding controleren"],
                ["Verzekeringen", "Dekking aanpassen en dubbele verzekeringen voorkomen"],
                ["Belasting", "Controleren of u fiscale partners bent"],
                ["Toeslagen", "Gevolgen voor uw toeslagen beoordelen"],
              ]}
            />
            <p className="m-0">
              Welke zaken voor u relevant zijn, hangt onder andere af van uw woonsituatie en de manier waarop u uw financiën
              wilt regelen.
            </p>
          </section>

          <section id="checklist" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Checklist samenwonen: wat heeft u al geregeld?</h2>
            <p className="m-0 mb-4">
              Gaat u samenwonen? Gebruik deze praktische checklist om uw financiële en juridische zaken stap voor stap te
              regelen.
            </p>
            <SamenwonenChecklist />
          </section>

          <div className="mt-6">
            <Cta plek="samenwonen-intro">Bespreek vrijblijvend uw hypotheekmogelijkheden</Cta>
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

          <section id="hypotheek" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>1. Hypotheek bij samenwonen zonder huwelijk</h2>
            <p className="m-0 mb-3">
              U hoeft niet getrouwd te zijn of een geregistreerd partnerschap te hebben om samen een woning te kopen en een
              gezamenlijke hypotheek af te sluiten.
            </p>
            <p className="m-0 mb-3">
              Bij een gezamenlijke hypotheekaanvraag kunnen beide inkomens worden meegenomen, voor zover deze voldoen aan de
              voorwaarden van de geldverstrekker.
            </p>
            <p className="m-0">Dit kan uw gezamenlijke hypotheekmogelijkheden vergroten.</p>

            <h3 className={h3Class}>Hoeveel hypotheek kunt u samen krijgen?</h3>
            <p className="m-0 mb-3">Uw maximale hypotheek hangt onder andere af van:</p>
            <Lijst
              items={[
                "Het bruto jaarinkomen van beide partners",
                "Eventuele studieschulden en andere leningen",
                "De hypotheekrente",
                "De waarde van de woning",
                "Beschikbare eigen middelen",
                "De toepasselijke financieringsnormen",
              ]}
            />
            <p className="m-0 mt-3 mb-3">Wilt u een eerste indruk van uw gezamenlijke hypotheekmogelijkheden?</p>
            <p className="m-0 mb-3">
              Gebruik onze{" "}
              <Link href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                hypotheekcalculator
              </Link>{" "}
              en vul beide inkomens in.
            </p>
            <p className="m-0 mb-4">
              De calculator geeft een vereenvoudigde indicatie. Voor uw daadwerkelijke maximale hypotheek is een persoonlijke
              berekening nodig.
            </p>
            <Cta plek="samenwonen-hypotheekberekening" onderwerp="hypotheekberekening">
              Vraag een gezamenlijke hypotheekberekening aan
            </Cta>

            <h3 className={h3Class}>Hoofdelijke aansprakelijkheid bij een gezamenlijke hypotheek</h3>
            <p className="m-0 mb-3">
              Wanneer u samen een hypotheek afsluit en hoofdelijk aansprakelijk bent, kan de geldverstrekker ieder van u
              aanspreken voor de volledige hypotheekschuld.
            </p>
            <p className="m-0 mb-3">
              Dat betekent dat u tegenover de geldverstrekker niet uitsluitend verantwoordelijk bent voor uw eigen helft.
            </p>
            <p className="m-0">
              Ook wanneer u uit elkaar gaat, blijft deze aansprakelijkheid in beginsel bestaan totdat de geldverstrekker
              instemt met een wijziging.
            </p>

            <h3 className={h3Class}>De eigendomsverhouding van uw woning</h3>
            <p className="m-0 mb-3">
              Wanneer u samen een huis koopt, hoeft u niet automatisch ieder voor 50% eigenaar te worden.
            </p>
            <p className="m-0 mb-3">U kunt bijvoorbeeld kiezen voor:</p>
            <Lijst
              items={[
                "Een eigendomsverhouding van 50/50",
                "Een eigendomsverhouding van 60/40",
                "Een andere verdeling die aansluit bij uw afspraken",
              ]}
            />
            <p className="m-0 mt-3 mb-3">De eigendomsverhouding wordt vastgelegd in de notariële leveringsakte.</p>
            <p className="m-0 mb-3">
              Het is belangrijk om onderscheid te maken tussen de eigendomsverhouding, uw onderlinge financiële afspraken en
              uw aansprakelijkheid voor de hypotheekschuld.
            </p>
            <p className="m-0">Deze hoeven niet hetzelfde te zijn.</p>
          </section>

          <section id="zonder-contract" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>2. Samen een huis kopen zonder samenlevingscontract</h2>
            <p className="m-0 mb-3">Is een samenlevingscontract verplicht wanneer u samen een huis koopt?</p>
            <p className="m-0 mb-3">
              Nee. Er bestaat geen algemene wettelijke verplichting om een samenlevingscontract af te sluiten wanneer u samen
              een woning koopt.
            </p>
            <p className="m-0 mb-3">
              Ook een gezamenlijke hypotheek kan zonder samenlevingscontract mogelijk zijn. Een geldverstrekker kan wel
              aanvullende voorwaarden stellen.
            </p>
            <p className="m-0 mb-3">Zonder duidelijke afspraken kunnen er later vragen ontstaan over:</p>
            <Lijst
              items={[
                "Wie hoeveel eigen geld heeft ingebracht",
                "Hoe de hypotheeklasten worden verdeeld",
                "Wie recht heeft op de overwaarde",
                "Wat er gebeurt bij verkoop van de woning",
                "Wie in de woning kan blijven bij beëindiging van de relatie",
                "Wat er gebeurt wanneer een van u overlijdt",
              ]}
            />
            <p className="m-0 mt-3 mb-3">Een samenlevingscontract kan helpen om deze afspraken duidelijk vast te leggen.</p>
            <p className="m-0 mb-4">Voor het opstellen van juridische documenten kunt u terecht bij een notaris.</p>
            <Cta plek="samenwonen-gezamenlijke-hypotheek">Bespreek uw gezamenlijke hypotheekmogelijkheden</Cta>
          </section>

          <section id="huis-partner" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>3. Samenwonen in het huis van uw partner</h2>
            <p className="m-0 mb-3">
              Trekt u in bij uw partner die al een koopwoning heeft? Dan wordt u niet automatisch mede-eigenaar van de
              woning.
            </p>
            <p className="m-0 mb-3">
              Ook wanneer u meebetaalt aan de hypotheek, energiekosten, onderhoud of verbouwingen, ontstaat hierdoor niet
              automatisch een eigendomsrecht.
            </p>
            <p className="m-0">
              Het is daarom verstandig om vooraf afspraken te maken over uw financiële bijdrage en rechten.
            </p>

            <h3 className={h3Class}>Hypotheek op één naam bij samenwonen</h3>
            <p className="m-0 mb-3">
              Wanneer de woning en hypotheek op naam van uw partner staan, blijven het eigendom en de hypotheekverplichtingen
              in beginsel bij uw partner.
            </p>
            <p className="m-0 mb-3">Bespreek samen:</p>
            <Lijst
              items={[
                "Hoeveel u bijdraagt aan de maandelijkse woonlasten",
                "Of u meebetaalt aan hypotheekrente en aflossing",
                "Hoe u omgaat met onderhoud en verbouwingen",
                "Of u een vergoeding krijgt voor bepaalde investeringen",
                "Wat er gebeurt wanneer u uit elkaar gaat",
                "Wat er gebeurt wanneer de eigenaar van de woning overlijdt",
              ]}
            />
            <p className="m-0 mt-3">
              Een samenlevingscontract kan helpen om onderlinge financiële afspraken vast te leggen, maar maakt u niet
              automatisch mede-eigenaar.
            </p>

            <h3 className={h3Class}>Uw partner bijschrijven op de hypotheek</h3>
            <p className="m-0 mb-3">Wilt u uw partner toevoegen aan uw bestaande hypotheek?</p>
            <p className="m-0 mb-3">
              Dit is geen eenvoudige administratieve wijziging. De geldverstrekker moet beoordelen of een aanpassing mogelijk
              is en welke voorwaarden daarbij gelden.
            </p>
            <p className="m-0 mb-3">
              Wanneer uw partner ook mede-eigenaar van de woning moet worden, is doorgaans een notariële eigendomsoverdracht
              nodig.
            </p>
            <p className="m-0 mb-3">Daarbij kunnen verschillende aandachtspunten spelen:</p>
            <Lijst
              items={[
                "De actuele woningwaarde",
                "De resterende hypotheekschuld",
                "De opgebouwde overwaarde",
                "Het inkomen van beide partners",
                "Eventuele overdrachtsbelasting",
                "Notaris- en advieskosten",
                "De bestaande hypotheekvoorwaarden",
              ]}
            />
            <p className="m-0 mt-3 mb-4">
              Laat vooraf beoordelen welke financiële gevolgen het toevoegen van uw partner aan de hypotheek heeft.
            </p>
            <Cta plek="samenwonen-hypotheek-aanpassen">Bespreek het aanpassen van uw hypotheek</Cta>

            <h3 className={h3Class}>Samenwonen zonder mede-eigenaar te worden</h3>
            <p className="m-0 mb-3">
              U kunt er ook voor kiezen om samen te wonen zonder de eigendomsverhouding van de woning te veranderen.
            </p>
            <p className="m-0 mb-3">
              In dat geval is het belangrijk om duidelijke afspraken te maken over woonlasten, gezamenlijke uitgaven en
              eventuele investeringen in de woning.
            </p>
            <p className="m-0">Een notaris kan u adviseren over het juridisch vastleggen van deze afspraken.</p>
          </section>

          <section id="samenlevingscontract" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>4. Samenlevingscontract: wat moet u regelen?</h2>
            <p className="m-0 mb-3">
              Een samenlevingscontract, ook wel samenlevingsovereenkomst genoemd, is een overeenkomst waarin u afspraken maakt
              over uw gezamenlijke huishouding en financiële situatie.
            </p>
            <p className="m-0 mb-3">U kunt zelf een overeenkomst opstellen of deze door een notaris laten vastleggen.</p>
            <p className="m-0">
              Voor bepaalde fiscale voordelen, erfrechtelijke afspraken en pensioenregelingen kan een notarieel
              samenlevingscontract nodig zijn.
            </p>

            <h3 className={h3Class}>Wat staat er in een samenlevingscontract?</h3>
            <p className="m-0 mb-3">U kunt onder andere afspraken maken over:</p>
            <Lijst
              items={[
                "De verdeling van huishoudelijke kosten",
                "Gezamenlijke en persoonlijke bankrekeningen",
                "Het eigendom van bezittingen",
                "De verdeling van woonlasten",
                "Eigen geld bij de aankoop van een woning",
                "Investeringen in een gezamenlijke woning",
                "De verdeling van gezamenlijke bezittingen bij beëindiging van de relatie",
                "Wat er met gezamenlijke bezittingen gebeurt bij overlijden",
              ]}
            />

            <h3 className={h3Class}>Is een samenlevingscontract verplicht?</h3>
            <p className="m-0 mb-3">
              Nee. U bent niet wettelijk verplicht om een samenlevingscontract te hebben wanneer u gaat samenwonen.
            </p>
            <p className="m-0 mb-3">
              Een notarieel samenlevingscontract kan echter belangrijk zijn voor bepaalde financiële, fiscale en juridische
              regelingen.
            </p>
            <p className="m-0">
              Controleer daarom welke voorwaarden gelden voor uw hypotheek, pensioenregeling en persoonlijke situatie.
            </p>

            <h3 className={h3Class}>Wat kost een samenlevingscontract in 2027?</h3>
            <p className="m-0 mb-3">
              De kosten van een samenlevingscontract verschillen per notariskantoor en zijn afhankelijk van uw wensen en de
              complexiteit van uw situatie.
            </p>
            <p className="m-0 mb-3">De uiteindelijke kosten hangen bijvoorbeeld af van:</p>
            <Lijst
              items={[
                "Een standaardcontract of maatwerk",
                "Afspraken over een gezamenlijke koopwoning",
                "Verschillen in financiële inbreng",
                "Eventuele aanvullende testamenten",
                "De benodigde juridische advisering",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Vraag vooraf een offerte aan bij een notaris, zodat u weet welke kosten en werkzaamheden zijn inbegrepen.
            </p>
            <p className="m-0">
              Meer informatie vindt u bij{" "}
              <a
                href="https://www.notaris.nl/samen-verder/samenwonen"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Notaris.nl over samenwonen
              </a>
              .
            </p>
          </section>

          <section id="bankzaken" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>5. Financiële afspraken en bankzaken bij samenwonen</h2>
            <p className="m-0">
              Wanneer u samenwoont, krijgt u te maken met gezamenlijke uitgaven. Het is verstandig om vooraf af te spreken hoe
              u deze kosten verdeelt.
            </p>

            <h3 className={h3Class}>Welke kosten deelt u?</h3>
            <p className="m-0 mb-3">Denk bijvoorbeeld aan:</p>
            <Lijst
              items={[
                "Huur of hypotheeklasten",
                "Gas, water en elektriciteit",
                "Boodschappen",
                "Gemeentelijke belastingen",
                "Internet en televisie",
                "Gezamenlijke verzekeringen",
                "Onderhoud van de woning",
                "Gezamenlijke financiële reserves",
              ]}
            />

            <h3 className={h3Class}>Kosten gelijk verdelen of naar inkomen?</h3>
            <p className="m-0 mb-3">
              Sommige stellen verdelen gezamenlijke kosten ieder voor de helft. Andere stellen kiezen voor een verdeling naar
              verhouding van hun inkomen.
            </p>
            <p className="m-0">
              Beide mogelijkheden kunnen passend zijn, afhankelijk van uw financiële situatie en onderlinge afspraken.
            </p>

            <h3 className={h3Class}>Rekenvoorbeeld: woonlasten verdelen naar inkomen</h3>
            <p className="m-0 mb-3">Stel dat uw gezamenlijke huishoudelijke kosten €2.000 per maand bedragen.</p>
            <DataTable
              caption="Voorbeeld van een kostenverdeling naar inkomen"
              headers={["Onderdeel", "Partner 1", "Partner 2"]}
              numeric
              rows={[
                ["Netto maandinkomen", "€3.000", "€2.000"],
                ["Aandeel gezamenlijk inkomen", "60%", "40%"],
                ["Bijdrage gezamenlijke kosten", "€1.200", "€800"],
                ["Resterend persoonlijk inkomen", "€1.800", "€1.200"],
              ]}
            />
            <p className="m-0 mb-3">Bij een gelijke verdeling zou iedere partner €1.000 bijdragen.</p>
            <p className="m-0 mb-3">
              Bij een inkomensafhankelijke verdeling draagt de partner met het hogere inkomen in dit voorbeeld meer bij aan de
              gezamenlijke kosten.
            </p>
            <p className="m-0 mb-4">
              Dit is uitsluitend een voorbeeld van een mogelijke kostenverdeling. Het bepaalt niet automatisch uw
              eigendomsrechten of hypotheekverplichtingen.
            </p>
            <HuishoudenCalculator />

            <h3 className={h3Class}>Een gezamenlijke bankrekening openen</h3>
            <p className="m-0 mb-3">
              Een gezamenlijke bankrekening kan helpen om overzicht te houden over huishoudelijke uitgaven.
            </p>
            <p className="m-0 mb-3">U kunt ervoor kiezen om:</p>
            <Lijst
              items={[
                "Uw persoonlijke bankrekeningen te behouden",
                "Iedere maand een afgesproken bedrag over te maken",
                "Gezamenlijke kosten vanuit één rekening te betalen",
                "Samen een financiële buffer op te bouwen",
              ]}
            />
            <p className="m-0 mt-3">
              Maak ook afspraken over het gebruik en de verdeling van het saldo wanneer uw relatie eindigt.
            </p>
          </section>

          <section id="erfenis" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>6. Erfenis en testament bij samenwonen</h2>
            <p className="m-0 mb-3">
              Wanneer u ongehuwd samenwoont en geen geregistreerd partnerschap heeft, erft uw partner niet automatisch van u.
            </p>
            <p className="m-0">
              Zonder testament wordt uw nalatenschap verdeeld volgens de wettelijke erfopvolging. Afhankelijk van uw
              gezinssituatie kunnen bijvoorbeeld uw kinderen of andere familieleden erfgenaam zijn.
            </p>

            <h3 className={h3Class}>Wat is een verblijvingsbeding?</h3>
            <p className="m-0 mb-3">
              Met een verblijvingsbeding kunt u afspraken maken over gezamenlijke bezittingen wanneer een van beide partners
              overlijdt.
            </p>
            <p className="m-0 mb-3">Dit kan bijvoorbeeld betrekking hebben op:</p>
            <Lijst
              items={[
                "Een gezamenlijke koopwoning",
                "Gezamenlijke bankrekeningen",
                "Gezamenlijke inboedel",
                "Andere gezamenlijk gehouden bezittingen",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Een verblijvingsbeding heeft alleen betrekking op bezittingen die gezamenlijk eigendom zijn en onder de gemaakte
              afspraken vallen.
            </p>
            <p className="m-0 mb-3">
              Staat een woning uitsluitend op naam van uw partner? Dan wordt u door een verblijvingsbeding niet automatisch
              eigenaar van die woning.
            </p>
            <p className="m-0">
              Ook moet rekening worden gehouden met de hypotheekvoorwaarden en de betaalbaarheid van de woonlasten.
            </p>

            <h3 className={h3Class}>Heeft u naast een samenlevingscontract een testament nodig?</h3>
            <p className="m-0 mb-3">Een samenlevingscontract maakt uw partner niet automatisch erfgenaam.</p>
            <p className="m-0 mb-3">
              Wilt u dat uw partner persoonlijke bezittingen, vermogen of een woning die uitsluitend op uw naam staat erft?
              Dan kan een testament nodig zijn.
            </p>
            <p className="m-0">
              Een notaris kan u adviseren over de combinatie van een samenlevingscontract, verblijvingsbeding en testament.
            </p>
          </section>

          <section id="erfbelasting" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>7. Erfbelasting bij samenwonen in 2027</h2>
            <p className="m-0 mb-3">
              Voor de erfbelasting gelden andere voorwaarden voor partnerschap dan voor de inkomstenbelasting.
            </p>
            <p className="m-0 mb-3">
              Samenwonende partners kunnen onder voorwaarden in aanmerking komen voor de hogere partnervrijstelling en de
              bijbehorende belastingtarieven.
            </p>
            <p className="m-0 mb-3">
              Met een notarieel samenlevingscontract moet u doorgaans gedurende minimaal zes maanden vóór het overlijden aan
              de toepasselijke voorwaarden voldoen.
            </p>
            <p className="m-0 mb-3">Daarbij gelden onder andere eisen met betrekking tot:</p>
            <Lijst
              items={[
                "Een notarieel samenlevingscontract met wederzijdse zorgverplichting",
                "Meerderjarigheid",
                "Inschrijving op hetzelfde woonadres",
                "Het ontbreken van een andere partner voor de erfbelasting",
                "De toegestane familieverhouding",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Ook zonder notarieel samenlevingscontract kunt u onder voorwaarden partners voor de erfbelasting zijn, wanneer u
              minimaal vijf jaar onafgebroken op hetzelfde adres staat ingeschreven.
            </p>
            <p className="m-0 mb-3">
              Fiscaal partnerschap voor de erfbelasting betekent niet automatisch dat u van elkaar erft. Daarvoor kunnen
              afzonderlijke juridische afspraken nodig zijn.
            </p>
            <p className="m-0">
              Bekijk de actuele voorwaarden en vrijstellingen bij de{" "}
              <a
                href="https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/partners-voor-de-erfbelasting"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Belastingdienst over partners voor de erfbelasting
              </a>
              .
            </p>
          </section>

          <section id="pensioen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>8. Pensioen en partnerpensioen bij samenwonen</h2>
            <p className="m-0 mb-3">
              Wanneer u gaat samenwonen, is het belangrijk om te controleren wat er met uw pensioenvoorzieningen gebeurt
              wanneer een van u overlijdt.
            </p>
            <p className="m-0 mb-3">
              Uw partner heeft niet automatisch in iedere pensioenregeling recht op partnerpensioen.
            </p>
            <p className="m-0">De voorwaarden kunnen verschillen per pensioenuitvoerder en pensioenregeling.</p>

            <h3 className={h3Class}>Wat moet u controleren?</h3>
            <Lijst
              items={[
                "Of uw pensioenregeling partnerpensioen biedt",
                "Of uw partner moet worden aangemeld",
                "Welke documenten hiervoor nodig zijn",
                "Of een notarieel samenlevingscontract vereist is",
                "Welke gevolgen wijzigingen in uw pensioenregeling hebben",
                "Welk inkomen uw partner ontvangt wanneer u overlijdt",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              De overgang naar het nieuwe pensioenstelsel kan invloed hebben op de voorwaarden van uw pensioenregeling.
            </p>
            <p className="m-0 mb-3">Controleer daarom bij uw pensioenuitvoerder welke regels voor uw situatie gelden.</p>
            <p className="m-0 mb-3">Wilt u meer inzicht in uw pensioenvoorzieningen en financiële toekomst?</p>
            <p className="m-0 mb-4">
              Lees meer over ons{" "}
              <Link href="/pensioen" className={linkClass}>
                persoonlijk pensioenadvies
              </Link>
              .
            </p>
            <Cta plek="samenwonen-pensioen" onderwerp="pensioen">
              Bespreek uw pensioenvoorzieningen
            </Cta>
          </section>

          <section id="fiscaal" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>9. Fiscaal partnerschap bij samenwonen</h2>
            <p className="m-0 mb-3">Samenwonen betekent niet in alle gevallen dat u automatisch fiscale partners bent.</p>
            <p className="m-0 mb-3">
              Wanneer u ongehuwd samenwoont en op hetzelfde adres staat ingeschreven, kunt u onder verschillende voorwaarden
              fiscale partners worden.
            </p>
            <p className="m-0 mb-3">Dit kan bijvoorbeeld het geval zijn wanneer:</p>
            <Lijst
              items={[
                "U beiden meerderjarig bent en een notarieel samenlevingscontract heeft",
                "U samen een kind heeft",
                "Een van u een kind van de ander heeft erkend",
                "U als pensioenpartners bent aangemeld",
                "U samen eigenaar bent van de woning waarin u woont",
                "U voldoet aan de voorwaarden voor een samengesteld gezin",
              ]}
            />
            <p className="m-0 mt-3">Er gelden aanvullende voorwaarden en uitzonderingen.</p>

            <h3 className={h3Class}>Wat betekent fiscaal partnerschap voor uw hypotheek?</h3>
            <p className="m-0 mb-3">
              Fiscale partners kunnen bepaalde gezamenlijke inkomsten en aftrekposten onderling verdelen in hun
              belastingaangifte.
            </p>
            <p className="m-0 mb-3">Hieronder kunnen ook inkomsten en aftrekposten rond de eigen woning vallen.</p>
            <p className="m-0 mb-3">
              Welke verdeling passend is en welk belastingvoordeel mogelijk is, hangt af van uw persoonlijke fiscale
              situatie.
            </p>
            <p className="m-0">
              Controleer de actuele voorwaarden via de{" "}
              <a
                href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/relatie_familie_en_gezondheid/relatie/fiscaal_partnerschap/fiscaal_partnerschap"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Belastingdienst over fiscaal partnerschap
              </a>
              .
            </p>
          </section>

          <section id="toeslagen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>10. Samenwonen en toeslagen</h2>
            <p className="m-0 mb-3">Wanneer u gaat samenwonen, kan dit gevolgen hebben voor uw recht op toeslagen.</p>
            <p className="m-0 mb-3">Denk bijvoorbeeld aan:</p>
            <Lijst items={["Zorgtoeslag", "Huurtoeslag", "Kinderopvangtoeslag", "Kindgebonden budget"]} />
            <p className="m-0 mt-3 mb-3">
              Wanneer u toeslagpartners wordt, kan het inkomen en vermogen van uw partner invloed hebben op de hoogte van uw
              toeslagen.
            </p>
            <p className="m-0 mb-3">
              Ook een medebewoner die geen toeslagpartner is, kan in bepaalde situaties invloed hebben op de huurtoeslag.
            </p>
            <p className="m-0 mb-3">Fiscaal partnerschap en toeslagpartnerschap zijn niet altijd hetzelfde.</p>
            <p className="m-0">
              Controleer daarom tijdig uw nieuwe situatie bij de Belastingdienst en geef relevante wijzigingen door.
            </p>
          </section>

          <section id="verzekeringen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>11. Welke verzekeringen moet u regelen bij samenwonen?</h2>
            <p className="m-0 mb-3">
              Wanneer twee huishoudens worden samengevoegd, kunnen bestaande verzekeringen elkaar overlappen of onvoldoende
              aansluiten bij de nieuwe situatie.
            </p>
            <p className="m-0">Het is daarom verstandig om uw verzekeringen opnieuw te bekijken.</p>

            <h3 className={h3Class}>Woonhuis- en inboedelverzekering</h3>
            <p className="m-0">Controleer of uw woning en gezamenlijke bezittingen passend verzekerd zijn.</p>

            <h3 className={h3Class}>Aansprakelijkheidsverzekering</h3>
            <p className="m-0">
              Bekijk of beide partners onder de bestaande verzekering vallen of dat de dekking moet worden aangepast.
            </p>

            <h3 className={h3Class}>Rechtsbijstandverzekering</h3>
            <p className="m-0">Controleer welke personen en situaties onder uw bestaande polis vallen.</p>

            <h3 className={h3Class}>Reisverzekering</h3>
            <p className="m-0">Mogelijk kunt u afzonderlijke reisverzekeringen vervangen door een gezamenlijke verzekering.</p>

            <h3 className={h3Class}>Overlijdensrisicoverzekering</h3>
            <p className="m-0 mb-3">Bij een gezamenlijke hypotheek kan een overlijdensrisicoverzekering relevant zijn.</p>
            <p className="m-0 mb-3">
              Wanneer een van u overlijdt, kan het gezamenlijke inkomen aanzienlijk afnemen. Een passende verzekering kan
              helpen om bepaalde financiële gevolgen op te vangen.
            </p>
            <p className="m-0 mb-3">
              Welke verzekeringen nodig zijn, hangt af van uw persoonlijke situatie en bestaande dekking.
            </p>
            <p className="m-0 mb-4">
              Lees meer over{" "}
              <Link href="/verzekeringen" className={linkClass}>
                particulier verzekeringsadvies
              </Link>{" "}
              en{" "}
              <Link href="/nieuws/verzekeringen-bij-uw-hypotheek" className={linkClass}>
                verzekeringen bij uw hypotheek
              </Link>
              .
            </p>
            <Cta plek="samenwonen-verzekeringen" onderwerp="verzekeringen">
              Laat uw verzekeringen beoordelen
            </Cta>
          </section>

          <section id="relatievorm" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>12. Samenwonen, trouwen of geregistreerd partnerschap?</h2>
            <p className="m-0 mb-3">
              Een samenlevingscontract, huwelijk en geregistreerd partnerschap hebben verschillende juridische gevolgen.
            </p>
            <DataTable
              caption="Verschillen tussen ongehuwd samenwonen en huwelijk of geregistreerd partnerschap"
              headers={["Onderwerp", "Ongehuwd samenwonen", "Huwelijk of geregistreerd partnerschap"]}
              rows={[
                ["Financiële afspraken", "Zelf vastleggen", "Deels wettelijk geregeld"],
                ["Automatisch erfgenaam", "Nee", "In beginsel wel"],
                [
                  "Gemeenschap van goederen",
                  "Niet automatisch",
                  "Standaard beperkte gemeenschap, behoudens andere afspraken",
                ],
                ["Partnerpensioen", "Voorwaarden pensioenregeling", "Voorwaarden pensioenregeling"],
                ["Gezamenlijke hypotheek", "Mogelijk", "Mogelijk"],
                ["Beëindiging relatie", "Afhankelijk van gemaakte afspraken", "Formele beëindigingsprocedure"],
              ]}
            />
            <p className="m-0 mb-3">
              Sinds 2018 geldt bij een huwelijk of geregistreerd partnerschap in beginsel een beperkte gemeenschap van
              goederen, tenzij andere voorwaarden zijn vastgelegd.
            </p>
            <p className="m-0 mb-3">
              Welke relatievorm bij u past, hangt af van uw persoonlijke wensen, financiële situatie en juridische
              omstandigheden.
            </p>
            <p className="m-0">Een notaris kan u adviseren over de verschillen.</p>
          </section>

          <section id="uit-elkaar" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Wat gebeurt er met uw hypotheek als u uit elkaar gaat?</h2>
            <p className="m-0 mb-3">
              Wanneer u samen een woning bezit en uw relatie eindigt, moet u bepalen wat er met de woning en hypotheek
              gebeurt.
            </p>
            <p className="m-0">Er zijn verschillende mogelijkheden.</p>

            <h3 className={h3Class}>Een van beide partners neemt de woning over</h3>
            <p className="m-0 mb-3">
              Wanneer een partner in de woning wil blijven wonen, moet worden beoordeeld of diegene de hypotheek zelfstandig
              kan dragen.
            </p>
            <p className="m-0 mb-3">
              Ook kunnen afspraken nodig zijn over het uitkopen van de andere partner en het verdelen van de overwaarde.
            </p>
            <p className="m-0">
              De geldverstrekker moet instemmen met het ontslag van de vertrekkende partner uit de hoofdelijke
              aansprakelijkheid.
            </p>

            <h3 className={h3Class}>U verkoopt de woning</h3>
            <p className="m-0 mb-3">
              Wanneer u de woning verkoopt, wordt de resterende hypotheekschuld doorgaans afgelost uit de verkoopopbrengst.
            </p>
            <p className="m-0">
              Eventuele overwaarde of restschuld moet vervolgens worden verdeeld volgens de eigendomsverhouding en
              toepasselijke afspraken.
            </p>

            <h3 className={h3Class}>U blijft tijdelijk gezamenlijk eigenaar</h3>
            <p className="m-0 mb-3">
              In sommige situaties kan het mogelijk zijn om tijdelijk gezamenlijk eigenaar te blijven.
            </p>
            <p className="m-0 mb-3">
              Hierbij blijven financiële verplichtingen bestaan. Duidelijke afspraken en inzicht in de gevolgen voor beide
              partners zijn belangrijk.
            </p>
            <p className="m-0">
              Door vooraf afspraken te maken, kunt u financiële onzekerheid bij beëindiging van de relatie beperken.
            </p>
          </section>

          <section id="rechten" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Welke rechten heeft u na jarenlang samenwonen?</h2>
            <p className="m-0 mb-3">
              Ook wanneer u vijf, tien of twintig jaar samenwoont, krijgt u niet automatisch dezelfde juridische rechten als
              gehuwde of geregistreerde partners.
            </p>
            <p className="m-0 mb-3">
              De duur van uw samenwoning kan wel relevant zijn voor specifieke regelingen, bijvoorbeeld voor de erfbelasting.
            </p>
            <p className="m-0">
              Voor zaken zoals eigendom, erfenis en financiële afspraken blijft het belangrijk om te controleren wat juridisch
              is vastgelegd.
            </p>
          </section>

          <section id="advies" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Persoonlijk financieel advies wanneer u gaat samenwonen</h2>
            <p className="m-0 mb-3">
              Gaat u samen een huis kopen, trekt u bij uw partner in of wilt u uw bestaande hypotheek aanpassen?
            </p>
            <p className="m-0 mb-3">
              Bij Haruna helpen wij u inzicht te krijgen in de financiële gevolgen van samenwonen.
            </p>
            <p className="m-0 mb-3">Wij kijken onder andere naar:</p>
            <Lijst
              items={[
                "Uw gezamenlijke hypotheekmogelijkheden",
                "Uw bestaande hypotheek",
                "De betaalbaarheid van uw woonlasten",
                "Uw verzekeringsbehoefte",
                "Uw pensioenvoorzieningen",
                "Uw persoonlijke en gezamenlijke financiële situatie",
              ]}
            />
            <p className="m-0 mt-3 mb-3">
              Voor juridische documenten zoals een samenlevingscontract, testament of eigendomsakte verwijzen wij u naar een
              notaris.
            </p>
            <p className="m-0 mb-4">U ontvangt persoonlijk financieel advies via videobellen, in heel Nederland.</p>
            <Cta plek="samenwonen-advies" onderwerp="overig">
              Vraag vrijblijvend financieel advies aan
            </Cta>
            <p className="m-0 mt-3 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is gratis en vrijblijvend.</p>
          </section>

          <section id="faq" className="mt-10 scroll-mt-24" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className={h2Class}>
              Veelgestelde vragen over samenwonen en hypotheken
            </h2>
            <ArticleFaqAccordion items={FAQS} />
          </section>

          <section className="mt-10">
            <h2 className={h2Class}>Meer informatie over hypotheken en financiële zaken</h2>
            <Lijst
              items={[
                <Link key="advies" href="/hypotheken" className={linkClass}>
                  Onafhankelijk hypotheekadvies
                </Link>,
                <Link key="calc" href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                  Bereken uw gezamenlijke hypotheek
                </Link>,
                <Link key="checklist" href="/hypotheek-checklist" className={linkClass}>
                  Hypotheek checklist
                </Link>,
                <Link key="annuitair" href="/nieuws/annuitair-vs-lineair-aflossen" className={linkClass}>
                  Annuïtair of lineair aflossen
                </Link>,
                <Link key="verz-hyp" href="/nieuws/verzekeringen-bij-uw-hypotheek" className={linkClass}>
                  Verzekeringen bij uw hypotheek
                </Link>,
                <Link key="pensioen" href="/pensioen" className={linkClass}>
                  Persoonlijk pensioenadvies
                </Link>,
                <Link key="verz" href="/verzekeringen" className={linkClass}>
                  Onafhankelijk verzekeringsadvies
                </Link>,
              ]}
            />
          </section>

          <section id="bronnen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Bronnen en officiële informatie</h2>
            <Lijst
              items={[
                <a
                  key="rijksoverheid"
                  href="https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/trouwen-samenlevingscontract-en-geregistreerd-partnerschap/samenlevingscontract-afsluiten"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Rijksoverheid – Waar moet ik aan denken bij een samenlevingscontract?
                </a>,
                <a
                  key="notaris-samenwonen"
                  href="https://www.notaris.nl/samen-verder/samenwonen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Notaris.nl – Samenwonen
                </a>,
                <a
                  key="notaris-kopen"
                  href="https://www.notaris.nl/wonen/een-woning-kopen/samen-een-huis-kopen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Notaris.nl – Samen een huis kopen
                </a>,
                <a
                  key="notaris-verblijving"
                  href="https://www.notaris.nl/samen-verder/verblijvingsbeding/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Notaris.nl – Wat is een verblijvingsbeding?
                </a>,
                <a
                  key="fiscaal"
                  href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/relatie_familie_en_gezondheid/relatie/fiscaal_partnerschap/fiscaal_partnerschap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Belastingdienst – Fiscaal partnerschap
                </a>,
                <a
                  key="erfbelasting"
                  href="https://www.belastingdienst.nl/wps/wcm/connect/nl/erfbelasting/content/partners-voor-de-erfbelasting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Belastingdienst – Partners voor de erfbelasting
                </a>,
              ]}
            />
            <p className="m-0 mt-4">
              Dit artikel biedt algemene financiële en juridische informatie ter voorbereiding op samenwonen in 2027. Het
              vervangt geen persoonlijk financieel, fiscaal of notarieel advies.
            </p>
          </section>

          <section className="mt-10 rounded-2xl bg-nbg-blue text-white p-6 sm:p-8">
            <h2 className="text-white text-xl lg:text-2xl font-bold m-0 mb-3">
              Samenwonen begint met goede financiële afspraken
            </h2>
            <p className="text-white/90 m-0 mb-3">
              Wilt u samen een woning kopen, uw partner toevoegen aan uw hypotheek of weten wat samenwonen betekent voor uw
              financiële situatie?
            </p>
            <p className="text-white/90 m-0 mb-5">
              Bespreek uw mogelijkheden met Harm Jan Schouwstra, financieel adviseur bij Haruna.
            </p>
            <Cta plek="samenwonen-slot" onderwerp="overig">
              Plan een vrijblijvend gesprek
            </Cta>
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
