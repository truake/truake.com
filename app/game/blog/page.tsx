import Link from "next/link";
import { ArrowLeft, Rss } from "lucide-react";
import { gameMetadata } from "../metadata";
import PostList from "../post-list";
import s from "../game.module.css";

export const metadata = gameMetadata(
  "/game/blog",
  "Truake Cube Devlog",
  "Development notes from the Truake Cube workshop. Follow the playtest, from battery progression to boss fights.",
  "devlog",
);

export default function GameBlog() {
  return (
    <>
      <header className={s.blogMasthead}>
        <div className={s.inner}>
          <div className={s.mastheadTopRow}>
            <Link className={s.back} href="/game">
              <ArrowLeft aria-hidden size={16} /> Truake Cube
            </Link>
            <a className={s.more} href="/game/blog/rss.xml">
              <Rss aria-hidden size={15} /> RSS
            </a>
          </div>
          <p className={s.mastheadEyebrow}>
            <span className={s.mastheadRule} aria-hidden="true" />
            Truake Studio &middot; Workshop Log
            <span className={s.mastheadRule} aria-hidden="true" />
          </p>
          <h1>Development log</h1>
          <p className={s.mastheadSubtitle}>
            Playtest notes, combat timings, and world architecture.
          </p>
          <p className={s.mastheadDeck}>
            Every system, frame timing, and story junction verified in the Windows expedition build before it reaches the page.
          </p>
        </div>
      </header>

      <PostList mode="broadsheet" />
    </>
  );
}
