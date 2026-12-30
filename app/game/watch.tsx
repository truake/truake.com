"use client";

import { Play } from "lucide-react";
import s from "./game.module.css";

export default function WatchGameplay() {
  function play() {
    const video = document.getElementById("expedition-video");
    if (video instanceof HTMLVideoElement) {
      // Keep the native player usable even when browser playback policy blocks play().
      video.focus({ preventScroll: true });
      void video.play().catch(() => {});
    }
  }

  return (
    <a className={s.watch} href="#gameplay" onClick={play}>
      <Play fill="currentColor" aria-hidden size={18} /> Watch gameplay
    </a>
  );
}
