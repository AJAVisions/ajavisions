"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";

const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

function Timecode() {
  const [frames, setFrames] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFrames((f) => f + 1), 1000 / 25);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const ff = frames % 25;
  const s = Math.floor(frames / 25);
  return (
    <span className="tabular-nums">
      {pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}:{pad(ff)}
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
        <div className="label-mono absolute left-10 top-9 flex items-center gap-2 text-foreground/80">
          <span className="size-1.5 rounded-full bg-red-500 animate-blink" />
          REC
          <span className="text-muted">— {label ?? title}</span>
        </div>
        <div className="label-mono absolute bottom-9 right-10 text-foreground/80">
          <Timecode />
        </div>
        <div className="label-mono absolute bottom-9 left-10 hidden sm:block">16:9 — 4K</div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="flex size-16 items-center justify-center rounded-full border border-foreground/30 bg-black/40 backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background md:size-20">
          <Play className="size-5 translate-x-0.5 fill-current md:size-6" aria-hidden />
        </span>
        <span className="label-mono">Video coming soon</span>
      </div>
    </div>
  );
}
