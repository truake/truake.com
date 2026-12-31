import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import HomePosterStage from "./home-poster-stage";
import { posts, postDate } from "./game/blog/posts";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-home-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Truake — Independent Creative Studio by Rock Lam",
  description:
    "Truake is an independent studio founded by Rock Lam. Currently developing Truake Cube — a top-down mech roguelite for Windows PC.",
  alternates: { canonical: "https://truake.com" },
};

const SOCIAL_CHANNELS = [
  {
    name: "X",
    handle: "@truake",
    href: "https://x.com/truake/",
    label: "Truake on X",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@truake_cc",
    href: "https://www.instagram.com/truake_cc/",
    label: "Truake on Instagram",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "@truake_studio",
    href: "https://www.youtube.com/@truake_studio",
    label: "Truake Studio on YouTube",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Home() {
  const latestPost = posts[0];

  return (
    <div
      className={`${cormorant.variable} ${plexMono.variable}`}
      style={{ backgroundColor: "#ECEDE0", color: "#221F1B", minHeight: "100vh" }}
    >
      {/* Fine archival paper grain */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")`,
          opacity: 0.03,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* ── Studio Header ── */}
        <header
          className="sticky top-0 z-50"
          style={{
            backgroundColor: "rgba(236, 237, 224, 0.92)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(34, 31, 27, 0.12)",
          }}
        >
          <nav
            aria-label="Main navigation"
            className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between"
          >
            <Link href="/" aria-label="Truake home" className="inline-flex items-center">
              <Image
                src="/truake-logo-web.png"
                alt="Truake"
                width={140}
                height={44}
                className="h-8 w-auto opacity-90"
                priority
              />
            </Link>

            <div className="flex items-center gap-6 sm:gap-9">
              <div
                className="hidden md:flex items-center gap-8 text-[11.5px] tracking-[0.18em] uppercase font-medium"
                style={{ color: "rgba(34, 31, 27, 0.76)" }}
              >
                <Link href="/game" className="hover:opacity-50 transition-opacity">
                  Truake Cube
                </Link>
                <Link href="/game/blog" className="hover:opacity-50 transition-opacity">
                  Devlog
                </Link>
                <Link href="#slate" className="hover:opacity-50 transition-opacity">
                  Slate
                </Link>
                <Link href="#studio" className="hover:opacity-50 transition-opacity">
                  Studio
                </Link>
              </div>
              <div
                className="hidden sm:flex items-center gap-3.5 pl-4"
                style={{ borderLeft: "1px solid rgba(34, 31, 27, 0.14)", color: "rgba(34, 31, 27, 0.68)" }}
              >
                {SOCIAL_CHANNELS.map((ch) => (
                  <a
                    key={ch.name}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ch.label}
                    title={`${ch.name} · ${ch.handle}`}
                    className="inline-flex items-center justify-center hover:opacity-50 transition-opacity"
                  >
                    {ch.icon}
                  </a>
                ))}
              </div>
              <Link
                href="/game"
                className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.15em] uppercase px-4 py-2.5 transition-colors"
                style={{ backgroundColor: "#0B2149", color: "#F6F6F0" }}
              >
                Enter Game <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </nav>
        </header>

        {/* ── Act I: Featured Production — Truake Cube Poster & Title Logo ── */}
        <main>
          <section className="pt-14 pb-24 sm:pt-20 sm:pb-32 px-6 sm:px-10">
            <div className="max-w-6xl mx-auto">
              {/* Top dateline rule */}
              <div
                className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-12 sm:mb-16"
                style={{ borderBottom: "1px solid rgba(34, 31, 27, 0.14)" }}
              >
                <p
                  className="text-[11px] tracking-[0.2em] uppercase"
                  style={{ fontFamily: "var(--font-home-mono), monospace", color: "#C93B10" }}
                >
                  Featured Production &middot; No. 01
                </p>
                <p
                  className="text-[11px] tracking-[0.16em] uppercase"
                  style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.5)" }}
                >
                  Truake Studio &middot; Windows PC &middot; In Development
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
                {/* Left Column: Title Logo + Editorial Thesis + Latest Dispatch */}
                <div className="lg:col-span-7 flex flex-col items-start">
                  <h1 className="w-full max-w-[460px] sm:max-w-[500px] mb-8">
                    <Image
                      src="/game/arcade-cut.svg"
                      alt="Truake Cube"
                      width={1600}
                      height={720}
                      unoptimized
                      priority
                      className="block w-full h-auto"
                    />
                  </h1>

                  <p
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: "clamp(28px, 3.3vw, 40px)",
                      fontStyle: "italic",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      color: "#0B2149",
                    }}
                  >
                    “The mech resets. The battery remembers.”
                  </p>

                  <p
                    className="mt-5 text-[16px] sm:text-[17px] leading-[1.75] max-w-[52ch]"
                    style={{ color: "rgba(34, 31, 27, 0.74)" }}
                  >
                    A top-down mech roguelite created by Rock Lam. Build a disposable workshop machine each expedition, carry one persistent battery across five industrial factions, and fight through a divided harbor city.
                  </p>

                  {/* Primary navigation actions */}
                  <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
                    <Link
                      href="/game"
                      className="inline-flex items-center gap-3 px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-85"
                      style={{ backgroundColor: "#0B2149", color: "#F6F6F0" }}
                    >
                      Explore Truake Cube <ArrowRight size={15} aria-hidden />
                    </Link>
                    <Link
                      href="/truake_cube"
                      className="inline-flex items-center gap-2 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-55"
                      style={{
                        color: "#221F1B",
                        borderBottom: "1px solid rgba(34, 31, 27, 0.45)",
                      }}
                    >
                      World &amp; Chronicle
                    </Link>
                    <Link
                      href="/game/blog"
                      className="inline-flex items-center gap-2 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-55"
                      style={{
                        color: "#221F1B",
                        borderBottom: "1px solid rgba(34, 31, 27, 0.45)",
                      }}
                    >
                      Development Log ({posts.length})
                    </Link>
                  </div>

                  {/* Live Workshop Dispatch Feed Note */}
                  {latestPost && (
                    <div
                      className="mt-14 pt-6 w-full max-w-[520px]"
                      style={{ borderTop: "1px solid rgba(34, 31, 27, 0.14)" }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="inline-block w-1.5 h-1.5"
                          style={{ backgroundColor: "#C93B10" }}
                          aria-hidden="true"
                        />
                        <span
                          className="text-[11px] tracking-[0.15em] uppercase"
                          style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.55)" }}
                        >
                          Latest Workshop Note &middot; {postDate(latestPost.date)} &middot; {latestPost.category}
                        </span>
                      </div>
                      <Link
                        href={`/game/blog/${latestPost.slug}`}
                        className="group inline-flex items-baseline gap-2"
                      >
                        <span
                          className="text-lg font-semibold tracking-[-0.01em] group-hover:underline"
                          style={{ color: "#221F1B", textUnderlineOffset: "4px" }}
                        >
                          {latestPost.title}
                        </span>
                        <span
                          className="text-xs transition-transform group-hover:translate-x-1"
                          style={{ color: "#C93B10" }}
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </Link>
                      <p
                        className="mt-1 text-sm leading-relaxed line-clamp-2"
                        style={{ color: "rgba(34, 31, 27, 0.58)" }}
                      >
                        {latestPost.description}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column: Mounted Theatrical Poster Showcase */}
                <div className="lg:col-span-5">
                  <HomePosterStage />
                </div>
              </div>
            </div>
          </section>

          {/* ── Act II: Intentional "Coming Soon" Architectural Whitespace ── */}
          <section
            id="slate"
            className="py-28 sm:py-36 px-6 sm:px-10"
            style={{ backgroundColor: "#F4F4EC", borderTop: "1px solid rgba(34, 31, 27, 0.1)" }}
          >
            <div className="max-w-6xl mx-auto">
              <div
                className="flex flex-wrap items-baseline justify-between gap-4 pt-4 pb-5 mb-16 sm:mb-24"
                style={{
                  borderTop: "3px double rgba(34, 31, 27, 0.8)",
                  borderBottom: "1px solid rgba(34, 31, 27, 0.12)",
                }}
              >
                <h2
                  className="text-xs font-semibold tracking-[0.24em] uppercase"
                  style={{ fontFamily: "var(--font-home-mono), monospace", color: "#221F1B" }}
                >
                  Forthcoming Slate
                </h2>
                <span
                  className="text-xs tracking-[0.16em] uppercase"
                  style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.42)" }}
                >
                  Archive &amp; Unannounced Works
                </span>
              </div>

              {/* Generous open architectural grid with deliberate negative space */}
              <div
                className="grid grid-cols-1 md:grid-cols-3"
                style={{ borderTop: "1px solid rgba(34, 31, 27, 0.12)", borderBottom: "1px solid rgba(34, 31, 27, 0.12)" }}
              >
                <div
                  className="py-12 md:py-16 md:pr-10 flex flex-col justify-between min-h-[260px] sm:min-h-[300px]"
                  style={{ borderBottom: "1px solid rgba(34, 31, 27, 0.08)" }}
                >
                  <span
                    className="text-[11px] tracking-[0.18em] uppercase"
                    style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.38)" }}
                  >
                    No. 02 &middot; Campaign
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: 28,
                        fontStyle: "italic",
                        color: "rgba(34, 31, 27, 0.72)",
                        lineHeight: 1.2,
                      }}
                    >
                      Weapon Sun &amp; Full Seven-Chapter Arc
                    </p>
                    <p
                      className="mt-3 text-[11px] tracking-[0.2em] uppercase"
                      style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.38)" }}
                    >
                      Coming Soon
                    </p>
                  </div>
                </div>

                <div
                  className="py-12 md:py-16 md:px-10 flex flex-col justify-between min-h-[260px] sm:min-h-[300px]"
                  style={{
                    borderLeft: "1px solid rgba(34, 31, 27, 0.1)",
                    borderBottom: "1px solid rgba(34, 31, 27, 0.08)",
                  }}
                >
                  <span
                    className="text-[11px] tracking-[0.18em] uppercase"
                    style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.38)" }}
                  >
                    No. 03 &middot; Audio &amp; Print
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: 28,
                        fontStyle: "italic",
                        color: "rgba(34, 31, 27, 0.72)",
                        lineHeight: 1.2,
                      }}
                    >
                      Original Soundtrack &amp; Art Book
                    </p>
                    <p
                      className="mt-3 text-[11px] tracking-[0.2em] uppercase"
                      style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.38)" }}
                    >
                      Coming Soon
                    </p>
                  </div>
                </div>

                {/* Intentional quiet blank reserve plate */}
                <div
                  className="py-12 md:py-16 md:pl-10 flex flex-col justify-between min-h-[260px] sm:min-h-[300px]"
                  style={{ borderLeft: "1px solid rgba(34, 31, 27, 0.1)" }}
                >
                  <span
                    className="text-[11px] tracking-[0.18em] uppercase"
                    style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.28)" }}
                  >
                    No. 04 &middot; Unannounced
                  </span>
                  <div>
                    <div
                      style={{ width: 28, height: 1, backgroundColor: "rgba(34, 31, 27, 0.22)", marginBottom: 14 }}
                    />
                    <p
                      className="text-[11px] tracking-[0.22em] uppercase"
                      style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.34)" }}
                    >
                      In Quiet Preparation &middot; Coming Soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Act III: Studio Colophon & Sister Publications ── */}
          <section
            id="studio"
            className="py-20 sm:py-28 px-6 sm:px-10"
            style={{ borderTop: "1px solid rgba(34, 31, 27, 0.1)" }}
          >
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p
                  className="text-[11px] tracking-[0.2em] uppercase mb-4"
                  style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.48)" }}
                >
                  About the Studio
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontSize: "clamp(30px, 3.2vw, 40px)",
                    fontWeight: 600,
                    lineHeight: 1.15,
                    color: "#221F1B",
                  }}
                >
                  Truake
                </h2>
                <p
                  className="mt-4 text-[15px] leading-[1.8] max-w-[44ch]"
                  style={{ color: "rgba(34, 31, 27, 0.66)" }}
                >
                  An independent creative studio founded by Rock Lam—designing original worlds, software, and editorial systems with small-studio discipline.
                </p>

                {/* Official Social Channels */}
                <div className="mt-8 pt-6" style={{ borderTop: "1px solid rgba(34, 31, 27, 0.12)" }}>
                  <p
                    className="text-[10.5px] tracking-[0.2em] uppercase mb-3.5"
                    style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.45)" }}
                  >
                    Official Channels
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {SOCIAL_CHANNELS.map((ch) => (
                      <a
                        key={ch.name}
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={ch.label}
                        className="group inline-flex items-center gap-2.5 px-3.5 py-2 transition-colors hover:border-[#0B2149]"
                        style={{
                          border: "1px solid rgba(34, 31, 27, 0.16)",
                          backgroundColor: "rgba(255, 255, 255, 0.45)",
                          color: "#221F1B",
                        }}
                      >
                        <span style={{ color: "#0B2149" }}>{ch.icon}</span>
                        <span
                          className="text-[11px] font-medium tracking-[0.06em]"
                          style={{ fontFamily: "var(--font-home-mono), monospace" }}
                        >
                          {ch.handle}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-12">
                <p
                  className="text-[11px] tracking-[0.2em] uppercase pb-3 mb-2"
                  style={{
                    fontFamily: "var(--font-home-mono), monospace",
                    color: "rgba(34, 31, 27, 0.48)",
                    borderBottom: "1px solid rgba(34, 31, 27, 0.14)",
                  }}
                >
                  Published Software &amp; Guides
                </p>
                <div className="divide-y" style={{ borderColor: "rgba(34, 31, 27, 0.1)" }}>
                  <Link
                    href="/diffr"
                    className="group py-5 flex items-baseline justify-between gap-6"
                  >
                    <div>
                      <span className="text-base font-semibold" style={{ color: "#221F1B" }}>
                        Diffr
                      </span>
                      <span className="ml-3 text-sm" style={{ color: "rgba(34, 31, 27, 0.56)" }}>
                        Curated brand guides built on the Non-Repetition Principle
                      </span>
                    </div>
                    <span
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] shrink-0 group-hover:translate-x-0.5 transition-transform"
                      style={{ fontFamily: "var(--font-home-mono), monospace", color: "#1B8BF5" }}
                    >
                      Live <ArrowUpRight size={13} aria-hidden />
                    </span>
                  </Link>

                  <Link
                    href="/pathoragy"
                    className="group py-5 flex items-baseline justify-between gap-6"
                  >
                    <div>
                      <span className="text-base font-semibold" style={{ color: "#221F1B" }}>
                        Pathoragy
                      </span>
                      <span className="ml-3 text-sm" style={{ color: "rgba(34, 31, 27, 0.56)" }}>
                        Long-horizon life planning &amp; structured routes for iOS
                      </span>
                    </div>
                    <span
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] shrink-0 group-hover:translate-x-0.5 transition-transform"
                      style={{ fontFamily: "var(--font-home-mono), monospace", color: "#C93B10" }}
                    >
                      iOS Beta <ArrowUpRight size={13} aria-hidden />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ── Footer ── */}
        <footer
          className="py-10 px-6 sm:px-10"
          style={{ borderTop: "1px solid rgba(34, 31, 27, 0.12)" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image
                src="/truake-logo.png"
                alt="Truake"
                width={72}
                height={28}
                className="h-4.5 w-auto brightness-0 opacity-45"
              />
              <span
                className="text-xs"
                style={{ color: "rgba(34, 31, 27, 0.42)" }}
              >
                &copy; {new Date().getFullYear()} Truake &middot; Rock Lam
              </span>
            </div>

            <div
              className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] tracking-[0.16em] uppercase"
              style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.52)" }}
            >
              <Link href="/game" className="hover:opacity-100 opacity-85 transition-opacity">
                Truake Cube
              </Link>
              <Link href="/game/blog" className="hover:opacity-100 opacity-85 transition-opacity">
                Game Blog
              </Link>
              <Link href="/diffr" className="hover:opacity-100 opacity-85 transition-opacity">
                Diffr
              </Link>
              <Link href="/diffr/blog" className="hover:opacity-100 opacity-85 transition-opacity">
                Diffr Blog
              </Link>
              {SOCIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ch.label}
                  className="inline-flex items-center gap-1.5 hover:opacity-100 opacity-85 transition-opacity"
                >
                  {ch.icon}
                  <span>{ch.name}</span>
                </a>
              ))}
              <a href="mailto:hello@truake.com" className="hover:opacity-100 opacity-85 transition-opacity">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
