"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { LeadButton, usePageLead } from "@/app/components/lead/LeadForm";

const navItems = [
  { label: "Hypotheken", href: "/hypotheken" },
  { label: "Financiering", href: "/financiering" },
  { label: "Pensioen", href: "/pensioen" },
  { label: "Verzekeringen", href: "/verzekeringen" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Nieuws", href: "/nieuws" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lead = usePageLead();

  return (
    <>
      {/* Main nav – fixed at top; spacer below reserves space so content isn’t hidden */}
      <header className="fixed left-0 right-0 top-0 z-50 bg-white border-b border-nbg-light-gray">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center max-lg:pt-3 max-lg:pb-3.5 max-lg:items-start lg:h-[84px]">
            <Link href="/" className="flex items-center shrink-0 h-16 lg:h-auto">
              <Image
                src="https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/haruna%20hypotheek%20advies%20nederland.png"
                alt="Haruna"
                width={192}
                height={64}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-0">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-nbg-blue hover:text-nbg-primary text-[17px] font-normal transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="ml-4 flex items-center shrink-0">
                <LeadButton
                  onderwerp={lead.onderwerp}
                  plek="header"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[14px] px-3 py-2.5 whitespace-nowrap hover:bg-nbg-primary hover:text-white transition-colors"
                >
                  Neem vrijblijvend contact op
                </LeadButton>
              </div>
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-nbg-blue min-w-[48px] min-h-[48px] flex items-center justify-center -mr-2"
              aria-label="Menu openen"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {menuOpen && (
            <nav className="lg:hidden py-4 border-t border-nbg-light-gray">
              <ul className="flex flex-col gap-0">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 text-nbg-blue text-[17px] border-b border-nbg-light-gray last:border-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-4 border-t border-nbg-light-gray mt-2">
                  <LeadButton
                    onderwerp={lead.onderwerp}
                    plek="header"
                    onOpen={() => setMenuOpen(false)}
                    className="w-full text-center py-3 rounded-lg border-2 border-nbg-primary text-nbg-primary font-semibold text-[15px] hover:bg-nbg-primary hover:text-white transition-colors"
                  >
                    Neem vrijblijvend contact op
                  </LeadButton>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </header>
      {/* Spacer so content is not hidden under fixed header (mobile: pt-4 + logo + pb-5; desktop: 84px) */}
      <div className="h-[5.75rem] lg:h-[84px]" aria-hidden />
    </>
  );
}
