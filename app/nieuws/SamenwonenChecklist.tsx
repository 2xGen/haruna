"use client";

import { useEffect, useMemo, useState } from "react";
import { LeadButton } from "@/app/components/lead/LeadForm";

const STORAGE_KEY = "haruna_samenwonen_checklist";

type Situatie = "kopen" | "intrekken" | "partner-intrekken" | "huren";

type ChecklistItem = {
  id: string;
  label: string;
};

type ChecklistGroep = {
  id: string;
  titel: string;
  items: ChecklistItem[];
};

const SITUATIES: { id: Situatie; label: string }[] = [
  { id: "kopen", label: "Wij kopen samen een woning" },
  { id: "intrekken", label: "Ik trek in bij mijn partner met een koopwoning" },
  { id: "partner-intrekken", label: "Mijn partner trekt in bij mij" },
  { id: "huren", label: "Wij gaan samen een woning huren" },
];

const GEMEENSCHAPPELIJK: Record<string, ChecklistItem[]> = {
  juridisch: [
    { id: "samenlevingscontract", label: "Bespreken of een samenlevingscontract nodig is" },
    { id: "bezittingen", label: "Afspraken maken over gezamenlijke en persoonlijke bezittingen" },
    { id: "uit-elkaar", label: "Vastleggen wat er gebeurt wanneer wij uit elkaar gaan" },
    { id: "testament", label: "Testamenten bespreken met een notaris" },
  ],
  bank: [
    { id: "budget", label: "Een gezamenlijk huishoudbudget opstellen" },
    { id: "bankrekening", label: "Bespreken of wij een gezamenlijke bankrekening willen" },
    { id: "verzekeringen", label: "Bestaande verzekeringen controleren" },
    { id: "dubbel", label: "Dubbele verzekeringen voorkomen" },
  ],
  pensioen: [
    { id: "gemeente", label: "Nieuw woonadres doorgeven aan de gemeente" },
    { id: "partnerpensioen", label: "Partnerpensioen controleren" },
    { id: "aanmelden", label: "Partner aanmelden bij de pensioenuitvoerder indien nodig" },
    { id: "fiscaal", label: "Fiscaal partnerschap controleren" },
    { id: "toeslagen", label: "Gevolgen voor toeslagen beoordelen" },
  ],
};

function groepenVoorSituatie(situatie: Situatie): ChecklistGroep[] {
  const wonen: ChecklistItem[] = [
    { id: "woonlasten", label: "Onze woonlasten en maandelijkse kosten in kaart brengen" },
    { id: "verdeling", label: "Afspraken maken over de verdeling van woonlasten" },
  ];

  if (situatie === "kopen") {
    wonen.push(
      { id: "hypotheek", label: "Hypotheekmogelijkheden beoordelen indien van toepassing" },
      { id: "eigendom", label: "Eigendomsverhouding van de woning vastleggen indien van toepassing" },
      { id: "eigen-geld", label: "Afspraken maken over eigen geld en investeringen in de woning" }
    );
  }

  if (situatie === "intrekken") {
    wonen.push(
      { id: "geen-eigendom", label: "Controleren dat u niet automatisch mede-eigenaar wordt" },
      { id: "bijdrage-partnerwoning", label: "Afspraken maken over uw bijdrage aan hypotheek, onderhoud en verbouwingen" },
      { id: "later-bijschrijven", label: "Bespreken of u later op de hypotheek of als mede-eigenaar wilt worden bijgeschreven" },
      { id: "eigen-geld", label: "Afspraken maken over eigen geld en investeringen in de woning" }
    );
  }

  if (situatie === "partner-intrekken") {
    wonen.push(
      { id: "partner-geen-eigendom", label: "Controleren dat uw partner niet automatisch mede-eigenaar wordt" },
      { id: "bijdrage-eigen-woning", label: "Afspraken maken over de bijdrage van uw partner aan de woonlasten" },
      { id: "partner-toevoegen", label: "Bespreken of u uw partner wilt toevoegen aan de hypotheek" },
      { id: "eigen-geld", label: "Afspraken maken over eigen geld en investeringen in de woning" }
    );
  }

  if (situatie === "huren") {
    wonen.push(
      { id: "huurcontract", label: "Huurcontract en aansprakelijkheid voor de huur controleren" },
      { id: "huur-afspraken", label: "Afspraken maken over de huur en overige woonlasten" }
    );
  }

  const juridisch = [...GEMEENSCHAPPELIJK.juridisch];
  if (situatie === "huren") {
    juridisch.push({ id: "huurwoning-overlijden", label: "Afspraken maken over de huurwoning bij overlijden of vertrek" });
  } else {
    juridisch.push({ id: "woning-overlijden", label: "Afspraken maken over de woning bij overlijden" });
  }

  const bank = [...GEMEENSCHAPPELIJK.bank];
  if (situatie !== "huren") {
    bank.push({ id: "orv", label: "Overlijdensrisicoverzekering bespreken indien relevant" });
  }

  return [
    { id: "wonen", titel: "Wonen en hypotheek", items: wonen },
    { id: "juridisch", titel: "Juridische afspraken", items: juridisch },
    { id: "bank", titel: "Bankzaken en verzekeringen", items: bank },
    { id: "pensioen", titel: "Pensioen, belasting en administratie", items: GEMEENSCHAPPELIJK.pensioen },
  ];
}

