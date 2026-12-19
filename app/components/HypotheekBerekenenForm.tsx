"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LeadButton } from "@/app/components/lead/LeadForm";
import { trackHarunaEvent } from "@/app/lib/track-event";
import {
  berekenLasten,
  formatEuro,
  formatPercentage,
  indicatiefHypotheekbedrag,
  parsePositiefBedrag,
  parseRente,
  type HypotheekVorm,
  type InkomensFrequentie,
} from "@/lib/hypotheek/berekening";

type Modus = "maximaal" | "maandlasten";

const inputClass =
  "w-full min-w-0 max-w-full rounded-lg border border-nbg-light-gray bg-white px-4 py-2.5 text-nbg-blue focus:border-nbg-green focus:ring-2 focus:ring-nbg-green/20 outline-none";

const LOOPTIJDEN = [10, 15, 20, 25, 30];

function toonVanJaar(jaarbedrag: number, frequentie: InkomensFrequentie): string {
  if (jaarbedrag <= 0) return "";
  return String(frequentie === "maand" ? Math.round(jaarbedrag / 12) : Math.round(jaarbedrag));
}

export default function HypotheekBerekenenForm() {
  const [modus, setModus] = useState<Modus>("maximaal");
  const [frequentie, setFrequentie] = useState<InkomensFrequentie>("jaar");
  const [jaarinkomen, setJaarinkomen] = useState(55000);
  const [partnerJaar, setPartnerJaar] = useState(0);
  const [inkomenInput, setInkomenInput] = useState("55000");
  const [partnerInput, setPartnerInput] = useState("");
  const [renteInput, setRenteInput] = useState("4");
  const [looptijd, setLooptijd] = useState(30);
  const [vorm, setVorm] = useState<HypotheekVorm>("annuitair");
  const [bedragInput, setBedragInput] = useState("250000");
  const [eigenGeldInput, setEigenGeldInput] = useState("");
  const [woningwaardeInput, setWoningwaardeInput] = useState("");
  const eersteRender = useRef(true);

  const rente = parseRente(renteInput);
  const hypotheekInvoer = parsePositiefBedrag(bedragInput);
  const eigenGeld = parsePositiefBedrag(eigenGeldInput);
  const woningwaarde = parsePositiefBedrag(woningwaardeInput);

  const indicatiefBedrag = useMemo(
    () =>
      indicatiefHypotheekbedrag({
        jaarinkomen,
        partnerJaarinkomen: partnerJaar,
        rentePercent: rente,
        looptijdJaar: looptijd,
        vorm,
      }),
    [jaarinkomen, partnerJaar, rente, looptijd, vorm]
  );

  const hypotheek = modus === "maximaal" ? indicatiefBedrag : hypotheekInvoer;
  const lasten = useMemo(
    () => berekenLasten({ hypotheek, rentePercent: rente, looptijdJaar: looptijd, vorm }),
    [hypotheek, rente, looptijd, vorm]
  );

  const ltv = woningwaarde > 0 && hypotheek > 0 ? (hypotheek / woningwaarde) * 100 : null;
  const aankoopbudget = modus === "maximaal" && eigenGeld > 0 ? hypotheek + eigenGeld : null;

  useEffect(() => {
    if (eersteRender.current) {
      eersteRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      trackHarunaEvent("hypotheek_calculator", { actie: "berekenen", modus, vorm });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [modus, vorm, frequentie, jaarinkomen, partnerJaar, rente, looptijd, hypotheekInvoer, eigenGeld, woningwaarde]);

  function wijzigFrequentie(next: InkomensFrequentie) {
    if (next === frequentie) return;
    setFrequentie(next);
    setInkomenInput(toonVanJaar(jaarinkomen, next));
    setPartnerInput(toonVanJaar(partnerJaar, next));
  }

  function wijzigInkomen(raw: string) {
    setInkomenInput(raw);
    const bedrag = parsePositiefBedrag(raw);
    setJaarinkomen(frequentie === "maand" ? bedrag * 12 : bedrag);
  }

  function wijzigPartner(raw: string) {
    setPartnerInput(raw);
    const bedrag = parsePositiefBedrag(raw);
    setPartnerJaar(frequentie === "maand" ? bedrag * 12 : bedrag);
  }

  const inkomenLabel = frequentie === "maand" ? "Bruto maandinkomen (€)" : "Bruto jaarinkomen (€)";
  const partnerLabel =
    frequentie === "maand" ? "Bruto maandinkomen partner (€, optioneel)" : "Bruto jaarinkomen partner (€, optioneel)";
  const heeftResultaat = hypotheek > 0;

  return (
    <div className="min-w-0 bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border border-nbg-light-gray/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex flex-col sm:flex-row min-w-0 rounded-xl bg-white p-1 border border-nbg-light-gray/70 mb-6" role="tablist" aria-label="Rekenmethode">
        <button
          type="button"
          role="tab"
          id="tab-maximaal"
          aria-selected={modus === "maximaal"}
          aria-controls="paneel-hypotheek"
          onClick={() => setModus("maximaal")}
          className={`flex-1 rounded-lg px-3 py-2.5 text-sm sm:text-[15px] font-semibold transition-colors ${
            modus === "maximaal" ? "bg-nbg-green text-white" : "text-nbg-blue hover:bg-nbg-lighter-green/70"
          }`}
        >
          Hypotheekindicatie
        </button>
        <button
          type="button"
          role="tab"
          id="tab-maandlasten"
          aria-selected={modus === "maandlasten"}
          aria-controls="paneel-hypotheek"
          onClick={() => setModus("maandlasten")}
          className={`flex-1 rounded-lg px-3 py-2.5 text-sm sm:text-[15px] font-semibold transition-colors ${
            modus === "maandlasten" ? "bg-nbg-green text-white" : "text-nbg-blue hover:bg-nbg-lighter-green/70"
          }`}
        >
          Maandlasten berekenen
        </button>
      </div>

      <div id="paneel-hypotheek" role="tabpanel" aria-labelledby={modus === "maximaal" ? "tab-maximaal" : "tab-maandlasten"} className="grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        <div className="min-w-0 space-y-5">
          <h3 className="text-nbg-blue font-bold text-lg m-0">Uw gegevens</h3>

          {modus === "maximaal" ? (
            <>
              <div>
                <span className="block text-nbg-blue/80 text-sm font-medium mb-2">Inkomen invoeren per</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={frequentie === "jaar"}
                    onClick={() => wijzigFrequentie("jaar")}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                      frequentie === "jaar" ? "border-nbg-green bg-white text-nbg-blue" : "border-nbg-light-gray bg-white/60 text-nbg-blue/70"
                    }`}
                  >
                    Per jaar
                  </button>
                  <button
                    type="button"
                    aria-pressed={frequentie === "maand"}
                    onClick={() => wijzigFrequentie("maand")}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
                      frequentie === "maand" ? "border-nbg-green bg-white text-nbg-blue" : "border-nbg-light-gray bg-white/60 text-nbg-blue/70"
                    }`}
                  >
                    Per maand
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="bruto-inkomen" className="block text-nbg-blue/80 text-sm font-medium mb-1">
                  {inkomenLabel}
                </label>
                <input
                  id="bruto-inkomen"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={inkomenInput}
                  onChange={(e) => wijzigInkomen(e.target.value)}
                  autoComplete="off"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="partner-inkomen" className="block text-nbg-blue/80 text-sm font-medium mb-1">
                  {partnerLabel}
                </label>
                <input
                  id="partner-inkomen"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={partnerInput}
                  onChange={(e) => wijzigPartner(e.target.value)}
                  placeholder="0"
                  autoComplete="off"
                  className={inputClass}
                />
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="hypotheekbedrag" className="block text-nbg-blue/80 text-sm font-medium mb-1">
                Hypotheekbedrag (€)
              </label>
              <input
                id="hypotheekbedrag"
                type="number"
                inputMode="decimal"
                min={0}
                value={bedragInput}
                onChange={(e) => setBedragInput(e.target.value)}
                placeholder="Bijvoorbeeld 250000"
                autoComplete="off"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label htmlFor="hypotheekrente" className="block text-nbg-blue/80 text-sm font-medium mb-1">
              Hypotheekrente (%)
            </label>
            <input
              id="hypotheekrente"
              type="number"
              inputMode="decimal"
              min={0}
              max={20}
              step={0.01}
              value={renteInput}
              onChange={(e) => setRenteInput(e.target.value)}
              autoComplete="off"
              className={inputClass}
            />
            <p className="mt-1.5 mb-0 text-nbg-blue/60 text-xs">Rekenrente voor deze indicatie. Dit is geen actuele marktrente.</p>
          </div>

          <div>
            <label htmlFor="looptijd" className="block text-nbg-blue/80 text-sm font-medium mb-1">
              Looptijd
            </label>
            <select
              id="looptijd"
              value={looptijd}
              onChange={(e) => setLooptijd(Number(e.target.value))}
              className={inputClass}
            >
              {LOOPTIJDEN.map((jaren) => (
                <option key={jaren} value={jaren}>
                  {jaren} jaar
                </option>
              ))}
            </select>
          </div>

          <fieldset className="m-0 p-0 border-0">
            <legend className="block text-nbg-blue/80 text-sm font-medium mb-2">Hypotheekvorm</legend>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hypotheekvorm"
                  checked={vorm === "annuitair"}
                  onChange={() => setVorm("annuitair")}
                  className="accent-nbg-green"
                />
                <span className="text-nbg-blue">Annuïtair</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hypotheekvorm"
                  checked={vorm === "lineair"}
                  onChange={() => setVorm("lineair")}
                  className="accent-nbg-green"
                />
                <span className="text-nbg-blue">Lineair</span>
              </label>
            </div>
          </fieldset>

          {modus === "maximaal" ? (
            <div>
              <label htmlFor="eigen-geld" className="block text-nbg-blue/80 text-sm font-medium mb-1">
                Eigen geld (€, optioneel)
              </label>
              <input
                id="eigen-geld"
                type="number"
                inputMode="decimal"
                min={0}
                value={eigenGeldInput}
                onChange={(e) => setEigenGeldInput(e.target.value)}
                placeholder="Bijvoorbeeld spaargeld"
                autoComplete="off"
                className={inputClass}
              />
            </div>
          ) : null}

          <div>
            <label htmlFor="woningwaarde" className="block text-nbg-blue/80 text-sm font-medium mb-1">
              Woningwaarde (€, optioneel)
            </label>
            <input
              id="woningwaarde"
              type="number"
              inputMode="decimal"
              min={0}
              value={woningwaardeInput}
              onChange={(e) => setWoningwaardeInput(e.target.value)}
              placeholder="Marktwaarde van de woning"
              autoComplete="off"
              className={inputClass}
            />
            <p className="mt-1.5 mb-0 text-nbg-blue/60 text-xs">
              {modus === "maximaal"
                ? "Eigen geld en woningwaarde verhogen het indicatieve leenbedrag niet. Ze laten zien wat dit betekent voor uw aankoopbudget en de verhouding tot de woningwaarde."
                : "De woningwaarde verandert het ingevulde hypotheekbedrag niet. U ziet daarmee de verhouding tussen het leenbedrag en de woningwaarde."}
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="text-nbg-blue font-bold text-lg m-0 mb-4">
            {modus === "maximaal" ? "Uw hypotheekindicatie" : "Uw maandlasten"}
          </h3>
          <div className="bg-white rounded-xl p-5 sm:p-6 border border-nbg-light-gray/50 lg:sticky lg:top-24" aria-live="polite">
            {heeftResultaat ? (
              <div className="space-y-4">
                {modus === "maximaal" ? (
                  <div>
                    <p className="text-nbg-blue/70 text-sm m-0">Indicatief hypotheekbedrag op basis van woonbudget</p>
                    <p className="text-nbg-blue text-3xl sm:text-4xl font-bold tracking-tight m-0 mt-1 tabular-nums">{formatEuro(hypotheek)}</p>
                  </div>
                ) : (
                  <p className="text-nbg-blue/70 text-sm m-0">
                    Bruto maandlasten bij een hypotheek van {formatEuro(hypotheek)}
                  </p>
                )}

                {vorm === "lineair" && lasten.maandlastEinde != null ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-nbg-blue/70 text-sm m-0">Bruto maandlasten, eerste maand</p>
                      <p className="text-nbg-blue text-2xl font-bold m-0 mt-1 tabular-nums">{formatEuro(lasten.maandlast)}</p>
                    </div>
                    <div>
                      <p className="text-nbg-blue/70 text-sm m-0">Bruto maandlasten, laatste maand</p>
                      <p className="text-nbg-blue text-2xl font-bold m-0 mt-1 tabular-nums">{formatEuro(lasten.maandlastEinde)}</p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-nbg-blue/70 text-sm m-0">Bruto maandlasten</p>
                    <p className="text-nbg-blue text-3xl sm:text-4xl font-bold tracking-tight m-0 mt-1 tabular-nums">{formatEuro(lasten.maandlast)}</p>
                  </div>
                )}

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 m-0 pt-1">
                  <div>
                    <dt className="text-nbg-blue/70 text-sm">Totale rente</dt>
                    <dd className="text-nbg-blue font-semibold text-lg m-0 tabular-nums">{formatEuro(lasten.totaleRente)}</dd>
                  </div>
                  <div>
                    <dt className="text-nbg-blue/70 text-sm">Totale aflossing</dt>
                    <dd className="text-nbg-blue font-semibold text-lg m-0 tabular-nums">{formatEuro(lasten.totaleAflossing)}</dd>
                  </div>
                </dl>

                {aankoopbudget != null ? (
                  <p className="text-nbg-blue/80 text-sm m-0">
                    Indicatief aankoopbudget (hypotheekindicatie + eigen geld): <strong className="text-nbg-blue">{formatEuro(aankoopbudget)}</strong>. Eigen geld verhoogt het indicatieve hypotheekbedrag niet.
                  </p>
                ) : null}

                {ltv != null ? (
                  <p className="text-nbg-blue/80 text-sm m-0">
                    Loan-to-Value bij dit bedrag: <strong className="text-nbg-blue">{formatPercentage(ltv)}</strong>.
                    {ltv > 100
                      ? " Het bedrag ligt boven de opgegeven woningwaarde. In beginsel financiert een hypotheek maximaal de marktwaarde van de woning."
                      : ""}
                  </p>
                ) : null}

                {vorm === "lineair" && modus === "maximaal" ? (
                  <p className="text-nbg-blue/70 text-sm m-0">
                    Bij een lineaire hypotheek is de eerste maandlast het hoogst. Het indicatieve bedrag is het hypotheekbedrag waarbij die eerste maandlast in het woonbudget past.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-nbg-blue/75 text-[15px] m-0">
                {modus === "maximaal" ? "Vul uw bruto inkomen in voor een indicatief hypotheekbedrag." : "Vul een hypotheekbedrag in om de bruto maandlasten te berekenen."}
              </p>
            )}

            <p className="text-nbg-blue/70 text-sm mt-4 mb-0 leading-relaxed">
              Deze hypotheekindicatie is gebaseerd op 25% van uw bruto maandinkomen als budget voor rente en aflossing. De officiële financieringsnormen en eventuele schulden worden niet meegerekend.
            </p>

            <div className="mt-5 pt-5 border-t border-nbg-light-gray/80">
              <p className="text-nbg-blue/85 text-sm leading-relaxed m-0 mb-4">
                Wilt u weten hoeveel u daadwerkelijk kunt lenen? Vraag een persoonlijke hypotheekberekening aan.
              </p>
              <LeadButton
                onderwerp="hypotheek"
                plek="calculator"
                className="block w-full text-center rounded-xl bg-nbg-green text-white font-semibold text-[15px] py-3.5 hover:bg-nbg-green/90 transition-colors"
              >
                Vraag een persoonlijke berekening aan
              </LeadButton>
              <p className="mt-4 mb-0 text-nbg-blue/70 text-xs leading-relaxed">
                SEH Erkend Financieel Adviseur · AFM-vergunningnummer 12017699
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
