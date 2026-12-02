import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { DiffrNav } from "./diffr-nav";
import { AppDownloadDock } from "./components/AppDownloadDock";
import { appleItunesApp } from "./components/dock-context";

export const metadata: Metadata = {
  other: {
    "p:domain_verify": "d558a10299772fe6bb9f812a41e7d8b9",
    "apple-itunes-app": appleItunesApp(),
  },
};

// Variety.com-inspired editorial typography system:
// - Headlines & UI (--font-display, --font-syne): IBM Plex Sans
// - Long-form body prose (--font-serif): IBM Plex Serif
// - Bylines, timestamps & metadata (--font-mono): IBM Plex Mono
const ibmSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",
  display: "swap",
});

const ibmDisplay = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export default function DiffrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${ibmDisplay.variable} ${ibmSerif.variable} ${ibmMono.variable} ${ibmSans.variable}`}
      style={{ fontFamily: "var(--font-syne), -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <DiffrNav />
      {children}
      <AppDownloadDock />
    </div>
  );
}
