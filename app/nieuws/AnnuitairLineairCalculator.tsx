"use client";

import { useMemo, useState } from "react";
import { LeadButton } from "@/app/components/lead/LeadForm";
import {
  aflossingsschema,
  berekenLasten,
  formatEuro,
  parsePositiefBedrag,
  parseRente,
} from "@/lib/hypotheek/berekening";

const ANNUITAIR = "#76a348";
const LINEAIR = "#1B3156";
const inputClass =
  "w-full min-w-0 rounded-lg border border-nbg-light-gray bg-white px-4 py-2.5 text-nbg-blue focus:border-nbg-green focus:ring-2 focus:ring-nbg-green/20 outline-none";

function parseInvoerBedrag(raw: string): number {
  const trimmed = raw.trim().replace(/\s/g, "").replace("€", "");
  if (/^\d{1,3}(\.\d{3})+$/.test(trimmed)) return Number(trimmed.replace(/\./g, ""));
  return parsePositiefBedrag(raw);
}

type Serie = { label: string; color: string; values: number[] };

function Chart({
  title,
  series,
  jaren,
}: {
  title: string;
  series: Serie[];
  jaren: number;
}) {
  const width = 640;
  const height = 280;
  const pad = { left: 84, right: 16, top: 16, bottom: 32 };
  const max = Math.max(1, ...series.flatMap((serie) => serie.values));
  const count = Math.max(1, series[0]?.values.length ?? 1);
  const x = (index: number) => pad.left + (index / Math.max(count - 1, 1)) * (width - pad.left - pad.right);
  const y = (value: number) => pad.top + (1 - value / max) * (height - pad.top - pad.bottom);
  const ticks = [0, 0.5, 1].map((share) => max * share);
  const xLabels = [0, Math.round(jaren / 2), jaren]
    .filter((value, index, all) => all.indexOf(value) === index)
    .map((jaar) => ({ index: Math.round((jaar / Math.max(jaren, 1)) * (count - 1)), label: `${jaar} jr` }));

  return (
    <figure className="m-0 min-w-0">
      <figcaption className="text-nbg-blue font-semibold text-[15px] mb-2">{title}</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={title}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} stroke="#E8EAEE" />
            <text x={pad.left - 8} y={y(tick) + 4} textAnchor="end" fill="#1B3156" fontSize="12">
              {formatEuro(tick)}
            </text>
          </g>
        ))}
        {series.map((serie) => (
          <polyline
            key={serie.label}
            fill="none"
            stroke={serie.color}
            strokeWidth="2.5"
            points={serie.values.map((value, index) => `${x(index)},${y(value)}`).join(" ")}
          />
        ))}
        {xLabels.map((item) => (
          <text key={item.label} x={x(item.index)} y={height - 8} textAnchor="middle" fill="#1B3156" fontSize="12">
            {item.label}
          </text>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm text-nbg-blue">
        {series.map((serie) => (
          <span key={serie.label} className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: serie.color }} aria-hidden />
            {serie.label}
          </span>
        ))}
      </div>
    </figure>
  );
}

