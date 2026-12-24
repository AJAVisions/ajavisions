"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/scroll";
import { categories } from "@/lib/work";

/** The form on the contact page uses these names for its options, and each row previews one clip of that type. */
const rows: Record<string, { option: string; clip: string }> = {
  "Ad creative": { option: "Ad creative", clip: "beauty" },
  "Social media": { option: "Social media", clip: "fba-charlotte" },
  "Social media interviews": { option: "Interviews", clip: "interview" },
  "Branded content": { option: "Branded content", clip: "babyliss" },
};

/** What you can book, as one row per type of work. Each one opens the contact form with that type already picked. */
export function Services() {
  const list = useRef<HTMLUListElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  // On a wide screen, a small clip of that type of work rides up and down beside the rows as you point at them.
  useEffect(() => {
    const ul = list.current;
    const box = preview.current;
    if (!ul || !box) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (width >= 80rem)").matches || prefersReducedMotion()) return;
    const videos = [...box.querySelectorAll("video")];
    let y = 0;
    let toY = 0;
    let frame = 0;
    let active = -1;

    const tick = () => {
      y += (toY - y) * 0.14;
      box.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      frame = active >= 0 || Math.abs(toY - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const show = (i: number) => {
      if (i === active) return;
      if (active < 0 && i >= 0) y = toY;
      active = i;
      box.dataset.on = String(i >= 0);
      videos.forEach((video, k) => {
        video.dataset.on = String(k === i);
        if (k === i) video.play().catch(() => {});
        else video.pause();
      });
    };
    const move = (e: PointerEvent) => {
      toY = e.clientY - ul.getBoundingClientRect().top;
      const row = (e.target as Element).closest<HTMLElement>("[data-row]");
      show(row ? Number(row.dataset.row) : -1);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => show(-1);

    ul.addEventListener("pointermove", move);
    ul.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", leave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ul.removeEventListener("pointermove", move);
      ul.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", leave);
    };
  }, []);

  return (
    <section id="services" aria-labelledby="services-heading" data-wash="0" className="container-x section">
      <h2 id="services-heading" className="heading heading-2" data-reveal>
        What I can make for you
      </h2>
      <ul ref={list} className="services">
        {categories.map((c, i) => (
          <li key={c.name} data-reveal style={{ "--d": i + 1 } as CSSProperties}>
            <Link href={`/contact?service=${encodeURIComponent(rows[c.name]?.option ?? "")}`} data-row={i} className="service">
              <h3 className="heading service-name">{c.name}</h3>
              <p className="text-pretty text-lg text-muted">{c.text}</p>
              <span className="service-ask">
                Get a quote<span className="sr-only"> for {c.name.toLowerCase()}</span>
              </span>
            </Link>
          </li>
        ))}
        <li aria-hidden className="service-preview-slot">
          <div ref={preview} className="service-preview" data-on="false">
            {categories.map((c) => (
              <video key={c.name} src={`/work/${rows[c.name]?.clip}-loop.mp4`} poster={`/work/${rows[c.name]?.clip}.webp`} muted loop playsInline preload="none" tabIndex={-1} />
            ))}
          </div>
        </li>
      </ul>
    </section>
  );
}
