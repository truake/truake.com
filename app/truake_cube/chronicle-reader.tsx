"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Download, ExternalLink, FileText } from "lucide-react";
import { CHRONICLE_SECTIONS, PERCEPTION_LEVELS } from "./chronicle-data";
import s from "./truake-cube.module.css";

function PerceptionSphere() {
  return (
    <div className={s.perceptionBox}>
      <div className={s.perceptionSvgWrap}>
        <svg
          viewBox="0 0 640 270"
          className="w-full max-w-[540px] h-auto"
          role="img"
          aria-label="Six Levels of Perception: Reality, Fact, True, Fake, Lie, Ideality"
        >
          <defs>
            <linearGradient id="webPerceptionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="28%" stopColor="#e5e7e2" />
              <stop offset="52%" stopColor="#7c8284" />
              <stop offset="76%" stopColor="#1c2124" />
              <stop offset="100%" stopColor="#0a0d0f" />
            </linearGradient>
          </defs>
          <circle cx="320" cy="135" r="114" fill="url(#webPerceptionGrad)" stroke="#12181b" strokeWidth="1.2" />
          <line
            x1="64"
            y1="135"
            x2="576"
            y2="135"
            stroke="#12181b"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <g
            fontFamily="var(--font-tc-sans), system-ui, sans-serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="1.6"
            textAnchor="middle"
          >
            <text x="112" y="139" fill="#12181b">REALITY</text>
            <text x="202" y="139" fill="#12181b">FACT</text>
            <text x="278" y="139" fill="#12181b">TRUE</text>
            <text x="358" y="139" fill="#f3f5f1">FAKE</text>
            <text x="412" y="139" fill="#f3f5f1">LIE</text>
            <text x="504" y="139" fill="#12181b" stroke="#ffffff" strokeWidth="2.8" paintOrder="stroke">
              IDEALITY
            </text>
          </g>
        </svg>
      </div>
      <ul className={s.perceptionGrid}>
        {PERCEPTION_LEVELS.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            {item.meaning}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ChronicleReader() {
  const [mode, setMode] = useState<"web" | "pdf">("web");

  const scrollToChapter = (id: string) => {
    setMode("web");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div id="pdf-reader">
      <div className={s.readerToolbar}>
        <div className={s.tabGroup} role="tablist" aria-label="Chronicle reading format">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "web"}
            onClick={() => setMode("web")}
            className={`${s.tabBtn} ${mode === "web" ? s.tabBtnActive : ""}`}
          >
            <BookOpen size={14} aria-hidden /> Illustrated Web Edition
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "pdf"}
            onClick={() => setMode("pdf")}
            className={`${s.tabBtn} ${mode === "pdf" ? s.tabBtnActive : ""}`}
          >
            <FileText size={14} aria-hidden /> Online PDF Reader
          </button>
        </div>

        <div className={s.readerLinks}>
          <a href="/game/truake-cube-chronicle.pdf" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={13} aria-hidden /> Open PDF
          </a>
          <a href="/game/truake-cube-chronicle.pdf" download="Truake-Cube-World-Chronicle.pdf">
            <Download size={13} aria-hidden /> Download A4 PDF
          </a>
        </div>
      </div>

      {mode === "pdf" ? (
        <div className={s.pdfFrameWrap}>
          <iframe
            src="/game/truake-cube-chronicle.pdf#view=FitH"
            title="Truake Cube World Chronicle — Online PDF Reader"
            className={s.pdfFrame}
          />
        </div>
      ) : (
        <div className={s.chronicleLayout}>
          <aside className={s.chapterNav} aria-label="Chronicle chapters">
            <p className={s.chapterNavLabel}>Timeline · 2035–2060</p>
            <ol className={s.chapterNavList}>
              {CHRONICLE_SECTIONS.map((sec, idx) => (
                <li key={sec.title}>
                  <button
                    type="button"
                    className={s.chapterNavBtn}
                    onClick={() => scrollToChapter(`chronicle-${idx + 1}`)}
                  >
                    <span>
                      {String(idx + 1).padStart(2, "0")} &middot; {sec.era}
                    </span>
                    <strong>{sec.title}</strong>
                  </button>
                </li>
              ))}
            </ol>
          </aside>

          <div className={s.chronicleBook}>
            {CHRONICLE_SECTIONS.map((sec, idx) => (
              <article key={sec.title} id={`chronicle-${idx + 1}`} className={s.bookPage}>
                <div className={s.bookRunningHead}>
                  <span>TRUAKE&reg; ARCHIVE</span>
                  <span className={s.bookHatches} aria-hidden="true">{"////////"}</span>
                </div>
                <h3 className={s.bookChapterTitle}>{sec.title}</h3>
                <div className={s.bookEraRow}>
                  <span className={s.bookEra}>{sec.era}</span>
                  {sec.subtitle && <span className={s.bookSubtitle}>{sec.subtitle}</span>}
                </div>

                {sec.illustration && (
                  <figure className={s.novelPlate}>
                    <Image
                      src={sec.illustration.src}
                      alt={sec.illustration.caption}
                      width={1376}
                      height={768}
                      sizes="(max-width: 960px) 100vw, 760px"
                    />
                    <figcaption>
                      <strong>{sec.illustration.plate}</strong> &mdash; {sec.illustration.caption}
                    </figcaption>
                  </figure>
                )}

                {sec.entries.map((entry) => (
                  <div key={entry.date} className={s.bookEntry}>
                    <p>
                      <span className={s.entryBullet} aria-hidden="true">&#9632;</span>
                      <strong>{entry.date}</strong> &mdash; {entry.paragraphs[0]}
                    </p>
                    {entry.paragraphs.slice(1).map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                ))}

                {sec.showPerceptionDiagram && <PerceptionSphere />}

                <div className={s.bookFolio}>&mdash; {String(idx + 1).padStart(2, "0")} &mdash;</div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
