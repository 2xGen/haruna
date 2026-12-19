import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HypotheekBerekenenForm from "../../components/HypotheekBerekenenForm";
import TrackedLink from "../../components/TrackedLink";
import { LeadButton } from "../../components/lead/LeadForm";
import { formatEuro, voorbeeldBrutoMaandlast, VOORBEELD_BEDRAGEN } from "@/lib/hypotheek/berekening";

const PAGE_URL = "https://haruna.nl/hypotheken/hypotheek-berekenen";
const TITLE = "Hypotheek berekenen – Maximale hypotheek & maandlasten";
const DESCRIPTION =
  "Bereken uw hypotheek, maximale leenbedrag en bruto maandlasten. Ontdek wat uw inkomen betekent voor uw hypotheek en ontvang persoonlijk advies van Haruna.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    locale: "nl_NL",
  },
};

function maandlast(bedrag: number) {
  return formatEuro(voorbeeldBrutoMaandlast(bedrag));
}

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Hoe bereken ik mijn maximale hypotheek?",
    answer:
      "Uw maximale hypotheek wordt bepaald aan de hand van uw inkomen, hypotheekrente, financiële verplichtingen, woningwaarde en de geldende financieringsnormen. Gebruik onze calculator voor een eerste indicatie of laat een persoonlijke berekening maken.",
  },
  {
    question: "Hoeveel keer mijn jaarsalaris kan ik lenen?",
    answer:
      "Er bestaat geen vaste inkomensfactor die voor iedereen geldt. De verhouding tussen uw inkomen en maximale hypotheek hangt onder andere af van de rente, financieringsnormen en uw financiële situatie.",
  },
  {
    question: "Wat kost een hypotheek van € 400.000 per maand?",
    answer: `Bij een annuïteitenhypotheek van € 400.000, een rekenrente van 4% en een looptijd van 30 jaar bedragen de bruto maandlasten ongeveer ${maandlast(400000)}. Dit is een rekenvoorbeeld en geen actuele marktrente.`,
  },
  {
    question: "Wat kost een hypotheek van € 250.000 per maand?",
    answer: `Bij een annuïteitenhypotheek van € 250.000, een rekenrente van 4% en een looptijd van 30 jaar bedragen de bruto maandlasten ongeveer ${maandlast(250000)}. Dit is een rekenvoorbeeld en geen actuele marktrente.`,
  },
  {
    question: "Kan ik een hypotheek krijgen zonder eigen geld?",
    answer:
      "In beginsel kunt u maximaal 100% van de marktwaarde van de woning lenen. Omdat bijkomende aankoopkosten meestal niet volledig kunnen worden meegefinancierd, heeft u doorgaans eigen geld of andere beschikbare middelen nodig.",
  },
  {
    question: "Kan ik mijn hypotheek berekenen als zzp'er?",
    answer:
      "Ja. U kunt de calculator gebruiken voor een eerste indicatie. Voor een officiële hypotheekberekening als ondernemer moet uw toetsinkomen worden vastgesteld op basis van uw persoonlijke en zakelijke financiële situatie.",
  },
  {
    question: "Telt het inkomen van mijn partner mee?",
    answer:
      "Wanneer u samen een hypotheek aanvraagt, kan het inkomen van uw partner worden meegenomen. De uiteindelijke berekening hangt af van de geldende normen en uw gezamenlijke financiële verplichtingen.",
  },
  {
    question: "Heeft mijn leeftijd invloed op mijn hypotheek?",
    answer:
      "Ja. Wanneer uw pensioenleeftijd dichterbij komt, kan ook uw toekomstige pensioeninkomen een rol spelen bij het bepalen van uw maximale hypotheek.",
  },
  {
    question: "Is de hypotheekcalculator gratis?",
    answer:
      "Ja. U kunt de hypotheekcalculator van Haruna gratis en vrijblijvend gebruiken zonder uw contactgegevens achter te laten.",
  },
  {
    question: "Kan ik online hypotheekadvies krijgen?",
    answer: "Ja. Bij Haruna kunt u op afspraak een persoonlijk hypotheekgesprek via videobellen voeren.",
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
        { "@type": "ListItem", position: 2, name: "Hypotheken", item: "https://haruna.nl/hypotheken" },
        { "@type": "ListItem", position: 3, name: "Hypotheek berekenen", item: PAGE_URL },
      ],
    },
    {
      "@type": "WebPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "nl-NL",
      isPartOf: { "@id": "https://haruna.nl/#website" },
      about: { "@id": "https://haruna.nl/#organization" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#calculator` },
    },
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#calculator`,
      name: "Hypotheekcalculator Haruna",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: PAGE_URL,
      description:
        "Gratis indicatieve berekening van een hypotheekbedrag op basis van een woonbudget en van bruto maandlasten. Dit is geen officiële maximale hypotheek volgens de financieringsnormen.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      provider: { "@id": "https://haruna.nl/#organization" },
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

const linkClass = "text-nbg-green font-semibold hover:underline";
const h2Class = "text-nbg-blue text-2xl font-bold m-0 mb-3";
const h3Class = "text-nbg-blue text-xl font-semibold m-0 mb-2";

const BEDRAG_TEKST: { bedrag: number; title: string; inkomen: string }[] = [
  {
    bedrag: 200000,
    title: "Hoeveel moet u verdienen voor een hypotheek van € 200.000?",
    inkomen: "Of uw salaris volstaat, hangt af van uw persoonlijke financiële situatie.",
  },
  {
    bedrag: 250000,
    title: "Hoeveel moet u verdienen voor een hypotheek van € 250.000?",
    inkomen: "Uw inkomen, een eventueel partnerinkomen en bestaande financiële verplichtingen bepalen of deze hypotheek haalbaar is.",
  },
  {
    bedrag: 300000,
    title: "Hoeveel moet u verdienen voor een hypotheek van € 300.000?",
    inkomen: "Welk inkomen in uw situatie nodig is, kan een hypotheekadviseur berekenen aan de hand van de geldende financieringsnormen.",
  },
  {
    bedrag: 350000,
    title: "Hoeveel moet u verdienen voor een hypotheek van € 350.000?",
    inkomen: "Heeft u eigen geld beschikbaar, dan kunt u mogelijk met een lager hypotheekbedrag dezelfde woning kopen. Dat verandert ook het inkomen dat voor de lening nodig is.",
  },
  {
    bedrag: 400000,
    title: "Hoeveel moet u verdienen voor een hypotheek van € 400.000?",
    inkomen: "Of u een hypotheek van vier ton kunt krijgen, hangt af van uw toetsinkomen, de hypotheekrente, schulden en overige omstandigheden.",
  },
];

export default function HypotheekBerekenenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />
      <main className="min-w-0 w-full bg-nbg-lighter-green pb-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 pb-8">
        <nav aria-label="Broodkruimelpad" className="mb-4">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-nbg-blue/70 list-none p-0 m-0">
            <li>
              <Link href="/" className="hover:text-nbg-green hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/hypotheken" className="hover:text-nbg-green hover:underline">
                Hypotheken
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-nbg-blue font-medium" aria-current="page">
              Hypotheek berekenen
            </li>
          </ol>
        </nav>

        <h1 className="text-nbg-blue text-3xl lg:text-4xl font-bold mb-3">Hypotheek berekenen: hoeveel kunt u lenen?</h1>
        <p className="text-nbg-blue/85 text-lg leading-relaxed m-0 mb-2">
          Bereken gratis uw indicatieve hypotheekbedrag en bruto maandlasten op basis van uw inkomen, hypotheekrente, looptijd en hypotheekvorm.
        </p>
        <p className="text-nbg-blue/85 text-[17px] leading-relaxed m-0 mb-5">
          Direct inzicht, zonder registratie of contactgegevens.
        </p>

        <section id="bereken" className="scroll-mt-24" aria-labelledby="bereken-heading">
          <h2 id="bereken-heading" className={`${h2Class} mb-4`}>
            Bereken uw hypotheek
          </h2>
          <HypotheekBerekenenForm />

          <div className="mt-6 rounded-xl bg-white border border-nbg-green/20 p-5 lg:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
            <h3 className={h3Class}>Wilt u een persoonlijke hypotheekberekening?</h3>
            <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
              Uw werkelijke maximale hypotheek hangt af van meer dan alleen uw inkomen. Denk aan uw dienstverband, eventuele schulden, eigen geld, woningwaarde en persoonlijke toekomstplannen.
            </p>
            <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-3">
              Bij Haruna kijken we naar uw volledige financiële situatie.
            </p>
            <p className="text-nbg-blue/85 text-[16px] leading-relaxed m-0 mb-4">
              Welke{" "}
              <Link href="/hypotheek-checklist" className={linkClass}>
                documenten voor uw hypotheekaanvraag
              </Link>{" "}
              u alvast kunt verzamelen, leest u in onze hypotheekchecklist.
            </p>
            <LeadButton
              onderwerp="hypotheek"
              plek="hypotheek-berekenen-inhoud"
              className="inline-flex items-center justify-center rounded-xl bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors"
            >
              Vraag een persoonlijke berekening aan
            </LeadButton>
            <p className="mt-3 mb-0 text-nbg-blue/70 text-[15px]">
              Wij nemen persoonlijk contact met u op en beoordelen uw situatie.
            </p>
          </div>
        </section>
        </div>

        <article className="bg-white text-nbg-blue/85 text-[17px] leading-relaxed">
          <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-10">
          <section>
            <h2 className={h2Class}>Hoeveel hypotheek kan ik krijgen?</h2>
            <p className="m-0 mb-3">
              Hoeveel hypotheek u kunt krijgen, hangt voornamelijk af van uw inkomen, financiële verplichtingen, hypotheekrente en de waarde van de woning die u wilt kopen.
            </p>
            <p className="m-0 mb-3">
              Geldverstrekkers gebruiken wettelijke financieringsnormen om te bepalen welk hypotheekbedrag verantwoord is. Deze normen kunnen jaarlijks veranderen.
            </p>
            <p className="m-0 mb-3">Bij het berekenen van uw maximale hypotheek wordt onder andere gekeken naar:</p>
            <ul className="list-disc pl-5 m-0 mb-3 space-y-1.5">
              <li>Uw bruto jaarinkomen.</li>
              <li>Het inkomen van uw eventuele partner.</li>
              <li>Uw dienstverband of ondernemersinkomen.</li>
              <li>Uw leeftijd en toekomstige pensioeninkomen.</li>
              <li>De hypotheekrente en rentevaste periode.</li>
              <li>Studieschulden, leningen en andere financiële verplichtingen.</li>
              <li>De marktwaarde en het energielabel van de woning.</li>
              <li>Uw beschikbare eigen geld.</li>
            </ul>
            <p className="m-0">Twee personen met hetzelfde inkomen kunnen daardoor een verschillende maximale hypotheek krijgen.</p>
          </section>

          <section>
            <h2 className={h2Class}>Hypotheek berekenen op basis van uw salaris</h2>
            <p className="m-0 mb-3">Uw bruto salaris speelt een belangrijke rol bij het bepalen van uw maximale hypotheek.</p>
            <p className="m-0 mb-3">
              Bij een hypotheekaanvraag wordt doorgaans gekeken naar uw bruto jaarinkomen. Naast uw vaste salaris kunnen ook vakantiegeld, een vaste dertiende maand en bepaalde andere structurele inkomsten meetellen.
            </p>
            <p className="m-0 mb-3">
              Gaat u{" "}
              <Link href="/nieuws/samenwonen-wat-moet-u-regelen" className={linkClass}>
                samen een woning kopen
              </Link>
              ? Dan kan ook het inkomen van uw partner worden meegenomen.
            </p>
            <p className="m-0 mb-3">
              Bent u ondernemer of zzp&apos;er? Dan wordt uw toetsinkomen op een andere manier vastgesteld. Onder andere uw bedrijfsresultaten, inkomenshistorie en financiële vooruitzichten kunnen daarbij een rol spelen.
            </p>
            <p className="m-0">Een persoonlijke hypotheekberekening geeft u meer zekerheid over uw mogelijkheden.</p>
          </section>

          <section>
            <h2 className={h2Class}>Maandlasten hypotheek berekenen</h2>
            <p className="m-0 mb-3">Naast uw maximale hypotheek is het belangrijk om te weten wat uw hypotheek iedere maand kost.</p>
            <p className="m-0 mb-3">Uw bruto hypotheeklasten bestaan doorgaans uit rente en aflossing. Hoe hoog deze lasten zijn, hangt af van:</p>
            <ul className="list-disc pl-5 m-0 mb-4 space-y-1.5">
              <li>Het hypotheekbedrag.</li>
              <li>Het rentepercentage.</li>
              <li>De looptijd van de hypotheek.</li>
              <li>De gekozen hypotheekvorm.</li>
            </ul>
            <p className="m-0">
              Bij een annuïteitenhypotheek blijven de bruto maandlasten gedurende een periode met een ongewijzigde rente gelijk. Bij een lineaire hypotheek lost u iedere maand een vast bedrag af, waardoor de rentelasten geleidelijk dalen.
            </p>

            <h3 className={`${h3Class} mt-8`}>Wat kost een hypotheek per maand?</h3>
            <p className="m-0 mb-4">
              In onderstaande tabel ziet u indicatieve bruto maandlasten voor verschillende hypotheekbedragen. De voorbeelden zijn gebaseerd op een annuïteitenhypotheek met een looptijd van 30 jaar en een rekenrente van 4%. Dit is geen actuele marktrente.
            </p>
            <div className="overflow-x-auto rounded-xl border border-nbg-light-gray/60">
              <table className="w-full min-w-[280px] border-collapse text-[15px]">
                <thead className="bg-nbg-lighter-green/60">
                  <tr>
                    <th scope="col" className="text-left text-nbg-blue font-semibold px-4 py-3">
                      Hypotheekbedrag
                    </th>
                    <th scope="col" className="text-left text-nbg-blue font-semibold px-4 py-3">
                      Bruto maandlasten
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {VOORBEELD_BEDRAGEN.map((bedrag) => (
                    <tr key={bedrag} className="border-t border-nbg-light-gray/50">
                      <th scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue">
                        {formatEuro(bedrag)}
                      </th>
                      <td className="px-4 py-3 text-nbg-blue/85 tabular-nums">{maandlast(bedrag)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="m-0 mt-3 text-nbg-blue/70 text-[15px]">
              Dit zijn rekenvoorbeelden en geen actuele renteaanbiedingen. De bedragen zijn exclusief eventuele fiscale voordelen, verzekeringen, onderhoud en overige woonlasten.
            </p>
            <p className="m-0 mt-3">
              Gebruik de{" "}
              <a href="#bereken" className={linkClass}>
                hypotheekcalculator
              </a>{" "}
              bovenaan deze pagina om uw eigen hypotheekbedrag, rente en looptijd in te voeren.
            </p>
          </section>

          <section>
            <h2 className={h2Class}>Hoeveel moet u verdienen voor een hypotheek?</h2>
            <p className="m-0 mb-3">
              Een veelgestelde vraag bij het kopen van een woning is hoeveel inkomen u nodig heeft voor een hypotheek van een bepaald bedrag.
            </p>
            <p className="m-0 mb-3">
              Daar is geen vast salaris voor te noemen. Geldverstrekkers bepalen het benodigde inkomen met de actuele financieringsnormen. Daarbij tellen onder meer de hypotheekrente, uw financiële verplichtingen, uw dienstverband en een eventueel partnerinkomen mee.
            </p>
            <p className="m-0">
              Op deze pagina staat daarom geen benodigd jaarsalaris per hypotheekbedrag. Hieronder ziet u wel de bruto maandlasten. Dat is een rekenvoorbeeld van de kosten, geen inkomenseis.
            </p>

            {BEDRAG_TEKST.map((item) => (
              <div key={item.bedrag}>
                <h3 className={`${h3Class} mt-8`}>{item.title}</h3>
                <p className="m-0 mb-3">
                  Voor een hypotheek van {formatEuro(item.bedrag)} bestaat geen inkomen dat voor iedereen voldoende is. {item.inkomen}
                </p>
                <p className="m-0">
                  De bruto maandlasten van dit bedrag zijn bij een annuïteitenhypotheek, een rekenrente van 4% en een looptijd van 30 jaar ongeveer {maandlast(item.bedrag)}. Dat zegt iets over de kosten, niet over het salaris dat u minimaal moet hebben.
                </p>
              </div>
            ))}

            <h3 className={`${h3Class} mt-8`}>Hoeveel moet u verdienen voor een hypotheek van € 450.000 of € 500.000?</h3>
            <p className="m-0 mb-3">
              Ook voor € 450.000 of € 500.000 is geen vast inkomen te noemen. Bij hogere hypotheekbedragen telt niet alleen hoeveel u maximaal kunt lenen, maar ook hoeveel u comfortabel kunt betalen.
            </p>
            <p className="m-0 mb-4">
              Bij dezelfde rekenrente en looptijd bedragen de bruto maandlasten ongeveer {maandlast(450000)} voor € 450.000 en {maandlast(500000)} voor € 500.000. Ook dit zijn kosten, geen inkomenseis.
            </p>
            <p className="m-0 font-semibold text-nbg-blue">
              Wilt u weten welk hypotheekbedrag bij uw inkomen past? Vraag een persoonlijke hypotheekberekening aan bij Haruna.
            </p>
          </section>

          <section>
            <h2 className={h2Class}>Maximale hypotheek berekenen met eigen geld</h2>
            <p className="m-0 mb-3">
              Heeft u spaargeld, overwaarde op uw huidige woning of andere eigen middelen? Dan kan dit uw mogelijkheden op de woningmarkt vergroten.
            </p>
            <p className="m-0 mb-3">Eigen geld kan bijvoorbeeld worden gebruikt voor:</p>
            <ul className="list-disc pl-5 m-0 mb-3 space-y-1.5">
              <li>Het betalen van aankoopkosten.</li>
              <li>Het financieren van een verbouwing.</li>
              <li>Het verlagen van het benodigde hypotheekbedrag.</li>
              <li>Het overbruggen van het verschil tussen de aankoopprijs en de getaxeerde woningwaarde.</li>
            </ul>
            <p className="m-0 mb-3">
              In Nederland kunt u in beginsel maximaal 100% van de marktwaarde van een woning financieren met een hypotheek. Voor bepaalde energiebesparende maatregelen kunnen uitzonderingen gelden.
            </p>
            <p className="m-0">
              Eigen geld verhoogt niet automatisch het maximale bedrag dat u op basis van uw inkomen mag lenen, maar kan wel uw totale aankoopbudget vergroten.
            </p>
          </section>

          <section>
            <h2 className={h2Class}>Hypotheek berekenen met een studieschuld of andere lening</h2>
            <p className="m-0 mb-3">
              Heeft u een studieschuld, persoonlijke lening, private leaseauto of andere financiële verplichtingen? Dan kunnen deze invloed hebben op uw maximale hypotheek.
            </p>
            <p className="m-0 mb-3">
              Geldverstrekkers houden rekening met bestaande verplichtingen om te beoordelen of uw hypotheeklasten verantwoord zijn.
            </p>
            <p className="m-0 mb-3">De invloed verschilt per type schuld en uw persoonlijke omstandigheden.</p>
            <p className="m-0">
              Ook wanneer u schulden heeft, kan het mogelijk zijn om een hypotheek af te sluiten. Laat daarom uw volledige situatie beoordelen voordat u conclusies trekt op basis van een online calculator.
            </p>
          </section>

          <section>
            <h2 className={h2Class}>Hypotheek berekenen met Nationale Hypotheek Garantie (NHG)</h2>
            <p className="m-0 mb-3">
              De Nationale Hypotheek Garantie biedt onder bepaalde voorwaarden een financieel vangnet bij betalingsproblemen door specifieke omstandigheden.
            </p>
            <p className="m-0 mb-3">Een hypotheek met NHG kan daarnaast in aanmerking komen voor een gunstiger rentepercentage.</p>
            <p className="m-0 mb-3">
              Of u gebruik kunt maken van NHG, hangt onder andere af van de woning, de actuele NHG-grens en uw financiële situatie.
            </p>
            <p className="m-0 mb-3">De NHG-grens en voorwaarden kunnen jaarlijks veranderen.</p>
            <p className="m-0">Haruna helpt u bepalen of een hypotheek met NHG mogelijk en passend is voor uw situatie.</p>
          </section>

          <section>
            <h2 className={h2Class}>Annuïteitenhypotheek of lineaire hypotheek berekenen</h2>
            <p className="m-0 mb-3">De hypotheekvorm heeft invloed op uw maandlasten en het verloop van uw hypotheekschuld.</p>
            <p className="m-0">
              Lees het verschil tussen een{" "}
              <Link href="/nieuws/annuitair-vs-lineair-aflossen" className={linkClass}>
                annuïteitenhypotheek of lineaire hypotheek
              </Link>
              .
            </p>

            <h3 className={`${h3Class} mt-8`}>Annuïteitenhypotheek</h3>
            <p className="m-0 mb-3">
              Bij een annuïteitenhypotheek betaalt u gedurende een periode met een ongewijzigde rente iedere maand hetzelfde bruto bedrag.
            </p>
            <p className="m-0">
              In het begin bestaat een groter deel van uw maandlast uit rente. Naarmate u meer aflost, neemt het rentedeel af en het aflossingsdeel toe.
            </p>

            <h3 className={`${h3Class} mt-8`}>Lineaire hypotheek</h3>
            <p className="m-0 mb-3">
              Bij een lineaire hypotheek lost u iedere maand een vast bedrag af. Hierdoor daalt uw hypotheekschuld gelijkmatig en betaalt u geleidelijk minder rente.
            </p>
            <p className="m-0 mb-3">
              De bruto maandlasten zijn in het begin doorgaans hoger dan bij een vergelijkbare annuïteitenhypotheek, maar nemen gedurende de looptijd af.
            </p>
            <p className="m-0">Welke hypotheekvorm het beste bij u past, hangt af van uw inkomen, financiële plannen en voorkeuren.</p>
          </section>

          <section>
            <h2 className={h2Class}>Wat betekenen LTI en LTV bij een hypotheek?</h2>
            <p className="m-0">Bij het beoordelen van een hypotheek spelen twee belangrijke begrippen een rol: Loan-to-Income en Loan-to-Value.</p>

            <h3 className={`${h3Class} mt-8`}>Loan-to-Income (LTI)</h3>
            <p className="m-0 mb-3">De Loan-to-Income geeft de verhouding weer tussen het hypotheekbedrag en uw inkomen.</p>
            <p className="m-0 mb-3">
              Een hypotheek van € 250.000 bij een bruto jaarinkomen van € 60.000 heeft bijvoorbeeld een LTI van ongeveer 4,17.
            </p>
            <p className="m-0">
              De toegestane hypotheek wordt echter niet bepaald door één vaste inkomensfactor. Geldverstrekkers gebruiken financieringsnormen en kijken naar uw persoonlijke omstandigheden.
            </p>

            <h3 className={`${h3Class} mt-8`}>Loan-to-Value (LTV)</h3>
            <p className="m-0 mb-3">De Loan-to-Value geeft de verhouding weer tussen het hypotheekbedrag en de marktwaarde van de woning.</p>
            <p className="m-0 mb-3">Bij een hypotheek van € 270.000 en een woningwaarde van € 300.000 bedraagt de LTV 90%.</p>
            <p className="m-0">De LTV kan onder andere invloed hebben op de hypotheekrente en de voorwaarden van uw hypotheek.</p>
          </section>

          <section>
            <h2 className={h2Class}>Hoe werkt de hypotheekcalculator van Haruna?</h2>
            <p className="m-0 mb-3">De hypotheekcalculator geeft u een eerste indicatie van uw woonbudget en bruto hypotheeklasten.</p>
            <p className="m-0 mb-3">
              Voor de indicatieve berekening op basis van uw inkomen wordt uitgegaan van ongeveer 25% van uw bruto maandinkomen als budget voor rente en aflossing.
            </p>
            <p className="m-0 mb-3">
              Vervolgens wordt op basis van de gekozen rente, looptijd en hypotheekvorm berekend welk hypotheekbedrag bij dit budget past. Bij een lineaire hypotheek geldt dat budget voor de eerste, hoogste maandlast.
            </p>
            <p className="m-0 mb-3">Voert u zelf een hypotheekbedrag in? Dan worden de bijbehorende bruto maandlasten berekend.</p>
            <p className="m-0 mb-3">
              Deze methode is bedoeld als eerste oriëntatie. De calculator houdt niet volledig rekening met de officiële financieringsnormen, schulden, pensioeninkomen, energielabels en alle andere factoren die geldverstrekkers beoordelen.
            </p>
            <p className="m-0">Voor een betrouwbare berekening van uw daadwerkelijke maximale hypotheek adviseren wij een persoonlijk hypotheekgesprek.</p>
          </section>

          <section className="rounded-2xl bg-nbg-lighter-green/70 border border-nbg-light-gray/50 p-6 sm:p-8">
            <h2 className={h2Class}>Van hypotheekindicatie naar persoonlijk hypotheekadvies</h2>
            <p className="m-0 mb-3">
              Een online hypotheekberekening is een goed begin. Maar een hypotheek afsluiten is een belangrijke financiële beslissing die verder gaat dan alleen uw maximale leenbedrag.
            </p>
            <p className="m-0 mb-3">
              Voor{" "}
              <Link href="/hypotheken" className={linkClass}>
                onafhankelijk hypotheekadvies
              </Link>{" "}
              kijken we bij Haruna niet alleen naar wat u kunt lenen, maar ook naar wat bij uw leven past.
            </p>
            <p className="m-0 mb-3">Wij helpen u onder andere bij:</p>
            <ul className="list-disc pl-5 m-0 mb-3 space-y-1.5">
              <li>Het kopen van uw eerste woning.</li>
              <li>Het kopen van een volgende woning.</li>
              <li>
                Het aanpassen van uw hypotheek of uw{" "}
                <Link href="/hypotheken" className={linkClass}>
                  hypotheek oversluiten
                </Link>
                .
              </li>
              <li>Hypotheken voor ondernemers en zzp&apos;ers.</li>
              <li>
                Een{" "}
                <Link href="/nieuws/huis-kopen-56-plusser" className={linkClass}>
                  hypotheek rondom uw pensioen
                </Link>
                .
              </li>
              <li>Het financieren van een verbouwing of verduurzaming.</li>
              <li>Het vergelijken van hypotheekmogelijkheden.</li>
              <li>
                Het verschil tussen{" "}
                <Link href="/nieuws/annuitair-vs-lineair-aflossen" className={linkClass}>
                  annuïtair of lineair aflossen
                </Link>
                .
              </li>
              <li>
                Een bestaande{" "}
                <Link href="/nieuws/aflossingsvrije-hypotheek-nieuwe-regels-2026" className={linkClass}>
                  aflossingsvrije hypotheek
                </Link>
                .
              </li>
              <li>
                Voorbereiding met de{" "}
                <Link href="/hypotheek-checklist" className={linkClass}>
                  hypotheekchecklist
                </Link>
                .
              </li>
            </ul>
            <p className="m-0 mb-6">
              Haruna biedt onafhankelijk hypotheekadvies via videobellen voor particulieren en ondernemers in heel Nederland.
            </p>

            <h3 className={h3Class}>Waarom hypotheekadvies van Haruna?</h3>
            <ul className="list-disc pl-5 m-0 space-y-1.5">
              <li>SEH Erkend Financieel Adviseur.</li>
              <li>AFM-vergunningnummer 12017699.</li>
              <li>Persoonlijk advies afgestemd op uw situatie.</li>
              <li>Online adviesgesprekken op afspraak.</li>
              <li>Aandacht voor uw huidige én toekomstige financiële situatie.</li>
            </ul>
          </section>

          <section className="rounded-2xl bg-nbg-lighter-green/50 border border-nbg-light-gray/50 p-6 sm:p-8" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className={h2Class}>
              Veelgestelde vragen over hypotheek berekenen
            </h2>
            <div className="space-y-6">
              {FAQS.map((item) => (
                <div key={item.question}>
                  <h3 className="text-nbg-blue text-lg font-semibold m-0 mb-2">{item.question}</h3>
                  <p className="m-0">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-nbg-blue text-white p-6 sm:p-8" aria-labelledby="slot-heading">
            <h2 id="slot-heading" className="text-white text-2xl font-bold m-0 mb-3">
              Ontdek uw persoonlijke hypotheekmogelijkheden
            </h2>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-5">
              Wilt u weten hoeveel u daadwerkelijk kunt lenen, welke hypotheekvorm bij u past en wat uw toekomstige woonlasten worden?
            </p>
            <p className="text-white/90 text-[17px] leading-relaxed m-0 mb-5">
              Vraag een persoonlijke berekening aan. Wij nemen contact met u op.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <LeadButton
                onderwerp="hypotheek"
                plek="hypotheek-berekenen-slot"
                className="inline-flex items-center justify-center rounded-xl bg-nbg-green text-white font-semibold text-[15px] px-5 py-3.5 hover:bg-nbg-green/90 transition-colors"
              >
                Vraag een persoonlijke berekening aan
              </LeadButton>
              <TrackedLink
                href="/situatieschets"
                event="situatiecheck_start"
                eventData={{ plek: "afsluiting" }}
                className="inline-flex items-center justify-center rounded-xl border-2 border-white text-white font-semibold text-[15px] px-5 py-3.5 hover:bg-white hover:text-nbg-blue transition-colors"
              >
                Gratis situatiecheck
              </TrackedLink>
            </div>
            <ul className="mt-6 space-y-2 list-none p-0 m-0 text-[17px]">
              <li>
                <TrackedLink href="tel:0786849331" event="telefoon_click" eventData={{ plek: "hypotheek-berekenen" }} className="text-white hover:underline">
                  078 684 93 31
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="mailto:contact@haruna.nl"
                  event="email_click"
                  eventData={{ plek: "hypotheek-berekenen" }}
                  className="text-white hover:underline"
                >
                  contact@haruna.nl
                </TrackedLink>
              </li>
            </ul>
            <p className="mt-5 mb-0 text-white/75 text-sm">SEH Erkend Financieel Adviseur · AFM-vergunningnummer 12017699</p>
          </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
