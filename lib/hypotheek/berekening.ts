/**
 * Indicatieve hypotheekrekening voor de pagina Hypotheek berekenen.
 *
 * Het leenbedrag op basis van inkomen gebruikt ongeveer 25% van het bruto
 * maandinkomen als woonbudget voor rente en aflossing. Dat is een
 * vereenvoudigde budgetindicatie, geen officiële financieringsnorm.
 */

export type HypotheekVorm = "annuitair" | "lineair";
export type InkomensFrequentie = "jaar" | "maand";

export const WOONBUDGET_AANDEEL = 0.25;
export const VOORBEELD_RENTE = 4;
export const VOORBEELD_LOOPTIJD = 30;
export const VOORBEELD_BEDRAGEN = [
  100_000, 150_000, 200_000, 250_000, 300_000, 350_000, 400_000, 450_000, 500_000, 600_000,
] as const;

export type LastenInput = {
  hypotheek: number;
  rentePercent: number;
  looptijdJaar: number;
  vorm: HypotheekVorm;
};

export type LastenResultaat = {
  /** Annuïtair: vaste bruto maandlast. Lineair: bruto maandlast in de eerste maand. */
  maandlast: number;
  /** Alleen bij lineair: bruto maandlast in de laatste maand. */
  maandlastEinde: number | null;
  totaleRente: number;
  totaleAflossing: number;
  maanden: number;
};

function maandRente(rentePercent: number): number {
  if (!Number.isFinite(rentePercent) || rentePercent <= 0) return 0;
  return rentePercent / 100 / 12;
}

function positief(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n;
}

export type Aflossingspunt = {
  maand: number;
  betaling: number;
  restschuld: number;
};

/** Maandelijkse betaling en restschuld, inclusief de beginsituatie op maand 0. */
export function aflossingsschema(input: LastenInput): Aflossingspunt[] {
  const hypotheek = positief(input.hypotheek);
  const maanden = Math.round(positief(input.looptijdJaar) * 12);
  const r = maandRente(input.rentePercent);
  if (hypotheek <= 0 || maanden <= 0) return [];

  const punten: Aflossingspunt[] = [{ maand: 0, betaling: 0, restschuld: hypotheek }];

  if (input.vorm === "lineair") {
    const aflossing = hypotheek / maanden;
    let rest = hypotheek;
    for (let maand = 1; maand <= maanden; maand += 1) {
      const betaling = aflossing + rest * r;
      rest = maand === maanden ? 0 : rest - aflossing;
      punten.push({ maand, betaling, restschuld: rest });
    }
    return punten;
  }

  const betaling = r === 0 ? hypotheek / maanden : hypotheek * ((r * (1 + r) ** maanden) / ((1 + r) ** maanden - 1));
  let rest = hypotheek;
  for (let maand = 1; maand <= maanden; maand += 1) {
    const aflossing = r === 0 ? betaling : betaling - rest * r;
    rest = maand === maanden ? 0 : Math.max(0, rest - aflossing);
    punten.push({ maand, betaling, restschuld: rest });
  }
  return punten;
}

export function berekenLasten(input: LastenInput): LastenResultaat {
  const hypotheek = positief(input.hypotheek);
  const maanden = Math.round(positief(input.looptijdJaar) * 12);
  const r = maandRente(input.rentePercent);

  if (hypotheek <= 0 || maanden <= 0) {
    return { maandlast: 0, maandlastEinde: null, totaleRente: 0, totaleAflossing: 0, maanden: 0 };
  }

  if (input.vorm === "lineair") {
    const aflossingPerMaand = hypotheek / maanden;
    const eerste = aflossingPerMaand + hypotheek * r;
    const laatste = aflossingPerMaand + aflossingPerMaand * r;
    const totaleRente = (r * hypotheek * (maanden + 1)) / 2;
    return {
      maandlast: eerste,
      maandlastEinde: laatste,
      totaleRente,
      totaleAflossing: hypotheek,
      maanden,
    };
  }

  const maandlast = r === 0 ? hypotheek / maanden : hypotheek * ((r * (1 + r) ** maanden) / ((1 + r) ** maanden - 1));
  return {
    maandlast,
    maandlastEinde: null,
    totaleRente: maandlast * maanden - hypotheek,
    totaleAflossing: hypotheek,
    maanden,
  };
}

export function indicatiefHypotheekbedrag(input: {
  jaarinkomen: number;
  partnerJaarinkomen: number;
  rentePercent: number;
  looptijdJaar: number;
  vorm: HypotheekVorm;
}): number {
  const jaarinkomen = positief(input.jaarinkomen) + positief(input.partnerJaarinkomen);
  const budget = (jaarinkomen / 12) * WOONBUDGET_AANDEEL;
  const maanden = Math.round(positief(input.looptijdJaar) * 12);
  if (budget <= 0 || maanden <= 0) return 0;

  const r = maandRente(input.rentePercent);
  if (input.vorm === "lineair") {
    const noemer = 1 / maanden + r;
    return noemer <= 0 ? 0 : Math.round(budget / noemer);
  }
  if (r === 0) return Math.round(budget * maanden);
  const factor = (r * (1 + r) ** maanden) / ((1 + r) ** maanden - 1);
  return Math.round(budget / factor);
}

export function voorbeeldBrutoMaandlast(hypotheek: number): number {
  return Math.round(
    berekenLasten({
      hypotheek,
      rentePercent: VOORBEELD_RENTE,
      looptijdJaar: VOORBEELD_LOOPTIJD,
      vorm: "annuitair",
    }).maandlast
  );
}

export function formatEuro(bedrag: number): string {
  const afgerond = Number.isFinite(bedrag) ? Math.round(bedrag) : 0;
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(afgerond);
}

export function formatPercentage(waarde: number): string {
  return `${new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1, minimumFractionDigits: 0 }).format(waarde)}%`;
}

export function parsePositiefBedrag(raw: string): number {
  const trimmed = raw.trim().replace(/\s/g, "").replace("€", "").replace("%", "");
  if (!trimmed) return 0;
  const genormaliseerd = trimmed.includes(",") ? trimmed.replace(/\./g, "").replace(",", ".") : trimmed;
  const n = Number(genormaliseerd);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function parseRente(raw: string): number {
  const trimmed = raw.trim().replace("%", "").replace(",", ".");
  if (!trimmed) return 0;
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, 20);
}
