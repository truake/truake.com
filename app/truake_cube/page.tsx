import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { ArrowRight, ArrowUpRight, Download, FileText } from "lucide-react";
import ChronicleReader from "./chronicle-reader";
import s from "./truake-cube.module.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tc-sans",
  display: "swap",
});

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-tc-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tc-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-tc-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Truake Cube — World Chronicle, Characters & Art Dossier",
  description:
    "The official monograph for Truake Cube: read the illustrated Parallel Universe 2708# World Chronicle (A.D. 2035–2060) online or as PDF, and explore gameplay pillars, characters, factions, and industrial art direction.",
  alternates: { canonical: "https://truake.com/truake_cube" },
  openGraph: {
    title: "Truake Cube — World Chronicle & Dossier",
    description:
      "Parallel Universe 2708# (A.D. 2035–2060), gameplay pillars, Whitcomb family cast, five industrial factions, and black-and-white technical art direction.",
    url: "https://truake.com/truake_cube",
    siteName: "Truake",
    images: [{ url: "/game/og/game.jpg", width: 1200, height: 630, alt: "Truake Cube — Truake Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Truake Cube — World Chronicle & Dossier",
    description:
      "Read the illustrated Parallel Universe 2708# World Chronicle online or download the A4 PDF.",
    images: ["/game/og/game.jpg"],
    creator: "@truake",
  },
};

const PILLARS = [
  {
    num: "01",
    title: "You Are the Energy, Not the Weapon",
    desc: "You play as TC-00—a compact dual-terminal battery core. Every workshop chassis you pilot is temporary and disposable; only TC-00 and the history of your expeditions endure across runs.",
  },
  {
    num: "02",
    title: "Two Terminals, One Combat Language",
    desc: "Space, Shift, and Q power every frame without bloated inputs. Direct hits leave a 240 ms Return Current contact—boost away and your escape line discharges back through pursuers while venting heat.",
  },
  {
    num: "03",
    title: "Stronger Machines, Heavier Costs",
    desc: "Pair twelve shared modules with two faction-exclusive cards to trigger Dual Evolutions and signature Fusions. Civilian infrastructure and military escalation are not cosmetic skins—they reshape the ending.",
  },
  {
    num: "04",
    title: "Story Spoken Through Connection",
    desc: "TC-00 never delivers long speeches. You answer by choosing which socket receives power first: the stranded train or the cooling tower, registered ventilation or a manual breaker for the crowd outside.",
  },
];

const CHARACTERS = [
  {
    name: "TC-00",
    role: "Player Protagonist · Autonomous Battery Core",
    img: "/game/chronicle/art-tc00-sheet.jpg",
    contain: true,
    bio: "A compact rectangular-prism energy core crowned with twin cylindrical terminals and a vertical charge window. Built to power machines, yet capable of refusing an order—every connection alters how the world defines it.",
  },
  {
    name: "Oliver Sora Whitcomb",
    role: "Younger Brother · Inventor of the Home Battery",
    img: "/game/chronicle/char-oliver.jpg",
    contain: false,
    bio: "Remaining in Europe, Oliver treats TC-00 as a friend rather than a strategic asset. He designed the consumer Truake Mascot Battery—safe, ubiquitous, and carried by young people everywhere—forming a quiet contrast to TC-00’s volatile power.",
  },
  {
    name: "Sir Alistair Haruka Whitcomb",
    role: "Horizon Physicist · Discoverer of Truakeum-126",
    img: "/game/chronicle/char-alistair.jpg",
    contain: false,
    bio: "A Cambridge-trained Pace Room physicist knighted for unlocking Truakeum and building the post-crisis civil fusion grid. Standing at the center of the Registry architecture, he believes order alone keeps the world from repeating 2035.",
  },
  {
    name: "Emily Haruka Whitcomb",
    role: "Interface Engineer · Founder of IMOTOKENSHA",
    img: "/game/chronicle/char-emily.jpg",
    contain: false,
    bio: "Daughter of Alistair and Eleanor, young hardware interface engineer, and founder of the independent clothing label IMOTOKENSHA. She moves uneasily between her father’s grid and the street-level Circuit Nomads modifying open sockets.",
  },
  {
    name: "Dr. Eleanor Aiko Whitcomb",
    role: "Medical Infrastructure Engineer",
    img: "/game/chronicle/char-eleanor.jpg",
    contain: true,
    bio: "Alistair’s wife (née Kisaragi) and chief advocate for hospital wards, water purification, disaster relief, and civilian shelter lines. When power is scarce, her standard is simple: keep the bedside lamps lit first.",
  },
];

const FACTIONS = [
  {
    name: "Ironwake Combine",
    role: "Industrial Unions · Port & Foundry Autonomy",
    desc: "Forged by dockworkers, mining cooperatives, and repair yards after the energy crisis. Broad-shouldered, heavy-armed industrial frames that treat Truake cores as public working property rather than registered corporate assets.",
  },
  {
    name: "Circuit Nomads",
    role: "Civilian Hackers · Open-Socket Modders",
    desc: "Underground European builders wiring consumer Truake batteries, exposed PCBs, and improvised rocket packs into nimble, unstable frames. Fast acceleration and creative shortcuts at the price of rising heat and instability.",
  },
  {
    name: "Aureate Atelier",
    role: "Private Patrons · Bespoke Precision",
    desc: "Wealthy families, private laboratories, and luxury engineering houses crafting slim, chrome-and-pearl phase frames. High stability and surgical precision purchased at the cost of public trust.",
  },
  {
    name: "Redbreak Syndicate",
    role: "Black-Market Wreckers · Overcharge Breachers",
    desc: "Opportunistic demolition crews exploiting civil Truake interfaces for forced locks, raids, and grid extortion. Brutal overcharge output that accelerates heat, instability, and militarization risk.",
  },
  {
    name: "Crownline Authority",
    role: "State Registry · Cold Order & Suppression",
    desc: "European energy security bureaus and urban enforcement units insisting every Truake core be numbered, audited, and bound to state authorization. Disciplined suppression fields that test whether TC-00’s right to refuse outranks the law.",
  },
];

export default function TruakeCubeMonographPage() {
  return (
    <div className={`${s.page} ${plexSans.variable} ${plexSerif.variable} ${plexMono.variable} ${cormorant.variable}`}>
      {/* Sticky Navigation */}
      <header className={s.bar}>
        <nav className={`${s.inner} ${s.barNav}`} aria-label="Truake Cube Monograph navigation">
          <div className={s.brandGroup}>
            <Link href="/" className={s.brand} aria-label="Truake home">
              <Image src="/truake-logo-web.png" width={92} height={22} alt="Truake" />
            </Link>
            <span className={s.crumbSep} aria-hidden="true">/</span>
            <Link href="/truake_cube" className={s.crumbLogo} aria-label="Truake Cube">
              <Image src="/game/truake-cube-logo-black.png" width={2910} height={1106} alt="Truake Cube" priority />
            </Link>
          </div>
          <div className={s.navLinks}>
            <a href="#chronicle">Chronicle</a>
            <a href="#features">Features</a>
            <a href="#characters">Characters</a>
            <a href="#factions">Factions</a>
            <a href="#art">Art</a>
            <Link href="/game">Playtest</Link>
            <Link href="/game/blog">Devlog</Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Monograph Frontispiece */}
        <section className={s.hero}>
          <div className={s.inner}>
            <div className={s.dateline}>
              <span className={s.datelineAccent}>Official Monograph &middot; Parallel Universe 2708#</span>
              <span className={s.datelineMuted}>Original Story by Rock Lam &middot; Truake Studio</span>
            </div>

            <div className={s.heroGrid}>
              <div>
                <h1 className={s.wordmark}>
                  <Image
                    src="/game/arcade-cut.svg"
                    alt="Truake Cube"
                    width={1600}
                    height={720}
                    unoptimized
                    priority
                  />
                </h1>
                <p className={s.heroQuote}>“The mech resets. The battery remembers.”</p>
                <p className={s.heroSummary}>
                  Twenty-five years after the Second Great Energy Crisis, a natural heavy element harvested from the horizon of the Centaurus Black Hole reshaped human civilization—and birthed the Truake Cube under a fragile non-military covenant. This dossier gathers the illustrated World Chronicle (A.D. 2035–2060), gameplay pillars, core cast, five industrial factions, and technical art direction.
                </p>

                <div className={s.heroActions}>
                  <a href="#pdf-reader" className={s.btnPrimary}>
                    <FileText size={15} aria-hidden /> Read Chronicle &amp; PDF
                  </a>
                  <a
                    href="/game/truake-cube-chronicle.pdf"
                    download="Truake-Cube-World-Chronicle.pdf"
                    className={s.btnSecondary}
                  >
                    <Download size={15} aria-hidden /> Download PDF
                  </a>
                  <Link href="/game" className={s.btnSecondary}>
                    Game Page <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              </div>

              <figure className={s.heroPlate}>
                <Image
                  src="/game/chronicle/ill-01-energy-crisis.jpg"
                  alt="Monochrome dip-pen illustration of the dormant tokamak reactor hall in A.D. 2035."
                  width={1376}
                  height={768}
                  priority
                  sizes="(max-width: 960px) 100vw, 480px"
                />
                <figcaption className={s.heroPlateCaption}>
                  <span>Plate I &middot; A.D. 2035</span>
                  <span>Hand-drawn B&amp;W Chronicle Edition</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Section I: World Chronicle & Online PDF Reader */}
        <section id="chronicle" className={s.section}>
          <div className={s.inner}>
            <div className={s.doubleHeader}>
              <div>
                <p className={s.kicker}>Section I &middot; World Background</p>
                <h2>World Chronicle (A.D. 2035 — 2060)</h2>
              </div>
              <p className={s.headerSub}>
                Revised and illustrated archival edition of Parallel Universe 2708#. Switch freely between the web reader and the print-typeset A4 PDF.
              </p>
            </div>

            <ChronicleReader />
          </div>
        </section>

        {/* Section II: Gameplay Pillars */}
        <section id="features" className={`${s.section} ${s.sectionAlt}`}>
          <div className={s.inner}>
            <div className={s.doubleHeader}>
              <div>
                <p className={s.kicker}>Section II &middot; Game Features</p>
                <h2>Design Pillars &amp; Combat Loop</h2>
              </div>
              <p className={s.headerSub}>
                Built in Godot 4 for Windows PC—short, replayable expeditions where mechanical feel and narrative consequence share the same controls.
              </p>
            </div>

            <div className={s.pillarsGrid}>
              {PILLARS.map((item) => (
                <article key={item.num} className={s.pillarCard}>
                  <p className={s.pillarNum}>PILLAR {item.num}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section III: Main Characters */}
        <section id="characters" className={s.section}>
          <div className={s.inner}>
            <div className={s.doubleHeader}>
              <div>
                <p className={s.kicker}>Section III &middot; Cast</p>
                <h2>TC-00 &amp; The Whitcomb Family</h2>
              </div>
              <p className={s.headerSub}>
                At the center of a global energy transition is a single family divided over who owns the socket—and a battery caught between them.
              </p>
            </div>

            <div className={s.charGrid}>
              {CHARACTERS.map((ch) => (
                <article key={ch.name} className={s.charCard}>
                  <div className={`${s.charThumb} ${ch.contain ? s.charThumbContain : ""}`}>
                    <Image
                      src={ch.img}
                      alt={ch.name}
                      width={820}
                      height={1025}
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 340px"
                    />
                  </div>
                  <div className={s.charBody}>
                    <p className={s.charRole}>{ch.role}</p>
                    <h3>{ch.name}</h3>
                    <p>{ch.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section IV: Five Factions */}
        <section id="factions" className={`${s.section} ${s.sectionAlt}`}>
          <div className={s.inner}>
            <div className={s.doubleHeader}>
              <div>
                <p className={s.kicker}>Section IV &middot; Industrial Forces</p>
                <h2>Five Factions, Five Claims on TC-00</h2>
              </div>
              <p className={s.headerSub}>
                Every faction brings its own chassis silhouette, battery progression track, fusion shape, and political claim over energy autonomy.
              </p>
            </div>

            <div className={s.factionList}>
              {FACTIONS.map((fac) => (
                <div key={fac.name} className={s.factionRow}>
                  <h3 className={s.factionName}>{fac.name}</h3>
                  <span className={s.factionRole}>{fac.role}</span>
                  <p className={s.factionDesc}>{fac.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section V: Art Direction */}
        <section id="art" className={s.section}>
          <div className={s.inner}>
            <div className={s.doubleHeader}>
              <div>
                <p className={s.kicker}>Section V &middot; Visual Architecture</p>
                <h2>Art Direction &amp; Technical Sheets</h2>
              </div>
              <p className={s.headerSub}>
                Black-and-white industrial manga linework, thick readable contours, restrained telemetry accents, and zero generic neon cyberpunk.
              </p>
            </div>

            <div className={s.artGrid}>
              <figure className={s.artPlate}>
                <Image
                  src="/game/chronicle/art-tc00-sheet.jpg"
                  alt="TC-00 three-view orthographic design sheet showing twin cylindrical terminals and vertical charge slit."
                  width={1400}
                  height={788}
                  sizes="(max-width: 960px) 100vw, 540px"
                />
                <figcaption>
                  Sheet 01 &middot; TC-00 Orthographic Reference &mdash; Rectangular prism casing, retractable twin terminals, and polarity stamps.
                </figcaption>
              </figure>

              <figure className={s.artPlate}>
                <Image
                  src="/game/chronicle/art-harbor-blueprint.jpg"
                  alt="Harbor loader technical blueprint illustrating how the Truake Cube docks into an industrial frame."
                  width={1400}
                  height={933}
                  sizes="(max-width: 960px) 100vw, 540px"
                />
                <figcaption>
                  Sheet 02 &middot; Harbor Loader Docking Blueprint &mdash; Mechanical interface clarity and modular arm attachments.
                </figcaption>
              </figure>
            </div>

            <div className={s.artRulesGrid}>
              <div className={s.artRuleCard}>
                <h3>Industrial Manga &amp; Print Stock</h3>
                <p>
                  Heavy ink outlines, legible silhouettes at gameplay scale, minimal halftone texture, and low-saturation telemetry accents—grounded in mineral paper, petrol navy, and signal vermilion.
                </p>
              </div>
              <div className={s.artRuleCard}>
                <h3>Integrated Head-Body Mechs</h3>
                <p>
                  Every mech frame is designed as one cohesive industrial silhouette from head sensor to chassis plating. No pasted-on limb overlays or generic modular kitbashing.
                </p>
              </div>
              <div className={s.artRuleCard}>
                <h3>Unmistakable TC-00 Identity</h3>
                <p>
                  Whether carried in Oliver’s satchel or docked in an Ironwake giant, TC-00 keeps its block body, twin cylindrical terminals, polarity marks, and vertical charge window—never eyes or limbs.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={s.footer}>
        <div className={`${s.inner} ${s.footerInner}`}>
          <span>
            Truake Cube &copy; {new Date().getFullYear()} Truake Studio &middot; Original story by Rock Lam &middot; Promotional &amp; chronicle illustrations made with AI assistance.
          </span>
          <div className={s.footerLinks}>
            <Link href="/">Truake</Link>
            <Link href="/game">Playtest</Link>
            <Link href="/game/blog">Devlog</Link>
            <a href="/game/truake-cube-chronicle.pdf" target="_blank" rel="noopener noreferrer">
              PDF <ArrowUpRight size={12} style={{ display: "inline" }} aria-hidden />
            </a>
            <a href="https://x.com/truake">X / @truake</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
