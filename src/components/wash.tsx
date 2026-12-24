"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { showWash, useWash } from "@/lib/wash";
import { pieces } from "@/lib/work";

/**
 * The page background: soft, blurred colour taken from one of the videos, fading from one to the next.
 * It is fixed behind everything, so the page scrolls over it.
 *
 * It has two looks. Beside the videos it is the soft blur of the video in the middle, under a slate veil.
 * Below the videos, and on the other pages, it is a richer, darker version of the same colours ("deep"),
 * which changes from section to section and keeps text readable. The images come from scripts/wash.py.
 *
 * tone "page" switches from the first look to the second once the videos are passed. "calm" is always the second.
 */
function Wash({ tone }: { tone: "page" | "calm" }) {
  const on = useWash();
  return (
    <div className="wash" data-tone={tone} aria-hidden>
      {pieces.map((p, i) => (
        <div key={p.slug} className="wash-soft" data-on={i === on ? "" : undefined} style={{ backgroundImage: `url(/work/${p.slug}-blur.webp)` }} />
      ))}
      <i />
      {pieces.map((p, i) => (
        <div key={p.slug} className="wash-deep" data-on={i === on ? "" : undefined} style={{ backgroundImage: `url(/work/${p.slug}-deep.webp)` }} />
      ))}
    </div>
  );
}

/** The background behind the whole site. */
export function PageWash() {
  return <Wash tone={usePathname() === "/" ? "page" : "calm"} />;
}

/**
 * Below the videos, each section names the video whose colours it uses with data-wash="0" to "3".
 * Whichever section is across the middle of the screen sets the background.
 */
export function WashBySection() {
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) showWash(Number((entry.target as HTMLElement).dataset.wash));
      },
      { rootMargin: "-49% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-wash]").forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);
  return null;
}