function Resultaat({
  titel,
  kleur,
  eerste,
  laatste,
  rente,
  totaal,
}: {
  titel: string;
  kleur: string;
  eerste: number;
  laatste: number;
  rente: number;
  totaal: number;
}) {
  const rijen = [
    ["Eerste bruto maandlast", formatEuro(eerste)],
    ["Laatste bruto maandlast", formatEuro(laatste)],
    ["Totale rente", formatEuro(rente)],
    ["Totale rente en aflossing", formatEuro(totaal)],
  ];
  return (
    <div className="rounded-xl border border-nbg-light-gray/60 bg-white p-4 h-full">
      <p className="m-0 mb-3 font-semibold" style={{ color: kleur }}>
        {titel}
      </p>
      <dl className="m-0 space-y-2">
        {rijen.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3">
            <dt className="text-nbg-blue/75 text-sm m-0">{label}</dt>
            <dd className="text-nbg-blue font-semibold tabular-nums m-0">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AnnuitairLineairCalculator() {
  const [bedragInput, setBedragInput] = useState("300000");
  const [renteInput, setRenteInput] = useState("4");
  const [looptijdInput, setLooptijdInput] = useState("30");

  const hypotheek = parseInvoerBedrag(bedragInput);
  const rente = parseRente(renteInput);
  const looptijd = Math.min(40, Math.max(0, Math.round(parsePositiefBedrag(looptijdInput))));

  const resultaat = useMemo(() => {
    const input = { hypotheek, rentePercent: rente, looptijdJaar: looptijd };
    const annuitairLasten = berekenLasten({ ...input, vorm: "annuitair" });
    const lineairLasten = berekenLasten({ ...input, vorm: "lineair" });
    const annuitairSchema = aflossingsschema({ ...input, vorm: "annuitair" });
    const lineairSchema = aflossingsschema({ ...input, vorm: "lineair" });
    return { annuitairLasten, lineairLasten, annuitairSchema, lineairSchema };
  }, [hypotheek, rente, looptijd]);

  const geldig = hypotheek > 0 && looptijd > 0;
  const annuitairEerste = resultaat.annuitairLasten.maandlast;
  const lineairEerste = resultaat.lineairLasten.maandlast;
  const annuitairLaatste = resultaat.annuitairSchema.at(-1)?.betaling ?? annuitairEerste;
  const lineairLaatste = resultaat.lineairLasten.maandlastEinde ?? lineairEerste;
  const maandlastVerschil = lineairEerste - annuitairEerste;
  const renteVerschil = resultaat.annuitairLasten.totaleRente - resultaat.lineairLasten.totaleRente;
  const jaren = Math.max(1, looptijd);

  return (
    <div className="rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-5 sm:p-6">
      <form className="grid grid-cols-1 sm:grid-cols-3 gap-4" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="vergelijk-bedrag" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Hypotheekbedrag
          </label>
          <input
            id="vergelijk-bedrag"
            inputMode="decimal"
            value={bedragInput}
            onChange={(event) => setBedragInput(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="vergelijk-rente" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Hypotheekrente
          </label>
          <input
            id="vergelijk-rente"
            inputMode="decimal"
            value={renteInput}
            onChange={(event) => setRenteInput(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="vergelijk-looptijd" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Looptijd
          </label>
          <input
            id="vergelijk-looptijd"
            inputMode="numeric"
            value={looptijdInput}
            onChange={(event) => setLooptijdInput(event.target.value)}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-3">
          <button type="submit" className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors">
            Vergelijk uw maandlasten
          </button>
        </div>
      </form>

      {geldig ? (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            <Resultaat
              titel="Annuïteitenhypotheek"
              kleur={ANNUITAIR}
              eerste={annuitairEerste}
              laatste={annuitairLaatste}
              rente={resultaat.annuitairLasten.totaleRente}
              totaal={resultaat.annuitairLasten.totaleRente + resultaat.annuitairLasten.totaleAflossing}
            />
            <Resultaat
              titel="Lineaire hypotheek"
              kleur={LINEAIR}
              eerste={lineairEerste}
              laatste={lineairLaatste}
              rente={resultaat.lineairLasten.totaleRente}
              totaal={resultaat.lineairLasten.totaleRente + resultaat.lineairLasten.totaleAflossing}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p className="m-0 rounded-xl bg-nbg-lighter-green/70 px-4 py-3 text-nbg-blue text-[15px]">
              Verschil in eerste bruto maandlast: de lineaire hypotheek is{" "}
              <strong className="tabular-nums">{formatEuro(Math.abs(maandlastVerschil))}</strong>{" "}
              {maandlastVerschil >= 0 ? "hoger" : "lager"}.
            </p>
            <p className="m-0 rounded-xl bg-nbg-lighter-green/70 px-4 py-3 text-nbg-blue text-[15px]">
              Verschil in totale rente: de annuïteitenhypotheek is{" "}
              <strong className="tabular-nums">{formatEuro(Math.abs(renteVerschil))}</strong>{" "}
              {renteVerschil >= 0 ? "hoger" : "lager"}.
            </p>
          </div>
          <Chart
            title="Bruto maandlasten gedurende de looptijd"
            jaren={jaren}
            series={[
              { label: "Annuïteitenhypotheek", color: ANNUITAIR, values: resultaat.annuitairSchema.slice(1).map((punt) => punt.betaling) },
              { label: "Lineaire hypotheek", color: LINEAIR, values: resultaat.lineairSchema.slice(1).map((punt) => punt.betaling) },
            ]}
          />
          <Chart
            title="Resterende hypotheekschuld gedurende de looptijd"
            jaren={jaren}
            series={[
              { label: "Annuïteitenhypotheek", color: ANNUITAIR, values: resultaat.annuitairSchema.map((punt) => punt.restschuld) },
              { label: "Lineaire hypotheek", color: LINEAIR, values: resultaat.lineairSchema.map((punt) => punt.restschuld) },
            ]}
          />
        </div>
      ) : (
        <p className="mt-4 mb-0 text-nbg-blue/70 text-sm">Vul een hypotheekbedrag en looptijd in om beide hypotheekvormen te vergelijken.</p>
      )}

      <div className="mt-6">
        <LeadButton
          onderwerp="hypotheekberekening"
          plek="annuitair-lineair-calculator"
          className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors"
        >
          Vraag een persoonlijke hypotheekberekening aan
        </LeadButton>
      </div>
    </div>
  );
}
