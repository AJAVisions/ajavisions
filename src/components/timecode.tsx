"use client";

import { useEffect, useRef } from "react";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");

export function Timecode({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const totalFrames = Math.floor(((now - start) / 1000) * FPS);
      const f = totalFrames % FPS;
      const s = Math.floor(totalFrames / FPS) % 60;
      const m = Math.floor(totalFrames / FPS / 60) % 60;
      const h = Math.floor(totalFrames / FPS / 3600);
      if (ref.current) ref.current.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span ref={ref} className={`font-mono tabular-nums ${className ?? ""}`} aria-hidden>
      00:00:00:00
    </span>
  );
}
