"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Format } from "@/lib/video";

const formats: { id: Format; label: string; note: string; icon: string }[] = [
  { id: "reel", label: "Reel", note: "Vertical, for Instagram, TikTok and Shorts.", icon: "h-6 w-[0.84rem]" },
  { id: "post", label: "Post", note: "Portrait, for the feed and paid ads.", icon: "h-6 w-[1.2rem]" },
  { id: "film", label: "Film", note: "Widescreen, for your website and YouTube.", icon: "h-[1.1rem] w-8" },
];

function Photo({ kind }: { kind: "frame" | "cut" }) {
  const base = kind === "cut" ? "/images/aidan-cut" : "/images/aidan";
  return (
    <div className={`hero-photo hero-photo--${kind}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${base}-1440.webp`}
        srcSet={`${base}-800.webp 800w, ${base}-1440.webp 1440w`}
        sizes="(min-width: 64rem) 58vw, 118vw"
        width={1440}
        height={2160}
        alt={kind === "cut" ? "Aidan Anderson with a cinema camera on his shoulder" : ""}
        fetchPriority="high"
      />
    </div>
  );
}

export function Hero() {
  // Opens wide, then reframes to vertical once so visitors see what the buttons do.
  const [format, setFormat] = useState<Format>("film");

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setFormat((f) => (f === "film" ? "reel" : f)), still ? 0 : 900);
    return () => clearTimeout(id);
  }, []);

  const current = formats.find((f) => f.id === format) ?? formats[0]!;

  return (
    <section id="top" aria-labelledby="hero-heading" data-format={format} className="hero">
      <div className="hero-inner container-x flex flex-col pb-14 pt-24 lg:pb-8 lg:pt-24">
        <h1 id="hero-heading" className="hero-title display -ml-[0.04em]">
          Video that
          <br />
          grows your
          <br />
          brand.
        </h1>

        <div className="hero-stage lg:contents">
          <Photo kind="frame" />
          <Photo kind="cut" />
        </div>

        <div className="relative z-[3] flex flex-col gap-8 pt-6 lg:mt-auto lg:max-w-[27rem] lg:gap-6 lg:pt-6">
          <div className="order-2 flex flex-col gap-7 lg:order-1 lg:gap-5">
            <p className="text-pretty text-lg lg:leading-normal">
              {"Hey, I'm Aidan. I film events, brands and monthly social content across the North West, then cut it for wherever your customers are watching."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">
                Start a project
              </Link>
              <Link href="/#work" className="btn btn-ghost">
                See my work
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div role="group" aria-label="See the same shot in a different shape" className="flex gap-2">
              {formats.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={f.id === format}
                  onClick={() => setFormat(f.id)}
                  className={`flex h-14 flex-1 cursor-pointer items-center justify-center gap-3 px-3 font-semibold transition-colors lg:flex-none lg:px-5 ${
                    f.id === format ? "bg-white text-black" : "text-white hover:bg-white/15"
                  }`}
                >
                  <span aria-hidden className={`block border-2 border-current ${f.icon}`} />
                  {f.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-3 text-base text-muted lg:mt-2">
              {current.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
