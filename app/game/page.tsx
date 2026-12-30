import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import Expedition from "./expedition";
import { gameMetadata } from "./metadata";
import Poster, { PosterDossier } from "./poster";
import PostList from "./post-list";
import WatchGameplay from "./watch";
import s from "./game.module.css";

export const metadata = gameMetadata(
  "/game",
  "Truake Cube",
  "A top-down mech roguelite for Windows. Build a new machine each run, evolve its weapons and keep the battery. Watch gameplay and follow development.",
);

export default function Game() {
  return (
    <>
      <section className={s.hero} aria-labelledby="title">
        <Image
          className={s.keyArt}
          src="/game/fault-line.webp"
          alt="Oliver and Alistair face each other across TC-00."
          fill
          unoptimized
          fetchPriority="high"
          loading="eager"
        />
        <div className={s.inner}>
          <p className={s.label}>
            In development <span>/</span> Windows PC <span>/</span> Playtest 0.5.18
          </p>
          <h1 className={s.wordmark} id="title">
            <picture>
              <source media="(max-width: 720px), (max-height: 650px)" srcSet="/game/wordmark-terminal.svg" />
              <Image src="/game/arcade-cut.svg" alt="Truake Cube" width={1600} height={720} unoptimized loading="eager" />
            </picture>
          </h1>
          <p className={s.tagline}>The mech resets. The battery remembers.</p>
          <p className={s.summary}>
            A top-down mech roguelite. Evolve your weapons, defeat three guardians and open the final gate.
          </p>
          <div className={s.actions}>
            <WatchGameplay />
            <Link href="/game/blog">
              Read devlog <ArrowRight aria-hidden size={17} />
            </Link>
          </div>
        </div>
        <Poster />
      </section>

      <div className={s.cinemaBand}>
        <section id="gameplay" className={`${s.inner} ${s.footage}`}>
          <div className={s.row}>
            <h2>Inside an expedition</h2>
            <span className={s.label}>
              00:57 <span>/</span> v0.5.3
            </span>
          </div>
          <video
            id="expedition-video"
            controls
            preload="none"
            playsInline
            width={1280}
            height={720}
            poster="/game/docks.png"
            aria-label="Truake Cube gameplay highlights"
            aria-describedby="footage-description"
          >
            <source src="/game/expedition.mp4" type="video/mp4" />
            <track kind="captions" src="/game/expedition.vtt" srcLang="en" label="English" />
            <a href="/game/expedition.mp4">Watch the gameplay recording</a>
          </video>
          <p className={s.caption} id="footage-description">
            Ironwake fights through the swarm, upgrades its modules and takes on the guardians. Three seals unlock the final fight. In-game sound, no narration.
          </p>
        </section>

        <Expedition />
      </div>

      <PosterDossier />

      <section id="devlog" className={`${s.inner} ${s.latest}`} aria-labelledby="devlog-heading">
        <div className={s.doubleHeader}>
          <div>
            <p className={s.kickerLine}>Workshop Dispatches &middot; Truake Studio</p>
            <h2 id="devlog-heading">Development log</h2>
          </div>
          <div className={s.headerActions}>
            <a className={s.more} href="/game/blog/rss.xml">
              <Rss aria-hidden size={15} /> RSS
            </a>
            <Link className={s.more} href="/game/blog">
              All posts <ArrowRight aria-hidden size={17} />
            </Link>
          </div>
        </div>
        <PostList mode="front" />
      </section>
    </>
  );
}
