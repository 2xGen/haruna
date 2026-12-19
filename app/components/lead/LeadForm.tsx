"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useActionState } from "react";
import { usePathname } from "next/navigation";
import type { AfspraakTopicValue } from "@/lib/afspraak-topics";

export type LeadTopicValue = AfspraakTopicValue | "hypotheekberekening";
import { submitLeadForm } from "@/app/contact/actions";
import { trackHarunaEvent } from "@/app/lib/track-event";

const TOPICS: { value: LeadTopicValue; label: string }[] = [
  { value: "hypotheek", label: "Hypotheekadvies" },
  { value: "hypotheekberekening", label: "Persoonlijke hypotheekberekening" },
  { value: "pensioen", label: "Pensioenadvies" },
  { value: "verzekeringen", label: "Verzekeringen" },
  { value: "financiering", label: "Financiering" },
  { value: "overig", label: "Overig" },
];

export type LeadRequest = {
  onderwerp: LeadTopicValue;
  plek: string;
};

type LeadContextValue = {
  openLead: (request: LeadRequest) => void;
};

const LeadContext = createContext<LeadContextValue | null>(null);

export function leadForPath(pathname: string | null): { label: string; onderwerp: AfspraakTopicValue } {
  if (pathname === "/") {
    return { label: "Neem vrijblijvend contact op", onderwerp: "overig" };
  }
  if (pathname === "/hypotheken/hypotheek-berekenen") {
    return { label: "Vraag een persoonlijke berekening aan", onderwerp: "hypotheek" };
  }
  if (pathname === "/nieuws/huis-kopen-56-plusser") {
    return { label: "Bespreek vrijblijvend uw hypotheekmogelijkheden", onderwerp: "hypotheek" };
  }
  if (pathname === "/nieuws/annuitair-vs-lineair-aflossen") {
    return { label: "Vraag vrijblijvend hypotheekadvies aan", onderwerp: "hypotheek" };
  }
  if (pathname === "/nieuws/samenwonen-wat-moet-u-regelen") {
    return { label: "Vraag vrijblijvend financieel advies aan", onderwerp: "hypotheek" };
  }
  if (pathname?.startsWith("/hypotheken")) {
    return { label: "Vraag vrijblijvend hypotheekadvies aan", onderwerp: "hypotheek" };
  }
  if (pathname?.startsWith("/pensioen")) {
    return { label: "Plan een vrijblijvend pensioengesprek", onderwerp: "pensioen" };
  }
  if (pathname?.startsWith("/financiering")) {
    return { label: "Bespreek uw financieringsmogelijkheden", onderwerp: "financiering" };
  }
  if (pathname?.startsWith("/verzekeringen")) {
    return { label: "Vraag vrijblijvend advies aan", onderwerp: "verzekeringen" };
  }
  if (pathname?.startsWith("/nieuws")) {
    return { label: "Neem vrijblijvend contact op", onderwerp: "overig" };
  }
  return { label: "Plan een vrijblijvend gesprek", onderwerp: "overig" };
}

export function useLeadForm() {
  const value = useContext(LeadContext);
  if (!value) throw new Error("useLeadForm moet binnen LeadFormProvider staan.");
  return value;
}

const initialState = { success: false as boolean, error: undefined as string | undefined };

