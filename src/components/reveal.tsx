"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/** Anything marked data-reveal eases into place the first time it scrolls into view. */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const waiting = document.querySelectorAll("[data-reveal]:not([data-shown])");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      waiting.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          watch.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    waiting.forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [pathname]);

  return null;
}
