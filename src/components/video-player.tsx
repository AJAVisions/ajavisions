"use client";

import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

const pad = (n: number) => String(n).padStart(2, "0");

function formatTimecode(frames: number) {
  const s = Math.floor(frames / 25);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % 25)}`;
}

// Writes to the DOM directly so a 25fps counter never triggers React re-renders.
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let lastFrame = -1;
    let raf = 0;
    const tick = (now: number) => {
      const frame = Math.floor(((now - start) / 1000) * 25);
      if (frame !== lastFrame && ref.current) {
        lastFrame = frame;
        ref.current.textContent = formatTimecode(frame);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span ref={ref} className="tabular-nums">
      {formatTimecode(0)}
    </span>
  );
}

function CropMarks() {
  const base = "absolute size-4 border-foreground/50";
  return (
    <>
      <span className={`${base} left-4 top-4 border-l border-t`} />
      <span className={`${base} right-4 top-4 border-r border-t`} />
      <span className={`${base} bottom-4 left-4 border-b border-l`} />
      <span className={`${base} bottom-4 right-4 border-b border-r`} />
    </>
  );
}

export function VideoPlayer({
  title,
  label,
  url,
  poster,
}: {
  title: string;
  label?: string;
  url?: string;
  poster?: string;
}) {
  if (url && isFile(url)) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-surface">
        <video
          src={url}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        >
          <track kind="captions" />
        </video>
      </div>
    );
  }

  if (url) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-surface">
        <iframe
          src={url}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} — video coming soon`}
      className="group relative aspect-video w-full overflow-hidden rounded-md border border-line bg-surface"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[size:12px_12px] transition-transform duration-[2000ms] ease-out group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0a0a0a_85%)]" />
      <div aria-hidden className="absolute inset-y-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <CropMarks />
        <div className="label-mono absolute left-7 right-7 top-6 flex items-center gap-2 truncate text-foreground/80 sm:left-10 sm:top-9">
          <span className="size-1.5 shrink-0 rounded-full bg-red-500 animate-blink" />
          REC
          <span className="truncate text-muted">— {label ?? title}</span>
        </div>
        <div className="label-mono absolute bottom-6 right-7 text-foreground/80 sm:bottom-9 sm:right-10">
          <Timecode />
        </div>
        <div className="label-mono absolute bottom-6 left-7 sm:bottom-9 sm:left-10">
          <span className="sm:hidden">Coming soon</span>
          <span className="hidden sm:inline">16:9 — 4K</span>
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-full border border-foreground/30 bg-black/40 backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background sm:size-16 md:size-20">
          <Play className="size-5 translate-x-0.5 fill-current md:size-6" aria-hidden />
        </span>
        <span className="label-mono hidden sm:block">Video coming soon</span>
      </div>
    </div>
  );
}
