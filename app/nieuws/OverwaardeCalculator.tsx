"use client";

import { useMemo, useState } from "react";
import { LeadButton } from "@/app/components/lead/LeadForm";
import { formatEuro } from "@/lib/hypotheek/berekening";

const inputClass =
  "w-full min-w-0 rounded-lg border border-nbg-light-gray bg-white px-4 py-2.5 text-nbg-blue focus:border-nbg-green focus:ring-2 focus:ring-nbg-green/20 outline-none";

function parseBedrag(raw: string): number {
  const trimmed = raw.trim().replace(/\s/g, "").replace("€", "");
  if (!trimmed) return 0;
  const genormaliseerd = /^\d{1,3}(\.\d{3})+$/.test(trimmed)
    ? trimmed.replace(/\./g, "")
    : trimmed.includes(",")
      ? trimmed.replace(/\./g, "").replace(",", ".")
      : trimmed;
  const n = Number(genormaliseerd);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export default function OverwaardeCalculator() {
  const [waardeInput, setWaardeInput] = useState("450000");
  const [schuldInput, setSchuldInput] = useState("150000");

  const woningwaarde = parseBedrag(waardeInput);
  const hypotheek = parseBedrag(schuldInput);
  const overwaarde = woningwaarde - hypotheek;
  const basis = Math.max(woningwaarde, hypotheek, 1);

  const verdeling = useMemo(() => {
    if (overwaarde >= 0) {
      return {
        schuldDeel: (hypotheek / basis) * 100,
        overwaardeDeel: (overwaarde / basis) * 100,
      };
    }
    return {
      schuldDeel: (woningwaarde / basis) * 100,
      overwaardeDeel: (Math.abs(overwaarde) / basis) * 100,
    };
  }, [basis, hypotheek, overwaarde, woningwaarde]);

  return (
    <div className="rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-5 sm:p-6">
      <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="overwaarde-waarde" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Actuele woningwaarde
          </label>
          <input
            id="overwaarde-waarde"
            inputMode="decimal"
            value={waardeInput}
            onChange={(event) => setWaardeInput(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="overwaarde-schuld" className="block text-nbg-blue font-medium text-sm mb-1.5">
            Resterende hypotheekschuld
          </label>
          <input
            id="overwaarde-schuld"
            inputMode="decimal"
            value={schuldInput}
            onChange={(event) => setSchuldInput(event.target.value)}
            className={inputClass}
          />
        </div>
      </form>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-nbg-lighter-green/70 px-4 py-3">
          <p className="m-0 text-sm text-nbg-blue/70">Woningwaarde</p>
          <p className="m-0 mt-1 text-nbg-blue font-semibold tabular-nums">{formatEuro(woningwaarde)}</p>
        </div>
        <div className="rounded-xl bg-nbg-lighter-green/70 px-4 py-3">
          <p className="m-0 text-sm text-nbg-blue/70">Hypotheekschuld</p>
          <p className="m-0 mt-1 text-nbg-blue font-semibold tabular-nums">{formatEuro(hypotheek)}</p>
        </div>
        <div className="rounded-xl bg-nbg-lighter-green/70 px-4 py-3">
          <p className="m-0 text-sm text-nbg-blue/70">{overwaarde < 0 ? "Negatieve overwaarde" : "Bruto overwaarde"}</p>
          <p className={`m-0 mt-1 font-semibold tabular-nums ${overwaarde < 0 ? "text-nbg-primary" : "text-nbg-blue"}`}>
            {formatEuro(overwaarde)}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <p className="m-0 mb-2 text-nbg-blue font-semibold text-[15px]">Verdeling van woningwaarde en hypotheekschuld</p>
        <div className="h-4 w-full overflow-hidden rounded-full bg-nbg-light-gray/50 flex" role="img" aria-label="Verdeling van hypotheekschuld en overwaarde">
          {overwaarde >= 0 ? (
            <>
              <span className="h-full bg-nbg-blue" style={{ width: `${verdeling.schuldDeel}%` }} />
              <span className="h-full bg-nbg-green" style={{ width: `${verdeling.overwaardeDeel}%` }} />
            </>
          ) : (
            <>
              <span className="h-full bg-nbg-blue" style={{ width: `${verdeling.schuldDeel}%` }} />
              <span className="h-full bg-nbg-primary" style={{ width: `${verdeling.overwaardeDeel}%` }} />
            </>
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-4 text-sm text-nbg-blue">
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-nbg-blue" aria-hidden />
            Hypotheekschuld
          </span>
          <span className="inline-flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${overwaarde < 0 ? "bg-nbg-primary" : "bg-nbg-green"}`} aria-hidden />
            {overwaarde < 0 ? "Negatieve overwaarde" : "Positieve overwaarde"}
          </span>
        </div>
      </div>

      <p className="m-0 mt-4 text-nbg-blue/75 text-sm">
        Bij verkoop kunnen onder andere verkoopkosten invloed hebben op het bedrag dat daadwerkelijk beschikbaar komt.
      </p>

      <div className="mt-5">
        <LeadButton
          onderwerp="hypotheek"
          plek="56-plus-overwaarde-calculator"
          className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors"
        >
          Bespreek de mogelijkheden van uw overwaarde
        </LeadButton>
      </div>
    </div>
  );
}