function LeadDialog({ request, onClose }: { request: LeadRequest; onClose: () => void }) {
  const titleId = useId();
  const [state, formAction, isPending] = useActionState(submitLeadForm, initialState);
  const [onderwerp, setOnderwerp] = useState(request.onderwerp);
  const completed = useRef(false);

  useEffect(() => {
    if (!state.success || completed.current) return;
    completed.current = true;
    trackHarunaEvent("gesprek_completed", { plek: request.plek });
  }, [state.success, request.plek]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const inputClass =
    "w-full rounded-lg border border-nbg-light-gray px-4 py-3 text-nbg-blue placeholder:text-nbg-blue/50 focus:border-nbg-green focus:ring-2 focus:ring-nbg-green/20 outline-none transition-colors";

  return (
    <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <button type="button" className="absolute inset-0 bg-nbg-blue/60" aria-label="Sluiten" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full sm:max-w-lg max-h-[min(100dvh,44rem)] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white shadow-[0_20px_60px_rgba(27,49,86,0.28)] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <h2 id={titleId} className="text-nbg-blue text-2xl font-bold m-0">
            Plan een vrijblijvend gesprek
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full text-nbg-blue hover:bg-nbg-lighter-green"
            aria-label="Sluiten"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {state.success ? (
          <div className="rounded-xl bg-nbg-lighter-green/70 border border-nbg-green/20 p-6">
            <h3 className="text-nbg-blue text-xl font-bold m-0">Aanvraag ontvangen</h3>
            <p className="mt-2 mb-5 text-nbg-blue/80 text-[17px]">
              Wij nemen persoonlijk contact met u op.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90"
            >
              Sluiten
            </button>
          </div>
        ) : (
          <>
            <p className="text-nbg-blue/80 text-[16px] leading-relaxed m-0 mb-5">
              Wilt u weten wat er mogelijk is in uw situatie? Laat uw gegevens achter. Wij nemen persoonlijk contact met u op.
            </p>
            <form action={formAction} className="space-y-4">
              <div className="h-0 w-0 overflow-hidden" aria-hidden>
                <label htmlFor="lead-website">Website</label>
                <input id="lead-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {state.error ? (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-800 m-0" role="alert">
                  {state.error}
                </p>
              ) : null}
              <div>
                <label htmlFor="lead-naam" className="block text-nbg-blue font-medium text-sm mb-1.5">
                  Uw naam <span className="text-nbg-green">*</span>
                </label>
                <input id="lead-naam" name="naam" type="text" required autoComplete="name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="lead-email" className="block text-nbg-blue font-medium text-sm mb-1.5">
                  E-mailadres <span className="text-nbg-green">*</span>
                </label>
                <input id="lead-email" name="email" type="email" required autoComplete="email" className={inputClass} />
              </div>
              <div>
                <label htmlFor="lead-telefoon" className="block text-nbg-blue font-medium text-sm mb-1.5">
                  Telefoonnummer
                </label>
                <input id="lead-telefoon" name="telefoon" type="tel" autoComplete="tel" className={inputClass} />
              </div>
              <div>
                <label htmlFor="lead-onderwerp" className="block text-nbg-blue font-medium text-sm mb-1.5">
                  Waar kunnen wij u mee helpen?
                </label>
                <select
                  id="lead-onderwerp"
                  name="onderwerp"
                  required
                  value={onderwerp}
                  onChange={(event) => setOnderwerp(event.target.value as LeadTopicValue)}
                  className={inputClass}
                >
                  {TOPICS.map((topic) => (
                    <option key={topic.value} value={topic.value}>
                      {topic.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="lead-bericht" className="block text-nbg-blue font-medium text-sm mb-1.5">
                  Toelichting (optioneel)
                </label>
                <textarea id="lead-bericht" name="bericht" rows={3} className={`${inputClass} resize-none`} />
              </div>
              <label className="flex items-start gap-2.5 text-sm text-nbg-blue/85">
                <input
                  type="checkbox"
                  name="toestemming"
                  required
                  className="mt-0.5 h-4 w-4 rounded border-nbg-light-gray text-nbg-green focus:ring-nbg-green/30"
                />
                <span>
                  Ik geef toestemming om contact met mij op te nemen over deze aanvraag. Meer over het gebruik van uw gegevens leest u in het{" "}
                  <Link href="/privacy" className="text-nbg-primary font-medium hover:underline">
                    privacybeleid
                  </Link>
                  .
                </span>
              </label>
              <button
                type="submit"
                disabled={isPending}
                className="w-full inline-flex items-center justify-center rounded-xl bg-nbg-green text-white font-semibold text-[16px] px-5 py-3.5 hover:bg-nbg-green/90 disabled:opacity-60 transition-colors"
              >
                {isPending ? "Bezig met versturen…" : "Neem vrijblijvend contact met mij op"}
              </button>
              <p className="m-0 text-center text-sm text-nbg-blue/70">Persoonlijk · Vrijblijvend · Vertrouwelijk</p>
              <p className="m-0 text-center text-sm text-nbg-blue/80">
                Liever direct contact?{" "}
                <a
                  href="mailto:contact@haruna.nl"
                  className="text-nbg-primary font-semibold hover:underline"
                  onClick={() => trackHarunaEvent("email_click", { plek: request.plek })}
                >
                  contact@haruna.nl
                </a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function LeadFormProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<LeadRequest | null>(null);
  const [formKey, setFormKey] = useState(0);

  const openLead = (next: LeadRequest) => {
    setFormKey((value) => value + 1);
    setRequest(next);
  };

  return (
    <LeadContext.Provider value={{ openLead }}>
      {children}
      {request ? <LeadDialog key={formKey} request={request} onClose={() => setRequest(null)} /> : null}
    </LeadContext.Provider>
  );
}

export function LeadButton({
  children,
  onderwerp,
  plek,
  className,
  onOpen,
}: {
  children: ReactNode;
  onderwerp: LeadTopicValue;
  plek: string;
  className?: string;
  onOpen?: () => void;
}) {
  const { openLead } = useLeadForm();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        trackHarunaEvent("gesprek_click", { plek });
        onOpen?.();
        openLead({ onderwerp, plek });
      }}
    >
      {children}
    </button>
  );
}

export function usePageLead() {
  const pathname = usePathname();
  return leadForPath(pathname);
}

export function ArticleLeadPair({ plek, block = false }: { plek: string; block?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 ${block ? "w-full" : "shrink-0"}`}>
      <LeadButton
        onderwerp="overig"
        plek={plek}
        className="inline-flex items-center justify-center rounded-lg bg-nbg-green text-white font-semibold text-[15px] px-5 py-3 hover:bg-nbg-green/90 transition-colors"
      >
        Neem vrijblijvend contact op
      </LeadButton>
      <Link
        href="/situatieschets"
        onClick={() => trackHarunaEvent("situatiecheck_start", { plek })}
        className="inline-flex items-center justify-center rounded-lg border-2 border-current font-semibold text-[15px] px-5 py-3 hover:opacity-80 transition-opacity"
      >
        Gratis situatiecheck
      </Link>
    </div>
  );
}
