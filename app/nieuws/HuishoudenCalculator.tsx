"use client";

import { useMemo, useState } from "react";

const inputClass =
  "w-full min-w-0 rounded-lg border border-nbg-light-gray bg-white px-4 py-2.5 text-nbg-blue focus:border-nbg-green focus:ring-2 focus:ring-nbg-green/20 outline-none";

type Verdeling = "inkomen" | "gelijk";

function parseBedrag(raw: string): number | null {
  const trimmed = raw.trim().replace(/\s/g, "").replace("€", "");
  if (!trimmed) return 0;
  const genormaliseerd = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(trimmed)
    ? trimmed.replace(/\./g, "").replace(",", ".")
    : trimmed.includes(",")
      ? trimmed.replace(/\./g, "").replace(",", ".")
      : trimmed;
  if (!/^\d+(\.\d+)?$/.test(genormaliseerd)) return null;
  const n = Number(genormaliseerd);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function formatBedrag(bedrag: number): string {
  const heeftCenten = Math.abs(bedrag - Math.round(bedrag)) > 0.001;
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: heeftCenten ? 2 : 0,
    maximumFractionDigits: heeftCenten ? 2 : 0,
  }).format(bedrag);
}

function formatPercentage(waarde: number): string {
  const afgerond = Math.round(waarde * 10) / 10;
  return `${new Intl.NumberFormat("nl-NL", {
    minimumFractionDigits: Number.isInteger(afgerond) ? 0 : 1,
    maximumFractionDigits: 1,
  }).format(afgerond)}%`;
}

