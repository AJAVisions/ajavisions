"use client";

import { useEffect, useRef } from "react";

/**
 * A short silent preview. "view" plays while it is on screen. "hover" plays while the pointer is over
 * the surrounding [data-card], and falls back to "view" on touch screens.
 */
export function LoopVideo({ slug, trigger = "view", eager = false }: { slug: string; trigger?: "view" | "hover"; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    const play = () => video.play().catch(() => {});
    const card = video.closest<HTMLElement>("[data-card]");

    if (trigger === "hover" && card && window.matchMedia("(hover: hover)").matches) {
      const stop = () => video.pause();
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focusin", play);
      card.addEventListener("focusout", stop);
      return () => {
        card.removeEventListener("pointerenter", play);
        card.removeEventListener("pointerleave", stop);
        card.removeEventListener("focusin", play);
        card.removeEventListener("focusout", stop);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
        else video.pause();
      },
      { threshold: trigger === "hover" ? 0.6 : 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [trigger]);

  return (
    <video
      ref={ref}
      src={`/work/${slug}-loop.mp4`}
      poster={`/work/${slug}.webp`}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden
      tabIndex={-1}
      className="absolute inset-0 size-full object-cover"
    />
  );
}
