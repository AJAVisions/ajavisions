"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { showWash, useWash } from "@/lib/wash";
import { pieces } from "@/lib/work";

/**
 * The page background: soft, blurred colour taken from one of the videos, fading from one to the next.
 * It is fixed behind everything, so the page scrolls over it.
 *
 * On the home page ("page") it has two looks. Beside the videos it is the soft blur of the video in the
 * middle, under a slate veil. Below the videos it is a darker, muted glow of the same colours ("deep"),
 * which changes gently from section to section and keeps text readable.
 *
 * The other pages ("calm") have one quiet background of their own, so the words and the form stand out.
 *
 * The images come from scripts/wash.py.
 */
function Wash({ tone }: { tone: "page" | "calm" }) {
  const on = useWash();
  // Only the colour that is showing is fetched straight away. The rest wait until the page has finished
  // loading, so they never hold up the first screen.
  const loaded = useSyncExternalStore(whenLoaded, () => document.readyState === "complete", () => false);
  if (tone === "calm") return <div className="wash" data-tone={tone} aria-hidden />;
  const image = (i: number, file: string) => (loaded || i === on ? { backgroundImage: `url(/work/${file}.webp)` } : undefined);
  return (
    <div className="wash" data-tone={tone} aria-hidden>
      {pieces.map((p, i) => (
        <div key={p.slug} className="wash-soft" data-on={i === on ? "" : undefined} style={image(i, `${p.slug}-blur`)} />
      ))}
      <i />
      {pieces.map((p, i) => (
        <div key={p.slug} className="wash-deep" data-on={i === on ? "" : undefined} style={image(i, `${p.slug}-deep`)} />
      ))}
    </div>
  );
}

function whenLoaded(done: () => void) {
  window.addEventListener("load", done);
  return () => window.removeEventListener("load", done);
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
