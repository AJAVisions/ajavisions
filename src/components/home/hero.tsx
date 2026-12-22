"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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
  // The one piece of motion on the page: a widescreen frame settles into a vertical one.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setSettled(true), 500);
    return () => clearTimeout(id);
  }, []);

  return (
    <section id="top" aria-labelledby="hero-heading" data-settled={settled} className="hero">
      <div className="hero-inner container-x flex flex-col pb-10 pt-24 lg:justify-center lg:py-28">
        <h1 id="hero-heading" className="hero-title heading -ml-[0.04em]">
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

        <div className="relative z-[3] flex flex-col gap-8 pt-6 lg:max-w-[26rem] lg:pt-10">
          <p className="text-pretty">{"I'm Aidan. I film social content, ads, events and brand films across the North West."}</p>
          <Link href="/contact" className="btn self-start">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
