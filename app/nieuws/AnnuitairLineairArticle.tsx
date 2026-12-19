import Link from "next/link";
import type { ReactNode } from "react";
import ArticleAuthorDisclaimer from "../components/ArticleAuthorDisclaimer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { LeadButton } from "../components/lead/LeadForm";
import AnnuitairLineairCalculator from "./AnnuitairLineairCalculator";
import ArticleFaqAccordion from "./ArticleFaqAccordion";
import type { Article } from "./articles-data";

const PAGE_URL = "https://haruna.nl/nieuws/annuitair-vs-lineair-aflossen";
const TITLE = "Annuïtair of lineair aflossen 2027: Verschil & Berekenen";
const DESCRIPTION =
  "Annuïteitenhypotheek of lineaire hypotheek in 2027? Vergelijk maandlasten, totale rente, voor- en nadelen en bereken welke hypotheekvorm bij u past.";
const PUBLISHED = "2026-03-08";
const MODIFIED = "2026-12-19";
const linkClass = "text-nbg-green font-semibold hover:underline";
const h2Class = "text-nbg-blue text-xl lg:text-2xl font-bold m-0 mb-3 scroll-mt-24";
const h3Class = "text-nbg-blue text-lg font-semibold m-0 mb-2 mt-6 scroll-mt-24";
const ctaClass =
  "inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors";

const TOC = [
  { href: "#verschil", label: "Wat is het verschil tussen annuïtair en lineair aflossen?" },
  { href: "#berekenen", label: "Annuïtair of lineair aflossen berekenen" },
  { href: "#annuitair", label: "Hoe werkt een annuïteitenhypotheek?" },
  { href: "#lineair", label: "Hoe werkt een lineaire hypotheek?" },
  { href: "#rekenvoorbeeld", label: "Rekenvoorbeeld" },
  { href: "#maandlasten", label: "Vergelijking van de maandlasten" },
  { href: "#rentekosten", label: "Laagste totale rentekosten" },
  { href: "#schuld", label: "Hoe snel daalt uw hypotheekschuld?" },
  { href: "#voordelen-annuitair", label: "Voor- en nadelen van een annuïteitenhypotheek" },
  { href: "#voordelen-lineair", label: "Voor- en nadelen van een lineaire hypotheek" },
  { href: "#renteaftrek", label: "Hypotheekrenteaftrek in 2027" },
  { href: "#welke-past", label: "Welke hypotheekvorm past bij u?" },
  { href: "#starters", label: "Welke hypotheekvorm is geschikt voor starters?" },
  { href: "#pensioen", label: "Aflossen richting uw pensioen" },
  { href: "#combineren", label: "Annuïtair en lineair combineren" },
  { href: "#omzetten", label: "Omzetten naar een lineaire hypotheek" },
  { href: "#advies", label: "Persoonlijk hypotheekadvies" },
  { href: "#faq", label: "Veelgestelde vragen" },
  { href: "#bronnen", label: "Bronnen" },
];

