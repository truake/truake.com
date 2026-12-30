"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

const PLATES = [
  {
    id: "01",
    label: "Last Train",
    note: "Theatrical Poster · Daylight Edition",
    src: "/game/last-train-en.jpg",
    width: 1055,
    height: 1492,
    alt: "Truake Cube — Last Train theatrical poster featuring Oliver on the railway beneath Alistair's reflection.",
  },
  {
    id: "02",
    label: "The Boundary",
    note: "Theatrical Poster · Night Edition",
    src: "/game/the-boundary.jpg",
    width: 1055,
    height: 1492,
    alt: "Truake Cube — The Boundary theatrical poster under a midnight sky with TC-00 and the harbor cast.",
  },
  {
    id: "03",
    label: "Inheritance",
    note: "Key Visual · Ensemble Plate",
    src: "/game/inheritance.png",
    width: 1024,
    height: 1536,
    alt: "Truake Cube — Inheritance key visual with Oliver and Alistair facing each other across TC-00.",
  },
];

export default function HomePosterStage() {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const plate = PLATES[index];

  return (
    <div className="flex flex-col items-center lg:items-end">
      {/* Mounted exhibition frame */}
      <div
        className="relative w-full max-w-[430px]"
        style={{
          backgroundColor: "#F8F7F2",
          padding: "16px 16px 20px",
          border: "1px solid rgba(34, 31, 27, 0.16)",
          boxShadow: "0 28px 64px rgba(34, 31, 27, 0.08)",
        }}
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`Inspect ${plate.label} poster in full resolution`}
          className="group relative block w-full overflow-hidden text-left cursor-pointer"
          style={{ border: "1px solid rgba(34, 31, 27, 0.1)", backgroundColor: "#0B2149" }}
        >
          <Image
            key={plate.src}
            src={plate.src}
            alt={plate.alt}
            width={plate.width}
            height={plate.height}
            priority
            sizes="(max-width: 1024px) 90vw, 400px"
            className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span
            className="absolute right-3 bottom-3 inline-grid place-items-center w-9 h-9 transition-colors"
            style={{
              backgroundColor: "rgba(11, 33, 73, 0.88)",
              color: "#F8F7F2",
              border: "1px solid rgba(248, 247, 242, 0.35)",
            }}
          >
            <Expand size={15} aria-hidden />
          </span>
        </button>

        {/* Museum placard line inside mat board */}
        <div className="mt-3.5 flex items-baseline justify-between gap-4 px-0.5">
          <span
            className="text-[11px] tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.56)" }}
          >
            Plate {plate.id} &middot; {plate.label}
          </span>
          <span
            className="text-[11px]"
            style={{ fontFamily: "var(--font-home-mono), monospace", color: "rgba(34, 31, 27, 0.42)" }}
          >
            {plate.note}
          </span>
        </div>
      </div>

      {/* Tactile edition selector */}
      <div
        className="mt-4 flex items-center gap-1.5 w-full max-w-[430px] justify-between"
        role="tablist"
        aria-label="Select poster edition"
      >
        {PLATES.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIndex(i)}
              className="flex-1 py-2 px-2.5 text-left transition-colors cursor-pointer"
              style={{
                borderTop: active ? "2px solid #0B2149" : "1px solid rgba(34, 31, 27, 0.16)",
                color: active ? "#1E1B18" : "rgba(34, 31, 27, 0.45)",
                fontFamily: "var(--font-home-mono), monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <span style={{ color: active ? "#C93B10" : "inherit" }}>{item.id}</span>{" "}
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Full-resolution poster dialog */}
      <dialog
        ref={dialogRef}
        aria-label={`${plate.label} theatrical poster`}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        style={{
          margin: "auto",
          width: "min(94vw, 66svh)",
          maxHeight: "96svh",
          backgroundColor: "#0B2149",
          color: "#F8F7F2",
          border: "1px solid rgba(255,255,255,0.2)",
          padding: 0,
        }}
      >
        <div
          className="flex items-center justify-between px-4 h-11"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.14)" }}
        >
          <span
            className="text-xs tracking-[0.12em] uppercase"
            style={{ fontFamily: "var(--font-home-mono), monospace" }}
          >
            {plate.label} &middot; {plate.note}
          </span>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close poster preview"
            className="w-9 h-9 grid place-items-center cursor-pointer text-white/80 hover:text-white"
          >
            <X size={18} aria-hidden />
          </button>
        </div>
        <Image
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          unoptimized
          className="block w-full h-auto max-h-[calc(96svh-44px)] object-contain"
        />
      </dialog>
    </div>
  );
}
