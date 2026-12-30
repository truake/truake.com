"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import s from "./game.module.css";

const sectors = [
  {
    name: "Maintenance Bay", image: "maintenance",
    text: "Recover the drill and cooling pack, then fire up the vent core. Watch for flames between the crates.",
    alt: "An unarmed Ironwake chassis in a repair bay with two burning fuel drums.",
  },
  {
    name: "Ironwake Docks", image: "docks",
    text: "The first seal belongs to Survey Prism. Slip past its scan line and close in while the beam is down.",
    alt: "An orange scan line cuts across the blue floor of the docks.",
  },
  {
    name: "Slag Foundry", image: "foundry",
    text: "Parity Clamp is closing in from both sides. Make a path through the swarm before the walls meet.",
    alt: "The mech stands between two walls of red warning lights.",
  },
  {
    name: "Registry Vault", image: "vault",
    text: "Audit Grid is about to erase the marked tiles. Find a clear square, then finish the escort for the last seal.",
    alt: "A checkerboard of safe squares and marked tiles under the Audit Grid guardian.",
  },
  {
    name: "Correction Lattice", image: "lattice",
    text: "Three seals open the final gate. Correction Frame Assembly brings back the attacks you saw along the way.",
    alt: "The mech attacks the exposed core of Correction Frame Assembly.",
  },
];

export default function Expedition() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const sector = sectors[index];
  function step(by: number) {
    setIndex((index + by + sectors.length) % sectors.length);
  }

  return (
    <section className={s.expedition} aria-label="Expedition sectors" aria-roledescription="carousel">
      <div className={`${s.inner} ${s.split}`}>
        <div className={s.brief}>
          <div aria-live="polite" aria-atomic="true">
            <p className={s.label}>Sector 0{index + 1} / 05</p>
            <h2>{sector.name}</h2>
            <p className={s.copy}>{sector.text}</p>
          </div>
          <div className={s.controls}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous sector" title="Previous sector">
              <ArrowLeft aria-hidden />
            </button>
            {sectors.map(({ name }, i) => (
              <button type="button" key={name} onClick={() => setIndex(i)} aria-label={name}
                title={name} aria-pressed={i === index}>0{i + 1}</button>
            ))}
            <button type="button" onClick={() => step(1)} aria-label="Next sector" title="Next sector">
              <ArrowRight aria-hidden />
            </button>
          </div>
        </div>
        <button className={s.frame} type="button" aria-label={`Enlarge ${sector.name} screenshot`}
          title="Enlarge screenshot" onClick={() => dialog.current?.showModal()}>
          <Image key={sector.image} src={`/game/${sector.image}.png`} width={1280} height={720}
            alt={sector.alt} sizes="(max-width: 900px) 100vw, 750px" />
          <Expand aria-hidden />
        </button>
      </div>
      <dialog ref={dialog} className={s.zoom} aria-label={sector.name}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div>
          <span>{sector.name}</span>
          <button type="button" aria-label="Close screenshot" title="Close screenshot" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
        </div>
        <Image src={`/game/${sector.image}.png`} alt={sector.alt} width={1280} height={720} unoptimized />
      </dialog>
    </section>
  );
}