const FAQS = [
  {
    question: "Wat is het verschil tussen annuïtair en lineair aflossen?",
    answer:
      "Bij annuïtair aflossen betaalt u bij een gelijkblijvende rente iedere maand hetzelfde bruto bedrag. Bij lineair aflossen betaalt u iedere maand hetzelfde aflossingsbedrag, waardoor uw rentelasten en bruto maandlasten geleidelijk dalen.",
  },
  {
    question: "Wat is beter: een annuïteitenhypotheek of een lineaire hypotheek?",
    answer:
      "Dat hangt af van uw financiële situatie. Een annuïteitenhypotheek biedt lagere beginlasten, terwijl een lineaire hypotheek bij gelijke uitgangspunten lagere totale rentelasten heeft.",
  },
  {
    question: "Welke hypotheekvorm heeft de laagste maandlasten?",
    answer:
      "Een annuïteitenhypotheek heeft bij gelijke uitgangspunten lagere bruto maandlasten aan het begin van de looptijd. Bij een lineaire hypotheek dalen de maandlasten en worden deze later doorgaans lager.",
  },
  {
    question: "Is lineair aflossen goedkoper dan annuïtair aflossen?",
    answer:
      "Bij hetzelfde hypotheekbedrag, rentepercentage en dezelfde looptijd betaalt u met lineair aflossen minder totale bruto rente. Of dit ook financieel de beste keuze voor u is, hangt mede af van uw fiscale situatie en financiële mogelijkheden.",
  },
  {
    question: "Hoe bereken ik een lineaire hypotheek?",
    answer:
      "Deel het hypotheekbedrag door het aantal maanden van de looptijd. Dit is uw vaste maandelijkse aflossing. Tel hierbij de maandelijkse rente over de resterende hypotheekschuld op.",
  },
  {
    question: "Hoe bereken ik een annuïteitenhypotheek?",
    answer:
      "De maandelijkse annuïteit wordt berekend op basis van het hypotheekbedrag, rentepercentage en de looptijd. Gebruik de calculator bovenaan deze pagina om uw bruto maandlasten te berekenen.",
  },
  {
    question: "Hoeveel kost een hypotheek van €300.000 per maand?",
    answer:
      "Bij 4% rente en een looptijd van 30 jaar bedraagt de bruto maandlast van een annuïteitenhypotheek ongeveer €1.432. Bij een lineaire hypotheek bedraagt de eerste bruto maandlast ongeveer €1.833, waarna deze geleidelijk daalt.",
  },
  {
    question: "Krijg ik hypotheekrenteaftrek bij beide hypotheekvormen?",
    answer:
      "Ja, beide hypotheekvormen kunnen voldoen aan de fiscale aflossingseis voor hypotheekrenteaftrek. U moet daarnaast aan de overige toepasselijke fiscale voorwaarden voldoen.",
  },
  {
    question: "Kan ik extra aflossen op een annuïteitenhypotheek of lineaire hypotheek?",
    answer:
      "Bij beide hypotheekvormen kan extra aflossen mogelijk zijn. Hoeveel u zonder vergoeding mag aflossen en wat de gevolgen zijn voor uw maandlasten, hangt af van uw hypotheekvoorwaarden.",
  },
  {
    question: "Kan ik een annuïteitenhypotheek omzetten naar een lineaire hypotheek?",
    answer:
      "Dit kan mogelijk zijn, afhankelijk van uw geldverstrekker en hypotheekvoorwaarden. Laat vooraf beoordelen welke financiële en fiscale gevolgen de wijziging heeft.",
  },
  {
    question: "Kan ik beide hypotheekvormen combineren?",
    answer:
      "Een hypotheek kan mogelijk uit meerdere leningdelen bestaan, waarbij u bijvoorbeeld een deel annuïtair en een deel lineair aflost. De mogelijkheden hangen af van uw geldverstrekker en persoonlijke situatie.",
  },
  {
    question: "Zijn mijn maandlasten altijd hetzelfde bij een annuïteitenhypotheek?",
    answer:
      "Uw bruto maandlast blijft gelijk zolang het rentepercentage en de overige relevante leningvoorwaarden niet veranderen. Uw netto maandlast kan wel veranderen door fiscale ontwikkelingen en afnemende hypotheekrenteaftrek.",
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
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`text-left font-semibold px-4 py-3 align-top ${index === 1 ? "text-[#76a348]" : index === 2 ? "text-[#1B3156]" : "text-nbg-blue"}`}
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
                  <td key={`${row[0]}-${index}`} className="px-4 py-3 text-nbg-blue/85 align-top tabular-nums">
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

function Cta({ plek, onderwerp, children }: { plek: string; onderwerp: "hypotheek" | "hypotheekberekening"; children: ReactNode }) {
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
    { "@type": "ListItem", position: 3, name: "Annuïtair of lineair aflossen", item: PAGE_URL },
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

export default function AnnuitairLineairArticle({ article }: { article: Article | undefined }) {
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
              <span className="text-nbg-blue font-medium">Annuïtair of lineair aflossen</span>
            </nav>
            <p className="text-nbg-primary font-semibold text-sm uppercase tracking-wider mb-2">Hypotheken</p>
            <h1 className="text-nbg-blue text-3xl sm:text-4xl lg:text-[2.25rem] font-bold tracking-tight leading-tight mb-3">
              Annuïtair of lineair aflossen in 2027: verschillen, voordelen en rekenvoorbeelden
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-nbg-blue/70">
              <span>
                Gepubliceerd <time dateTime={PUBLISHED}>{article?.date ?? "08-03-26"}</time>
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
                alt="Het verschil tussen annuïtair en lineair aflossen"
                className="w-full h-full max-h-[380px] object-cover"
              />
            </div>
          ) : null}

          <p className="m-0 mb-3">
            Gaat u in 2027 een hypotheek afsluiten en twijfelt u tussen een annuïteitenhypotheek en een lineaire hypotheek?
            Beide hypotheekvormen bieden de mogelijkheid om uw hypotheek volledig af te lossen, maar verschillen in
            maandlasten, aflossingssnelheid en totale rentekosten.
          </p>
          <p className="m-0 mb-3">
            Bij een annuïteitenhypotheek blijven uw bruto maandlasten gedurende de rentevaste periode gelijk. Bij een lineaire
            hypotheek begint u met hogere maandlasten, die vervolgens geleidelijk dalen.
          </p>
          <p className="m-0 mb-6">
            Welke hypotheekvorm beter bij u past, hangt af van uw inkomen, financiële situatie en toekomstplannen.
          </p>

          <DataTable
            caption="Vergelijking van een annuïteitenhypotheek en een lineaire hypotheek"
            headers={["Kenmerk", "Annuïteitenhypotheek", "Lineaire hypotheek"]}
            rows={[
              ["Bruto maandlasten", "Gelijk bij ongewijzigde rente", "Geleidelijk dalend"],
              ["Maandlasten bij aanvang", "Lager", "Hoger"],
              ["Maandelijkse aflossing", "Neemt toe", "Blijft gelijk"],
              ["Maandelijkse rente", "Neemt af", "Neemt af"],
              ["Aflossingssnelheid", "Langzamer in de beginjaren", "Sneller in de beginjaren"],
              ["Totale rentelasten", "Hoger", "Lager"],
              ["Hypotheekrenteaftrek", "Onder voorwaarden", "Onder voorwaarden"],
              ["Volledig afgelost na looptijd", "Ja", "Ja"],
            ]}
          />

          <section id="berekenen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Annuïtair of lineair aflossen berekenen</h2>
            <p className="m-0 mb-4">
              Bereken zelf het verschil tussen een annuïteitenhypotheek en een lineaire hypotheek. Vul uw hypotheekbedrag,
              rentepercentage en gewenste looptijd in en vergelijk de bruto maandlasten en totale rentekosten.
            </p>
            <AnnuitairLineairCalculator />
            <p className="m-0 mt-4 mb-3">
              De berekening is indicatief en gaat uit van een gelijkblijvende rente gedurende de volledige looptijd.
              Belastingvoordeel, advieskosten, verzekeringen en overige woonlasten zijn niet meegerekend.
            </p>
            <p className="m-0">
              Wilt u weten hoeveel u op basis van uw inkomen kunt lenen? Gebruik onze{" "}
              <Link href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                hypotheekcalculator
              </Link>
              .
            </p>
          </section>

          <nav className="mt-10 rounded-2xl border border-nbg-light-gray/60 bg-white p-5 sm:p-6" aria-label="Inhoud">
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

          <section id="verschil" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Wat is het verschil tussen annuïtair en lineair aflossen?</h2>
            <p className="m-0 mb-3">
              Het belangrijkste verschil is de manier waarop u uw hypotheekschuld aflost en hoe uw maandlasten zich
              ontwikkelen.
            </p>
            <p className="m-0">
              De vergelijking gaat uit van hetzelfde hypotheekbedrag, dezelfde rente en dezelfde looptijd, zonder
              tussentijdse wijzigingen.
            </p>
          </section>

          <section id="annuitair" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hoe werkt een annuïteitenhypotheek?</h2>
            <p className="m-0 mb-3">
              Bij een annuïteitenhypotheek betaalt u iedere maand een vast bruto bedrag zolang het rentepercentage niet
              verandert. Dit bedrag bestaat uit rente en aflossing.
            </p>
            <p className="m-0 mb-3">De verhouding tussen beide verandert gedurende de looptijd:</p>
            <Lijst
              items={[
                "In het begin betaalt u relatief veel rente en weinig aflossing.",
                "Naarmate uw hypotheekschuld afneemt, betaalt u minder rente.",
                "Het bedrag dat u maandelijks aflost, neemt geleidelijk toe.",
                "Aan het einde van de looptijd is uw hypotheek volledig afgelost.",
              ]}
            />
            <p className="m-0 mt-3">
              Hoewel uw bruto maandlasten bij een gelijkblijvende rente gelijk blijven, kunnen uw netto maandlasten veranderen
              door een afnemend belastingvoordeel.
            </p>
            <h3 className={h3Class}>Wat betekent annuïtair aflossen?</h3>
            <p className="m-0 mb-3">
              Annuïtair aflossen betekent dat u een vast periodiek bedrag betaalt dat bestaat uit rente en aflossing. Dit
              bedrag wordt ook wel een annuïteit genoemd.
            </p>
            <p className="m-0">
              Doordat uw hypotheekschuld geleidelijk afneemt, bestaat een steeds groter deel van uw maandelijkse betaling uit
              aflossing.
            </p>
          </section>

          <section id="lineair" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hoe werkt een lineaire hypotheek?</h2>
            <p className="m-0 mb-3">
              Bij een lineaire hypotheek lost u iedere maand hetzelfde bedrag af op uw hypotheekschuld. Daarnaast betaalt u
              rente over de resterende schuld.
            </p>
            <p className="m-0 mb-3">
              Omdat uw hypotheekschuld iedere maand met een vast bedrag afneemt, worden uw rentelasten geleidelijk lager.
            </p>
            <Lijst
              items={[
                "De maandelijkse aflossing blijft gelijk.",
                "De openstaande hypotheekschuld neemt gelijkmatig af.",
                "De maandelijkse rentelasten dalen bij een gelijkblijvende rente.",
                "Uw bruto maandlasten worden geleidelijk lager.",
              ]}
            />
            <p className="m-0 mt-3">Aan het einde van de looptijd heeft u de volledige hypotheekschuld afgelost.</p>
            <h3 className={h3Class}>Wat betekent lineair aflossen?</h3>
            <p className="m-0 mb-3">Lineair aflossen betekent dat u uw hypotheekschuld in gelijke delen terugbetaalt.</p>
            <p className="m-0 mb-3">Bij een hypotheek van €300.000 met een looptijd van 30 jaar bedraagt de maandelijkse aflossing:</p>
            <p className="m-0 mb-3 font-medium text-nbg-blue">€300.000 / 360 maanden = €833,33 per maand.</p>
            <p className="m-0">Bovenop deze aflossing betaalt u rente over de resterende hypotheekschuld.</p>
          </section>

          <section id="rekenvoorbeeld" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Rekenvoorbeeld: annuïteitenhypotheek versus lineaire hypotheek</h2>
            <p className="m-0 mb-3">
              Om het verschil tussen beide hypotheekvormen inzichtelijk te maken, vergelijken we een hypotheek met de volgende
              uitgangspunten:
            </p>
            <Lijst
              items={[
                "Hypotheekbedrag: €300.000",
                "Hypotheekrente: 4%",
                "Looptijd: 30 jaar",
                "Rente blijft gedurende de volledige looptijd gelijk",
                "Geen extra aflossingen",
              ]}
            />
            <p className="m-0 mt-3">
              Het rentepercentage is uitsluitend gekozen als rekenvoorbeeld en is geen actuele hypotheekrente of renteaanbod.
            </p>
            <h3 className={h3Class}>Annuïteitenhypotheek van €300.000</h3>
            <p className="m-0 mb-3">Bij een annuïteitenhypotheek bedraagt uw bruto maandlast ongeveer €1.432.</p>
            <p className="m-0 mb-2">In de eerste maand bestaat dit bedrag uit:</p>
            <Lijst items={["Rente: €1.000", "Aflossing: €432", "Totale bruto maandlast: €1.432"]} />
            <p className="m-0 mt-3 mb-2">Na 15 jaar bestaat uw eerstvolgende maandbetaling uit ongeveer:</p>
            <Lijst items={["Rente: €645", "Aflossing: €787", "Totale bruto maandlast: €1.432"]} />
            <p className="m-0 mt-3">Uw maandlast blijft gelijk, maar u lost steeds meer af.</p>
            <h3 className={h3Class}>Lineaire hypotheek van €300.000</h3>
            <p className="m-0 mb-3">Bij een lineaire hypotheek bedraagt uw vaste maandelijkse aflossing ongeveer €833.</p>
            <p className="m-0 mb-2">In de eerste maand betaalt u:</p>
            <Lijst items={["Rente: €1.000", "Aflossing: €833", "Totale bruto maandlast: €1.833"]} />
            <p className="m-0 mt-3 mb-2">Na 15 jaar bestaat uw eerstvolgende maandbetaling uit ongeveer:</p>
            <Lijst items={["Rente: €500", "Aflossing: €833", "Totale bruto maandlast: €1.333"]} />
            <p className="m-0 mt-3">Uw maandlast neemt geleidelijk af doordat u steeds minder rente betaalt.</p>
          </section>

          <section id="maandlasten" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Vergelijking van de maandlasten gedurende 30 jaar</h2>
            <DataTable
              caption="Bruto maandlasten bij €300.000, 4% rente en 30 jaar"
              headers={["Moment", "Annuïteitenhypotheek", "Lineaire hypotheek"]}
              rows={[
                ["Eerste maand", "€1.432", "€1.833"],
                ["Na 5 jaar", "€1.432", "€1.667"],
                ["Na 10 jaar", "€1.432", "€1.500"],
                ["Na 15 jaar", "€1.432", "€1.333"],
                ["Na 20 jaar", "€1.432", "€1.167"],
                ["Na 25 jaar", "€1.432", "€1.000"],
                ["Laatste maand", "€1.432", "€836"],
              ]}
            />
            <p className="m-0 mb-3">
              De bedragen zijn afgerond en tonen de bruto maandlast direct na het genoemde aantal jaren, met uitzondering van
              de eerste en laatste maand.
            </p>
            <p className="m-0">
              Bij dit rekenvoorbeeld zijn de maandlasten van de lineaire hypotheek vanaf ongeveer het twaalfde jaar lager dan
              die van de annuïteitenhypotheek.
            </p>
          </section>

          <section id="rentekosten" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Welke hypotheekvorm heeft de laagste totale rentekosten?</h2>
            <p className="m-0 mb-3">
              Bij hetzelfde hypotheekbedrag, rentepercentage en dezelfde looptijd betaalt u met een lineaire hypotheek minder
              totale rente dan met een annuïteitenhypotheek.
            </p>
            <p className="m-0 mb-3">
              Dat komt doordat u in de beginjaren sneller aflost en daardoor minder rente betaalt over de resterende
              hypotheekschuld.
            </p>
            <DataTable
              caption="Kosten over 30 jaar bij €300.000 en 4% rente"
              headers={["Kosten over 30 jaar", "Annuïteitenhypotheek", "Lineaire hypotheek"]}
              rows={[
                ["Hypotheekbedrag", "€300.000", "€300.000"],
                ["Totale rente", "€215.609", "€180.500"],
                ["Totale rente en aflossing", "€515.609", "€480.500"],
              ]}
            />
            <p className="m-0 mb-3">
              In dit voorbeeld betaalt u met een lineaire hypotheek ongeveer €35.109 minder bruto hypotheekrente over de
              volledige looptijd.
            </p>
            <p className="m-0 mb-3">Daar staat tegenover dat uw bruto maandlast in de eerste maand ongeveer €401 hoger is.</p>
            <p className="m-0">
              De hypotheekvorm met de laagste totale rentelasten is niet automatisch de beste keuze voor uw persoonlijke
              situatie. Ook uw maandelijkse budget, belastingvoordeel, financiële reserves en toekomstplannen zijn belangrijk.
            </p>
          </section>

          <section id="schuld" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hoe snel daalt uw hypotheekschuld?</h2>
            <p className="m-0 mb-3">
              Bij een lineaire hypotheek bouwt u in de beginjaren sneller vermogen op in uw woning door aflossing van de
              hypotheekschuld.
            </p>
            <DataTable
              caption="Resterende hypotheekschuld bij €300.000, 4% rente en 30 jaar"
              headers={["Resterende hypotheekschuld", "Annuïteitenhypotheek", "Lineaire hypotheek"]}
              rows={[
                ["Bij aanvang", "€300.000", "€300.000"],
                ["Na 5 jaar", "€271.343", "€250.000"],
                ["Na 10 jaar", "€236.352", "€200.000"],
                ["Na 15 jaar", "€193.628", "€150.000"],
                ["Na 20 jaar", "€141.463", "€100.000"],
                ["Na 25 jaar", "€77.770", "€50.000"],
                ["Na 30 jaar", "€0", "€0"],
              ]}
            />
            <p className="m-0 mb-3">Na 15 jaar heeft u bij de lineaire hypotheek in dit voorbeeld ongeveer €43.628 meer afgelost.</p>
            <p className="m-0">
              De werkelijke overwaarde van uw woning hangt daarnaast af van de actuele woningwaarde en eventuele andere
              hypotheekdelen.
            </p>
          </section>

          <section id="voordelen-annuitair" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Voor- en nadelen van een annuïteitenhypotheek</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-[#76a348] text-lg font-semibold m-0 mb-3">Voordelen</h3>
                <Lijst
                  items={[
                    "Lagere bruto maandlasten aan het begin van de looptijd.",
                    "Voorspelbare bruto maandlasten gedurende de rentevaste periode.",
                    "Meer financiële ruimte in de eerste jaren.",
                    "Mogelijkheid tot hypotheekrenteaftrek wanneer u aan de fiscale voorwaarden voldoet.",
                  ]}
                />
              </article>
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-nbg-blue text-lg font-semibold m-0 mb-3">Nadelen</h3>
                <Lijst
                  items={[
                    "Hogere totale rentelasten dan bij een vergelijkbare lineaire hypotheek.",
                    "Langzamere aflossing van de hypotheekschuld in de beginjaren.",
                    "Netto maandlasten kunnen stijgen door afnemende renteaftrek.",
                    "Bij een rentewijziging kunnen uw bruto maandlasten veranderen.",
                  ]}
                />
              </article>
            </div>
            <p className="m-0 mt-4">
              Een annuïteitenhypotheek kan aantrekkelijk zijn wanneer u lagere beginlasten belangrijk vindt, bijvoorbeeld omdat
              u uw eerste woning koopt of verwacht dat uw inkomen in de toekomst stijgt.
            </p>
          </section>

          <section id="voordelen-lineair" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Voor- en nadelen van een lineaire hypotheek</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-[#1B3156] text-lg font-semibold m-0 mb-3">Voordelen</h3>
                <Lijst
                  items={[
                    "Lagere totale rentelasten dan bij een vergelijkbare annuïteitenhypotheek.",
                    "Snellere aflossing van de hypotheekschuld in de beginjaren.",
                    "Geleidelijk dalende bruto maandlasten bij een gelijkblijvende rente.",
                    "Mogelijkheid tot hypotheekrenteaftrek wanneer u aan de fiscale voorwaarden voldoet.",
                  ]}
                />
              </article>
              <article className="rounded-2xl border border-nbg-light-gray/60 bg-white p-5 h-full">
                <h3 className="text-nbg-blue text-lg font-semibold m-0 mb-3">Nadelen</h3>
                <Lijst
                  items={[
                    "Hogere bruto maandlasten aan het begin van de looptijd.",
                    "Minder financiële ruimte in de eerste jaren.",
                    "De hogere beginlasten moeten binnen uw financiële mogelijkheden passen.",
                    "Bij een rentewijziging kunnen uw bruto maandlasten veranderen.",
                  ]}
                />
              </article>
            </div>
            <p className="m-0 mt-4">
              Een lineaire hypotheek kan aantrekkelijk zijn wanneer u de hogere beginlasten comfortabel kunt dragen en sneller
              wilt aflossen.
            </p>
          </section>

          <section id="renteaftrek" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Hypotheekrenteaftrek bij annuïtair en lineair aflossen in 2027</h2>
            <p className="m-0 mb-3">
              Voor nieuwe eigenwoningschulden die onder de aflossingseis sinds 1 januari 2013 vallen, geldt in beginsel dat de
              lening binnen maximaal 30 jaar ten minste annuïtair moet worden afgelost om in aanmerking te komen voor
              hypotheekrenteaftrek.
            </p>
            <p className="m-0 mb-3">Zowel een annuïteitenhypotheek als een lineaire hypotheek kan aan deze aflossingseis voldoen.</p>
            <p className="m-0 mb-3">
              Daarnaast gelden andere fiscale voorwaarden. Zo moet de lening onder meer zijn gebruikt voor de eigen woning,
              bijvoorbeeld voor de aankoop, verbetering of het onderhoud daarvan.
            </p>
            <p className="m-0">
              Voor bestaande hypotheken van vóór 2013 kunnen andere voorwaarden gelden op grond van het overgangsrecht.
            </p>
            <h3 className={h3Class}>Hypotheekrenteaftrek bij een annuïteitenhypotheek</h3>
            <p className="m-0 mb-3">
              Bij een annuïteitenhypotheek neemt het rentedeel van uw maandlast gedurende de looptijd af. Hierdoor neemt
              doorgaans ook het belastingvoordeel uit hypotheekrenteaftrek af.
            </p>
            <p className="m-0">
              Uw bruto maandlast blijft bij een gelijkblijvende rente gelijk, maar uw netto maandlast kan stijgen.
            </p>
            <h3 className={h3Class}>Hypotheekrenteaftrek bij een lineaire hypotheek</h3>
            <p className="m-0 mb-3">
              Bij een lineaire hypotheek neemt uw hypotheekschuld in de beginjaren sneller af. Hierdoor betaalt u steeds minder
              rente en neemt ook de mogelijke renteaftrek af.
            </p>
            <p className="m-0 mb-3">
              Uw bruto maandlasten dalen bij een gelijkblijvende rente. Onder gelijkblijvende fiscale omstandigheden dalen
              doorgaans ook uw netto maandlasten.
            </p>
            <p className="m-0 mb-3">
              De werkelijke netto maandlasten zijn afhankelijk van uw inkomen, fiscale situatie, eigenwoningforfait en de
              toepasselijke belastingregels.
            </p>
            <p className="m-0">
              Meer informatie vindt u bij de{" "}
              <a
                href="https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/hypotheekrente-aftrekken"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Belastingdienst over hypotheekrenteaftrek
              </a>
              .
            </p>
          </section>

          <section id="welke-past" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Annuïteitenhypotheek of lineaire hypotheek: welke past bij u?</h2>
            <p className="m-0 mb-3">
              Er bestaat geen hypotheekvorm die voor iedereen de beste keuze is. Uw inkomen, financiële verplichtingen,
              leeftijd en toekomstplannen spelen allemaal een rol.
            </p>
            <h3 className={h3Class}>Annuïtair aflossen kan bij u passen als:</h3>
            <Lijst
              items={[
                "U lagere maandlasten in de eerste jaren belangrijk vindt.",
                "U uw eerste woning koopt en financiële ruimte wilt behouden.",
                "U verwacht dat uw inkomen in de toekomst stijgt.",
                "U voorspelbare bruto maandlasten prettig vindt.",
                "U ruimte wilt houden voor andere uitgaven of financiële reserves.",
              ]}
            />
            <h3 className={h3Class}>Lineair aflossen kan bij u passen als:</h3>
            <Lijst
              items={[
                "U de hogere beginlasten comfortabel kunt dragen.",
                "U sneller wilt aflossen op uw hypotheekschuld.",
                "U minder totale hypotheekrente wilt betalen.",
                "U in de toekomst lagere maandlasten belangrijk vindt.",
                "U richting uw pensionering uw hypotheekschuld wilt verminderen.",
              ]}
            />
            <p className="m-0 mt-4 mb-4">
              Bij Haruna kijken wij niet alleen naar de totale rentekosten, maar ook naar de betaalbaarheid van uw hypotheek en
              uw financiële situatie op langere termijn.
            </p>
            <Cta plek="annuitair-lineair-past" onderwerp="hypotheek">
              Vraag vrijblijvend hypotheekadvies aan
            </Cta>
          </section>

          <section id="starters" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Welke hypotheekvorm is geschikt voor starters?</h2>
            <p className="m-0 mb-3">
              Voor starters kan een annuïteitenhypotheek aantrekkelijk zijn vanwege de lagere bruto maandlasten aan het begin
              van de looptijd.
            </p>
            <p className="m-0 mb-3">
              Bij het kopen van een eerste woning krijgt u vaak ook te maken met andere uitgaven, zoals inrichting, onderhoud en
              verzekeringen.
            </p>
            <p className="m-0 mb-3">
              Een lineaire hypotheek kan interessant zijn wanneer u voldoende financiële ruimte heeft om de hogere beginlasten
              te dragen en sneller wilt aflossen.
            </p>
            <p className="m-0">
              Wilt u weten welke hypotheekvorm aansluit bij uw inkomen? Bereken eerst uw{" "}
              <Link href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                indicatieve hypotheekbedrag en maandlasten
              </Link>
              .
            </p>
          </section>

          <section id="pensioen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Annuïtair of lineair aflossen richting uw pensioen</h2>
            <p className="m-0 mb-3">
              Wanneer uw pensionering dichterbij komt, kan uw inkomen veranderen. Het is daarom belangrijk om rekening te houden
              met uw toekomstige hypotheeklasten.
            </p>
            <p className="m-0 mb-3">
              Een lineaire hypotheek kan aantrekkelijk zijn vanwege de dalende maandlasten en snellere aflossing. Een
              annuïteitenhypotheek kan juist meer financiële ruimte bieden in de eerste jaren.
            </p>
            <p className="m-0 mb-3">
              Welke keuze passend is, hangt af van uw huidige inkomen, verwachte pensioeninkomen en bestaande
              hypotheekvoorzieningen.
            </p>
            <p className="m-0 mb-2">Lees ook:</p>
            <Lijst
              items={[
                <Link key="56" href="/nieuws/huis-kopen-56-plusser" className={linkClass}>
                  Een hypotheek afsluiten als 56- of 57-plusser
                </Link>,
                <Link key="pensioen" href="/pensioen" className={linkClass}>
                  Persoonlijk pensioenadvies
                </Link>,
              ]}
            />
          </section>

          <section id="combineren" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Kunt u annuïtair en lineair aflossen combineren?</h2>
            <p className="m-0 mb-3">Ja, het kan mogelijk zijn om uw hypotheek op te splitsen in meerdere leningdelen.</p>
            <p className="m-0 mb-3">U kunt bijvoorbeeld een deel van uw hypotheek annuïtair aflossen en een ander deel lineair.</p>
            <p className="m-0 mb-4">
              Hiermee combineert u verschillende aflossingsschema&apos;s en maandlasten. Of een combinatie mogelijk en passend
              is, hangt af van uw geldverstrekker, financiële situatie en hypotheekvoorwaarden.
            </p>
            <Cta plek="annuitair-lineair-combineren" onderwerp="hypotheek">
              Bespreek uw hypotheekmogelijkheden
            </Cta>
          </section>

          <section id="omzetten" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Kunt u een annuïteitenhypotheek omzetten naar een lineaire hypotheek?</h2>
            <p className="m-0 mb-3">
              Het kan mogelijk zijn om tijdens de looptijd van hypotheekvorm te veranderen. Dit is afhankelijk van de
              voorwaarden van uw geldverstrekker en uw financiële situatie.
            </p>
            <p className="m-0 mb-3">
              Bij het omzetten van een annuïteitenhypotheek naar een lineaire hypotheek kunnen uw maandlasten veranderen. Ook
              kunnen er administratieve kosten of fiscale aandachtspunten zijn.
            </p>
            <p className="m-0 mb-3">
              Een wijziging van hypotheekvorm betekent niet automatisch dat uw termijn voor hypotheekrenteaftrek opnieuw begint.
            </p>
            <p className="m-0">
              Laat daarom vooraf beoordelen welke gevolgen een wijziging heeft voor uw hypotheek, maandlasten en fiscale
              situatie.
            </p>
          </section>

          <section id="advies" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Persoonlijk hypotheekadvies: vergelijk meer dan alleen de rente</h2>
            <p className="m-0 mb-3">
              De keuze tussen een annuïteitenhypotheek en een lineaire hypotheek heeft invloed op uw maandelijkse budget en
              financiële situatie gedurende de komende jaren.
            </p>
            <p className="m-0 mb-3">Bij Haruna helpen wij u inzicht te krijgen in:</p>
            <Lijst
              items={[
                "Uw indicatieve hypotheekmogelijkheden",
                "De bruto en netto maandlasten",
                "De verschillen tussen hypotheekvormen",
                "De totale rentelasten",
                "Uw financiële situatie op langere termijn",
                "De voorwaarden van verschillende geldverstrekkers",
              ]}
            />
            <p className="m-0 mt-3 mb-4">
              Samen kijken wij welke hypotheekvorm aansluit bij uw inkomen, wensen en toekomstplannen.
            </p>
            <Cta plek="annuitair-lineair-advies" onderwerp="hypotheekberekening">
              Vraag een persoonlijke hypotheekberekening aan
            </Cta>
            <p className="m-0 mt-3 text-nbg-blue/70 text-sm">Het eerste kennismakingsgesprek is gratis en vrijblijvend.</p>
          </section>

          <section id="faq" className="mt-10 scroll-mt-24" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className={h2Class}>
              Veelgestelde vragen over annuïtair en lineair aflossen
            </h2>
            <ArticleFaqAccordion items={FAQS} />
          </section>

          <section className="mt-10">
            <h2 className={h2Class}>Meer informatie over hypotheken</h2>
            <p className="m-0 mb-3">
              Wilt u weten hoeveel u kunt lenen, welke hypotheekvorm bij u past of wat uw maandelijkse hypotheeklasten worden?
            </p>
            <Lijst
              items={[
                <Link key="calc" href="/hypotheken/hypotheek-berekenen" className={linkClass}>
                  Bereken uw hypotheek
                </Link>,
                <Link key="advies" href="/hypotheken" className={linkClass}>
                  Onafhankelijk hypotheekadvies
                </Link>,
                <Link key="check" href="/hypotheek-checklist" className={linkClass}>
                  Hypotheek checklist
                </Link>,
                <Link key="56" href="/nieuws/huis-kopen-56-plusser" className={linkClass}>
                  Een hypotheek afsluiten als 56- of 57-plusser
                </Link>,
              ]}
            />
          </section>

          <section id="bronnen" className="mt-10 scroll-mt-24">
            <h2 className={h2Class}>Bronnen</h2>
            <Lijst
              items={[
                <a
                  key="bron-1"
                  href="https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/annuitair-lineair-aflossen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Belastingdienst – Wat is annuïtair en lineair aflossen?
                </a>,
                <a
                  key="bron-2"
                  href="https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/hypotheekrente-aftrekken"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Belastingdienst – Mag ik mijn hypotheekrente altijd aftrekken?
                </a>,
                <a
                  key="bron-3"
                  href="https://www.belastingdienst.nl/wps/wcm/connect/nl/koopwoning/content/hypotheekrenteaftrek-bij-oversluiten-hypotheek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Belastingdienst – Hypotheekrenteaftrek bij het oversluiten van een hypotheek
                </a>,
              ]}
            />
            <p className="m-0 mt-4 mb-3">
              De rekenvoorbeelden zijn gebaseerd op standaard annuïtaire en lineaire aflossingsberekeningen met een
              gelijkblijvende rente.
            </p>
            <p className="m-0">
              Dit artikel is bedoeld als algemene informatie en vervangt geen persoonlijk financieel advies. Voor uw
              persoonlijke situatie kunnen andere voorwaarden gelden.
            </p>
          </section>

          <section className="mt-10 rounded-2xl bg-nbg-blue text-white p-6 sm:p-8">
            <h2 className="text-white text-xl lg:text-2xl font-bold m-0 mb-3">Ontdek welke hypotheekvorm bij u past</h2>
            <p className="text-white/90 m-0 mb-3">
              Twijfelt u tussen een annuïteitenhypotheek en een lineaire hypotheek? Bij Haruna helpen wij u de maandlasten,
              aflossing en financiële gevolgen van beide hypotheekvormen te vergelijken.
            </p>
            <p className="text-white/90 m-0 mb-5">Persoonlijk en onafhankelijk hypotheekadvies via videobellen, in heel Nederland.</p>
            <Cta plek="annuitair-lineair-slot" onderwerp="hypotheek">
              Vraag vrijblijvend hypotheekadvies aan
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
