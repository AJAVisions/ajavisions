"use client";

import { usePathname } from "next/navigation";
import { useWash } from "@/lib/wash";
import { pieces } from "@/lib/work";

/**
 * The page background: soft, blurred colour taken from whichever video is showing, fading from one to the next.
 * It stays still while the page scrolls over it.
 *
 * The same layer is also placed inside the about sheet and the closing panel. Those two slide over other things,
 * so each carries its own copy, cut to its shape, which lines up exactly with the one behind the page.
 *
 * tone: "page" is full colour beside the videos and calms down once they are passed. "calm" is always the
 * quieter version, for long text. "warm" is the brightest, for the closing panel.
 * show: fixes the colour to one video instead of following the strip.
 */
export function Wash({ tone, show }: { tone: "page" | "calm" | "warm"; show?: number }) {
  const following = useWash();
  const on = show ?? following;
  return (
    <div className="wash" data-tone={tone} aria-hidden>
      {pieces.map((p, i) => (
        <div key={p.slug} data-on={i === on ? "" : undefined} style={{ backgroundImage: `url(/work/${p.slug}-blur.webp)` }} />
      ))}
    </div>
  );
}

/** The copy behind the whole site. Full colour on the home page, calm on the pages that are mostly text. */
export function PageWash() {
  return <Wash tone={usePathname() === "/" ? "page" : "calm"} />;
}
