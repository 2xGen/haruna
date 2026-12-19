import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import ClientProviders from "./ClientProviders";

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "300 700",
  variable: "--font-futura",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://haruna.nl"),
  title: "Haruna | Hypotheek- en pensioenadvies – Online",
  description:
    "Onafhankelijk financieel advies over hypotheken, pensioen, financieringen en verzekeringen in Nederland. Persoonlijk en online.",
  keywords: [
    "hypotheekadvies",
    "pensioenadvies",
    "online hypotheekadvies",
    "videobellen",
    "financiering",
    "verzekeringen",
    "Haruna",
  ],
  openGraph: {
    title: "Haruna | Hypotheek- en pensioenadvies",
    description:
      "Persoonlijk hypotheek- en pensioenadvies online. Via videobellen – makkelijk en snel. Financiering, verzekeringen en pensioen op maat.",
    type: "website",
    locale: "nl_NL",
    images: [
      {
        url: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Social%20media%20logo.png",
        width: 1200,
        height: 630,
        alt: "Haruna",
      },
    ],
  },
  twitter: {
    card: "summary",
    images: [
      "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/Social%20media%20logo.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "https://soaacpusdhyxwucjhhpy.supabase.co/storage/v1/object/public/haruna/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${dmSans.variable} overflow-x-hidden`}>
      <body className="min-h-screen flex flex-col font-sans overflow-x-hidden w-full max-w-full">
        <JsonLd />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
