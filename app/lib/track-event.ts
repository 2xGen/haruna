"use client";

import { track } from "@vercel/analytics";
import { COOKIE_CONSENT_KEY, parseConsent } from "@/app/lib/cookie-consent";

export type TrackData = Record<string, string | number | boolean | null>;

function analyticsToegestaan(): boolean {
  if (typeof document === "undefined") return false;
  const fromCookie = document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE_CONSENT_KEY}=`));
  const cookieValue = fromCookie ? decodeURIComponent(fromCookie.split("=").slice(1).join("=")) : null;
  const parsed = parseConsent(cookieValue);
  if (parsed) return parsed.analytics === true;
  try {
    return parseConsent(localStorage.getItem(COOKIE_CONSENT_KEY))?.analytics === true;
  } catch {
    return false;
  }
}

/** Stuurt een gebeurtenis naar Vercel Analytics, alleen na analytics-toestemming. Geen financiële invoer meesturen. */
export function trackHarunaEvent(name: string, data?: TrackData) {
  if (!analyticsToegestaan()) return;
  track(name, data);
}
