import type { Metadata } from "next";
import { Playfair_Display, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { DiffrNav } from "./diffr-nav";
import { AppDownloadDock } from "./components/AppDownloadDock";
import { appleItunesApp } from "./components/dock-context";

export const metadata: Metadata = {
  other: {
    "p:domain_verify": "d558a10299772fe6bb9f812a41e7d8b9",
    "apple-itunes-app": appleItunesApp(),
  },
};

// Playfair + Syne are variable fonts on Google Fonts. Omitting `weight` loads
// the single variable file per style (covering the whole weight axis) instead
// of one static file per weight — Playfair drops from 12 static files to 2
// variable files, Syne from 5 to 1. The hero <h1> (Playfair 700) is the mobile
// LCP element, so a smaller, faster-arriving display font directly cuts LCP.
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// IBM Plex Mono is decorative (eyebrows / mono labels), never above-the-fold
// critical. preload:false keeps it from competing with the display + body
// fonts for early bandwidth on the hero.
const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

// IBM Plex Sans replaces Syne for all UI labels, controls, badges, and subheads
// (keeping --font-syne variable name so existing components upgrade seamlessly).
const ibmSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",
  display: "swap",
});

export default function DiffrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${playfair.variable} ${ibmMono.variable} ${ibmSans.variable}`}
      style={{ fontFamily: "var(--font-syne), -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <DiffrNav />
      {children}
      <AppDownloadDock />
    </div>
  );
}
