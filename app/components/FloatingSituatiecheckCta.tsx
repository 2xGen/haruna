"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LeadButton, usePageLead } from "@/app/components/lead/LeadForm";

/** Show the contact button after the first screen, so the hero stays calm. */
const SHOW_AFTER_SCROLL = 480;

export default function FloatingSituatiecheckCta() {
  const pathname = usePathname();
  const lead = usePageLead();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => setVisible(window.scrollY > SHOW_AFTER_SCROLL);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  if (!visible || pathname?.startsWith("/situatieschets") || pathname === "/contact") return null;

  return (
    <LeadButton
      onderwerp={lead.onderwerp}
      plek="zwevend"
      className="fixed right-4 sm:right-6 z-[48] inline-flex items-center gap-2 rounded-full border border-nbg-light-gray bg-white text-nbg-blue font-semibold text-[14px] pl-4 pr-5 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:border-nbg-green hover:text-nbg-green transition-colors duration-200 max-lg:min-h-[48px] max-w-[min(100vw-2rem,22rem)] text-left bottom-6 max-lg:bottom-[max(1.25rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <svg className="w-5 h-5 shrink-0 text-nbg-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
      <span className="leading-tight">{lead.label}</span>
    </LeadButton>
  );
}
