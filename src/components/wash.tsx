"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { showWash, useWash } from "@/lib/wash";

/**
 * The page background: soft glows of the site's palette (forest green, sage, burnt orange and amber) over a
 * green-black base, fading from one to the next. It is fixed behind everything, so the page scrolls over it.
 *
 * On the home page ("page") there is one background for each video in the strip, the first of which is also
 * the first screen, and below the videos one for each text section.
 *
 * The other pages ("calm") have one quiet green background, so the words and the form stand out.
 *
 * The images come from scripts/wash.py, which also holds the palette.
 */
/** Beside the videos, in the order of the strip. */
const strip = ["strip-1", "strip-2", "strip-3", "strip-4"];
/** Below the videos. A section picks one with data-wash="0" to "3". */
const sections = ["services", "process", "reviews", "about"];

function Wash({ tone }: { tone: "page" | "calm" }) {
  const on = useWash();
  // Only the colour that is showing is fetched straight away. The rest wait until the page has finished
  // loading, so they never hold up the first screen.
  const loaded = useSyncExternalStore(whenLoaded, () => document.readyState === "complete", () => false);
  if (tone === "calm") return <div className="wash" data-tone={tone} aria-hidden />;
  const image = (i: number, file: string) => (loaded || i === on ? { backgroundImage: `url(/images/wash/${file}.webp)` } : undefined);
  return (
    <div className="wash" data-tone={tone} aria-hidden>
      {strip.map((file, i) => (
        <div key={file} className="wash-strip" data-on={i === on ? "" : undefined} style={image(i, file)} />
      ))}
      {sections.map((file, i) => (
        <div key={file} className="wash-section" data-on={i === on ? "" : undefined} style={image(i, file)} />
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
 * Below the videos, each section names its background with data-wash="0" to "3" (see `sections` above).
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
