"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/lib/scroll";
import { track } from "@/lib/track";

/**
 * On phones, a "Start a project" button that stays within thumb reach once you are past the videos.
 * It steps aside at the end of the page, where the closing panel has its own button.
 */
export function StickyCta() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      const showcase = document.querySelector(".showcase")?.getBoundingClientRect();
      const closing = document.querySelector(".closing")?.getBoundingClientRect();
      const past = showcase ? showcase.bottom < vh * 0.9 : window.scrollY > vh * 0.6;
      const ending = closing ? closing.top < vh * 0.85 : false;
      const on = past && !ending;
      el.dataset.on = String(on);
      el.inert = !on;
    });
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <aside ref={ref} aria-label="Quick link to the contact page" className="sticky-cta" data-on="false" inert>
      <Link href="/contact" onClick={() => track("cta_clicked", { where: "sticky button" })} className="btn w-full shadow-[0_12px_30px_-10px_rgb(0_0_0/0.7)]">
        Start a project
      </Link>
    </aside>
  );
}
