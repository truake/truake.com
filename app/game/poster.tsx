"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Expand, X } from "lucide-react";
import s from "./game.module.css";

export const POSTER_ARCHIVE = [
  {
    name: "Last Train",
    edition: "Theatrical A3 · JP",
    file: "/game/last-train.jpg",
    width: 1055,
    height: 1492,
    alt: "Oliver stands on the tracks under the shadow of his father Alistair. The sunset is reflected in his glasses.",
  },
  {
    name: "Inheritance",
    edition: "Ensemble Plate · 00",
    file: "/game/inheritance.png",
    width: 1024,
    height: 1536,
    alt: "Oliver faces his father Alistair across TC-00, surrounded by Eleanor, Emily, Rowan, Niko and Mara.",
  },
  {
    name: "The Boundary",
    edition: "Theatrical A3 · EN",
    file: "/game/the-boundary.jpg",
    width: 1055,
    height: 1492,
    alt: "Oliver stands on the harbor line under a deep night sky while Alistair watches from above.",
  },
  {
    name: "Fault Line",
    edition: "Key Visual · 01",
    file: "/game/fault-line-poster.jpg",
    width: 1024,
    height: 1536,
    alt: "Blueprint-ink key visual of Oliver and Alistair divided by a vermilion fault line above Ironwake.",
  },
  {
    name: "Emily Haruka Whitcomb",
    edition: "Character Sheet · 03",
    file: "/game/emily-poster.jpg",
    width: 1024,
    height: 1536,
    alt: "Character poster of Emily Haruka Whitcomb alongside TC-00 and an Ironwake blueprint silhouette.",
  },
];

export default function Poster() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [index, setIndex] = useState(0);
  const { name, file, width, height, alt } = POSTER_ARCHIVE[index];
  const step = (by: number) => setIndex((n) => (n + by + POSTER_ARCHIVE.length) % POSTER_ARCHIVE.length);

  return (
    <>
      <button
        type="button"
        className={s.posterLink}
        title="View the full poster"
        aria-label="View the full poster"
        aria-haspopup="dialog"
        onClick={() => {
          setLoaded(true);
          dialog.current?.showModal();
        }}
      >
        <Expand aria-hidden />
      </button>
      <dialog
        className={s.posterView}
        ref={dialog}
        aria-label="Truake Cube poster"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <header>
          <span aria-live="polite">{name}</span>
          <button type="button" onClick={() => step(-1)} aria-label="Previous poster" title="Previous poster">
            <ChevronLeft aria-hidden size={20} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next poster" title="Next poster">
            <ChevronRight aria-hidden size={20} />
          </button>
          <a href={file} download={`Truake-Cube-${file.split("/").pop()}`} aria-label="Download poster" title="Download poster">
            <Download aria-hidden size={20} />
          </a>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close poster" title="Close poster">
            <X aria-hidden size={22} />
          </button>
        </header>
        {loaded && <Image src={file} width={width} height={height} alt={alt} unoptimized />}
      </dialog>
    </>
  );
}

export function PosterDossier() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const current = POSTER_ARCHIVE[active];
  const step = (by: number) => setActive((n) => (n + by + POSTER_ARCHIVE.length) % POSTER_ARCHIVE.length);

  return (
    <section id="posters" className={s.dossierSection} aria-labelledby="posters-heading">
      <div className={s.inner}>
        <div className={s.doubleHeader}>
          <div>
            <p className={s.kickerLine}>Print &amp; Key Art Archive</p>
            <h2 id="posters-heading">Theatrical &amp; Character Plates</h2>
          </div>
          <p className={s.dossierNote}>
            A3 print editions &amp; character sheets &middot; Click any plate to inspect or download
          </p>
        </div>

        <div className={s.posterGrid}>
          {POSTER_ARCHIVE.map((item, idx) => (
            <button
              key={item.file}
              type="button"
              className={s.posterCard}
              onClick={() => {
                setActive(idx);
                dialog.current?.showModal();
              }}
              aria-label={`Inspect ${item.name} poster`}
            >
              <div className={s.posterThumbWrap}>
                <Image
                  src={item.file}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
                />
              </div>
              <div className={s.posterMeta}>
                <span className={s.posterEdition}>{item.edition}</span>
                <strong>{item.name}</strong>
              </div>
            </button>
          ))}
        </div>
      </div>

      <dialog
        className={s.posterView}
        ref={dialog}
        aria-label={`${current.name} full poster`}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <header>
          <span aria-live="polite">
            {current.name} &middot; <small>{current.edition}</small>
          </span>
          <button type="button" onClick={() => step(-1)} aria-label="Previous plate" title="Previous plate">
            <ChevronLeft aria-hidden size={20} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next plate" title="Next plate">
            <ChevronRight aria-hidden size={20} />
          </button>
          <a
            href={current.file}
            download={`Truake-Cube-${current.file.split("/").pop()}`}
            aria-label="Download plate"
            title="Download plate"
          >
            <Download aria-hidden size={20} />
          </a>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close plate" title="Close plate">
            <X aria-hidden size={22} />
          </button>
        </header>
        <Image src={current.file} width={current.width} height={current.height} alt={current.alt} unoptimized />
      </dialog>
    </section>
  );
}