export default function HuishoudenCalculator() {
  const [inkomen1Input, setInkomen1Input] = useState("3000");
  const [inkomen2Input, setInkomen2Input] = useState("2000");
  const [kostenInput, setKostenInput] = useState("2000");
  const [verdeling, setVerdeling] = useState<Verdeling>("inkomen");

  const inkomen1 = parseBedrag(inkomen1Input);
  const inkomen2 = parseBedrag(inkomen2Input);
  const kosten = parseBedrag(kostenInput);
  const ongeldig = inkomen1 === null || inkomen2 === null || kosten === null;

  const resultaat = useMemo(() => {
    if (inkomen1 === null || inkomen2 === null || kosten === null) return null;
    const totaalInkomen = inkomen1 + inkomen2;
    if (verdeling === "inkomen" && totaalInkomen === 0) {
      return { fout: "inkomen" as const };
    }
    const aandeel1 = verdeling === "gelijk" ? 0.5 : inkomen1 / totaalInkomen;
    const bijdrage1 = kosten * aandeel1;
    const bijdrage2 = kosten - bijdrage1;
    return {
      fout: null,
      aandeel1,
      aandeel2: 1 - aandeel1,
      bijdrage1,
      bijdrage2,
      rest1: inkomen1 - bijdrage1,
      rest2: inkomen2 - bijdrage2,
    };
  }, [inkomen1, inkomen2, kosten, verdeling]);

  return (
    <div className="rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-5 sm:p-6">
      <form className="grid grid-cols-1 sm:grid-cols-3 gap-4" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="huishouden-inkomen-1" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Netto maandinkomen partner 1
          </label>
          <input
            id="huishouden-inkomen-1"
            inputMode="decimal"
            value={inkomen1Input}
            onChange={(event) => setInkomen1Input(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="huishouden-inkomen-2" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Netto maandinkomen partner 2
          </label>
          <input
            id="huishouden-inkomen-2"
            inputMode="decimal"
            value={inkomen2Input}
            onChange={(event) => setInkomen2Input(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="huishouden-kosten" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Gezamenlijke maandelijkse kosten
          </label>
          <input
            id="huishouden-kosten"
            inputMode="decimal"
            value={kostenInput}
            onChange={(event) => setKostenInput(event.target.value)}
            className={inputClass}
          />
        </div>
      </form>

      <fieldset className="mt-4 m-0 min-w-0 border-0 p-0">
        <legend className="text-nbg-blue font-medium text-sm mb-2">Verdeling van de gezamenlijke kosten</legend>
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="flex items-center gap-2 rounded-xl border border-nbg-light-gray/70 px-3 py-2.5 cursor-pointer">
            <input
              type="radio"
              name="huishouden-verdeling"
              checked={verdeling === "inkomen"}
              onChange={() => setVerdeling("inkomen")}
              className="accent-nbg-green"
            />
            <span className="text-[15px] text-nbg-blue">Naar inkomen</span>
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-nbg-light-gray/70 px-3 py-2.5 cursor-pointer">
            <input
              type="radio"
              name="huishouden-verdeling"
              checked={verdeling === "gelijk"}
              onChange={() => setVerdeling("gelijk")}
              className="accent-nbg-green"
            />
            <span className="text-[15px] text-nbg-blue">Gelijk 50/50</span>
          </label>
        </div>
      </fieldset>

      {ongeldig ? (
        <p className="m-0 mt-4 text-nbg-primary text-[15px]">Vul geldige bedragen in. Gebruik alleen positieve getallen.</p>
      ) : resultaat?.fout === "inkomen" ? (
        <p className="m-0 mt-4 text-nbg-primary text-[15px]">
          Vul het inkomen van minstens één partner in om de kosten naar inkomen te verdelen. U kunt ook kiezen voor een
          gelijke verdeling.
        </p>
      ) : resultaat ? (
        <>
          <div className="mt-5 overflow-x-auto rounded-xl border border-nbg-light-gray/60">
            <table className="w-full border-collapse text-[15px]" style={{ minWidth: "420px" }}>
              <caption className="text-left text-nbg-blue/75 text-sm font-normal px-4 py-3">
                Maandelijkse bijdrage en resterend inkomen
              </caption>
              <thead className="bg-nbg-lighter-green/60">
                <tr>
                  <th scope="col" className="text-left text-nbg-blue font-semibold px-4 py-3">
                    Onderdeel
                  </th>
                  <th scope="col" className="text-right text-nbg-blue font-semibold px-4 py-3">
                    Partner 1
                  </th>
                  <th scope="col" className="text-right text-nbg-blue font-semibold px-4 py-3">
                    Partner 2
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-nbg-light-gray/50">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue">
                    Netto maandinkomen
                  </th>
                  <td className="px-4 py-3 text-right tabular-nums">{formatBedrag(inkomen1 ?? 0)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatBedrag(inkomen2 ?? 0)}</td>
                </tr>
                <tr className="border-t border-nbg-light-gray/50">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue">
                    Aandeel gezamenlijke kosten
                  </th>
                  <td className="px-4 py-3 text-right tabular-nums">{formatPercentage(resultaat.aandeel1 * 100)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatPercentage(resultaat.aandeel2 * 100)}</td>
                </tr>
                <tr className="border-t border-nbg-light-gray/50">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue">
                    Bijdrage gezamenlijke kosten
                  </th>
                  <td className="px-4 py-3 text-right tabular-nums">{formatBedrag(resultaat.bijdrage1)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatBedrag(resultaat.bijdrage2)}</td>
                </tr>
                <tr className="border-t border-nbg-light-gray/50">
                  <th scope="row" className="px-4 py-3 text-left font-medium text-nbg-blue">
                    Resterend persoonlijk inkomen
                  </th>
                  <td className={`px-4 py-3 text-right tabular-nums ${resultaat.rest1 < 0 ? "text-nbg-primary" : ""}`}>
                    {formatBedrag(resultaat.rest1)}
                  </td>
                  <td className={`px-4 py-3 text-right tabular-nums ${resultaat.rest2 < 0 ? "text-nbg-primary" : ""}`}>
                    {formatBedrag(resultaat.rest2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5">
            <p className="m-0 mb-2 text-nbg-blue font-semibold text-[15px]">Verdeling van de gezamenlijke kosten</p>
            <div
              className="h-4 w-full overflow-hidden rounded-full bg-nbg-light-gray/50 flex"
              role="img"
              aria-label={`Partner 1 draagt ${formatPercentage(resultaat.aandeel1 * 100)}, partner 2 draagt ${formatPercentage(resultaat.aandeel2 * 100)}`}
            >
              <span className="h-full bg-nbg-green" style={{ width: `${resultaat.aandeel1 * 100}%` }} />
              <span className="h-full bg-nbg-blue" style={{ width: `${resultaat.aandeel2 * 100}%` }} />
            </div>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-nbg-blue">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-nbg-green" aria-hidden />
                Partner 1: {formatPercentage(resultaat.aandeel1 * 100)}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-nbg-blue" aria-hidden />
                Partner 2: {formatPercentage(resultaat.aandeel2 * 100)}
              </span>
            </div>
          </div>
        </>
      ) : null}

      <p className="m-0 mt-4 text-nbg-blue/75 text-sm">
        Dit is uitsluitend een voorbeeld van een mogelijke kostenverdeling. Het bepaalt niet automatisch uw
        eigendomsrechten of hypotheekverplichtingen.
      </p>
    </div>
  );
}