type OpgeslagenVoortgang = {
  situatie: Situatie;
  checked: string[];
};

function isSituatie(value: unknown): value is Situatie {
  return value === "kopen" || value === "intrekken" || value === "partner-intrekken" || value === "huren";
}

function leesVoortgang(): OpgeslagenVoortgang | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OpgeslagenVoortgang>;
    if (!isSituatie(parsed.situatie) || !Array.isArray(parsed.checked)) return null;
    return {
      situatie: parsed.situatie,
      checked: parsed.checked.filter((item): item is string => typeof item === "string"),
    };
  } catch {
    return null;
  }
}

export default function SamenwonenChecklist() {
  const [situatie, setSituatie] = useState<Situatie>("kopen");
  const [checked, setChecked] = useState<string[]>([]);
  const [geladen, setGeladen] = useState(false);
  const [gekopieerd, setGekopieerd] = useState(false);

  useEffect(() => {
    const opgeslagen = leesVoortgang();
    if (opgeslagen) {
      setSituatie(opgeslagen.situatie);
      setChecked(opgeslagen.checked);
    }
    setGeladen(true);
  }, []);

  useEffect(() => {
    if (!geladen) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ situatie, checked }));
    } catch {
      // ignore
    }
  }, [checked, geladen, situatie]);

  const groepen = useMemo(() => groepenVoorSituatie(situatie), [situatie]);
  const zichtbareIds = useMemo(() => groepen.flatMap((groep) => groep.items.map((item) => item.id)), [groepen]);
  const afgevinkt = zichtbareIds.filter((id) => checked.includes(id)).length;
  const totaal = zichtbareIds.length;
  const percentage = totaal === 0 ? 0 : Math.round((afgevinkt / totaal) * 100);

  const toggle = (id: string) => {
    setChecked((huidig) => (huidig.includes(id) ? huidig.filter((item) => item !== id) : [...huidig, id]));
  };

  const reset = () => {
    setChecked([]);
    setGekopieerd(false);
  };

  const kopieer = async () => {
    const situatieLabel = SITUATIES.find((item) => item.id === situatie)?.label ?? "";
    const regels = [
      "Checklist samenwonen",
      `Woonsituatie: ${situatieLabel}`,
      `Voortgang: ${afgevinkt} van ${totaal}`,
      "",
    ];
    for (const groep of groepen) {
      regels.push(groep.titel);
      for (const item of groep.items) {
        regels.push(`${checked.includes(item.id) ? "[x]" : "[ ]"} ${item.label}`);
      }
      regels.push("");
    }
    const tekst = regels.join("\n").trim();
    try {
      await navigator.clipboard.writeText(tekst);
      setGekopieerd(true);
    } catch {
      setGekopieerd(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-nbg-light-gray/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-5 sm:p-6">
      <p className="m-0 text-nbg-blue font-semibold text-[17px]">Wat is uw woonsituatie?</p>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SITUATIES.map((item) => {
          const actief = situatie === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSituatie(item.id)}
              className={`rounded-xl border px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                actief
                  ? "border-nbg-green bg-nbg-lighter-green text-nbg-blue"
                  : "border-nbg-light-gray/70 bg-white text-nbg-blue/85 hover:border-nbg-green/60"
              }`}
              aria-pressed={actief}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="m-0 text-nbg-blue font-semibold text-[15px]">
            Voortgang: {afgevinkt} van {totaal} geregeld
          </p>
          <p className="m-0 text-nbg-blue/70 text-sm tabular-nums">{percentage}%</p>
        </div>
        <div
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-nbg-light-gray/50"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totaal}
          aria-valuenow={afgevinkt}
          aria-label="Voortgang van de checklist"
        >
          <span className="block h-full bg-nbg-green transition-[width]" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {groepen.map((groep) => (
          <fieldset key={groep.id} className="m-0 min-w-0 border-0 p-0">
            <legend className="text-nbg-blue font-semibold text-[15px] mb-2">{groep.titel}</legend>
            <ul className="list-none p-0 m-0 space-y-2">
              {groep.items.map((item) => {
                const isChecked = checked.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className="flex items-start gap-3 rounded-xl border border-nbg-light-gray/50 bg-nbg-lighter-green/20 px-3 py-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-nbg-green"
                      />
                      <span className={`text-[15px] leading-relaxed ${isChecked ? "text-nbg-blue/60 line-through" : "text-nbg-blue"}`}>
                        {item.label}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={kopieer}
          className="inline-flex items-center justify-center rounded-lg border-2 border-nbg-green text-nbg-green font-semibold text-[15px] px-5 py-2.5 hover:bg-nbg-lighter-green transition-colors"
        >
          {gekopieerd ? "Checklist gekopieerd" : "Kopieer checklist"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-lg border border-nbg-light-gray text-nbg-blue font-medium text-[15px] px-5 py-2.5 hover:bg-nbg-light-gray/30 transition-colors"
        >
          Reset checklist
        </button>
      </div>

      <p className="m-0 mt-5 text-nbg-blue/80 text-[15px]">
        Heeft u vragen over uw hypotheek, verzekeringen of pensioen wanneer u gaat samenwonen?
      </p>
      <div className="mt-3">
        <LeadButton
          onderwerp="overig"
          plek="samenwonen-checklist"
          className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors"
        >
          Vraag vrijblijvend financieel advies aan
        </LeadButton>
      </div>
    </div>
  );
}
