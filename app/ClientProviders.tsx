"use client";

import type { ReactNode } from "react";
import { CookieConsentProvider } from "@/app/context/CookieConsentContext";
import FloatingSituatiecheckCta from "@/app/components/FloatingSituatiecheckCta";
import { LeadFormProvider } from "@/app/components/lead/LeadForm";
import CookieBanner from "@/app/components/CookieBanner";
import ConsentAwareAnalytics from "@/app/components/ConsentAwareAnalytics";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CookieConsentProvider>
      <LeadFormProvider>
        {children}
        <FloatingSituatiecheckCta />
        <CookieBanner />
        <ConsentAwareAnalytics />
      </LeadFormProvider>
    </CookieConsentProvider>
  );
}
