import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { ArrowUpRight, Rss } from "lucide-react";
import s from "./game.module.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-game-sans",
  display: "swap",
});

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-game-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-game-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-game-display",
  display: "swap",
});

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${plexSans.variable} ${plexSerif.variable} ${plexMono.variable} ${cormorant.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={s.bar}>
        <nav aria-label="Truake Cube" className={s.inner}>
          <div className={s.brandGroup}>
            <Link href="/" className={s.brand} aria-label="Truake home">
              <Image src="/truake-logo-web.png" width={100} height={24} alt="Truake" />
            </Link>
            <span className={s.crumbSep} aria-hidden="true">/</span>
            <Link href="/game" className={s.crumbLogo} aria-label="Truake Cube">
              <Image src="/game/truake-cube-logo-black.png" width={2910} height={1106} alt="Truake Cube" priority />
            </Link>
          </div>
          <div className={s.navLinks}>
            <Link href="/game">Game</Link>
            <Link href="/truake_cube">World &amp; Lore</Link>
            <Link href="/game#posters" className={s.hideMobile}>Posters</Link>
            <Link href="/game/blog">Devlog</Link>
            <a href="/game/blog/rss.xml" className={s.rssNav} aria-label="Devlog RSS feed" title="RSS Feed">
              <Rss aria-hidden size={14} /> <span>RSS</span>
            </a>
            <a className={s.social} href="https://x.com/truake" aria-label="Truake on X">
              <span>@truake</span> <ArrowUpRight aria-hidden size={15} />
            </a>
          </div>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className={s.footer}>
        <div className={s.inner}>
          <div className={s.footerLeft}>
            <Link href="/" className={s.brand} aria-label="Truake home">
              <Image src="/truake-logo-web.png" width={92} height={22} alt="Truake" />
            </Link>
            <span>Truake Studio &middot; Original work by Rock Lam &copy; {new Date().getFullYear()}</span>
          </div>
          <div className={s.footerLinks}>
            <Link href="/">Truake</Link>
            <Link href="/game">Game</Link>
            <Link href="/game/blog">Devlog</Link>
            <a href="/game/blog/rss.xml">RSS</a>
            <Link href="/diffr">Diffr</Link>
            <a href="https://x.com/truake">X / @truake</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
