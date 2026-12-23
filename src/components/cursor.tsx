"use client";

import { useEffect, useRef } from "react";

/** A small label that trails the pointer over anything marked with data-cursor, such as "Play" on a clip. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const label = el.firstElementChild as HTMLElement;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let frame = 0;
    let shown = false;

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = shown || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      const next = Boolean(target);
      if (target) label.textContent = target.dataset.cursor ?? "";
      if (next && !shown) {
        x = tx;
        y = ty;
      }
      shown = next;
      el.dataset.on = String(shown);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const hide = () => {
      shown = false;
      el.dataset.on = "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" data-on="false" aria-hidden>
      <span />
    </div>
  );
}
