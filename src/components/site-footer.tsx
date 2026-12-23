"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, onScrollFrame, prefersReducedMotion, smooth } from "@/lib/scroll";
import { contactLinks, tradingLine } from "@/lib/site";
import { track } from "@/lib/track";
import { ringFrames } from "@/lib/work";

/** The 3D ring is for computers with a mouse and a wide window. Everything else keeps the flat stills. */
const RING_SCREEN = "(width >= 64rem) and (hover: hover) and (pointer: fine)";

/** False on devices that look too modest for 3D, or that have asked for less motion or less data. */
function deviceSuitsRing() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    !prefersReducedMotion() &&
    (device.hardwareConcurrency ?? 4) >= 4 &&
    (device.deviceMemory ?? 4) >= 4 &&
    !device.connection?.saveData
  );
}

function Credits({ className }: { className: string }) {
  const links = [
    ...contactLinks().map((l) => ({ label: l.label, href: l.href, external: true })),
    { label: "Privacy", href: "/privacy", external: false },
    { label: "Terms", href: "/terms", external: false },
    { label: "Cookies", href: "/cookies", external: false },
  ];
  return (
    <div className={`container-x flex flex-col gap-3 py-8 lg:flex-row lg:items-center lg:justify-between ${className}`}>
      <p>
        © {new Date().getFullYear()} {tradingLine()}.
      </p>
      <ul className="-mx-3 flex flex-wrap">
        {links.map((l) => (
          <li key={l.label}>
            {l.external ? (
              <a href={l.href} className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The last scene: an amber panel that grows to fill the screen as you reach the end of the page. */
function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--grow", "1");
      return;
    }
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      const grow = smooth(clamp((vh - el.getBoundingClientRect().top) / (vh * 0.85)));
      el.style.setProperty("--grow", grow.toFixed(4));
      el.dataset.header = grow > 0.98 ? "light" : "";
    });
  }, []);

  // On a capable computer, swap the flat stills for the 3D ring. Its code (and three.js) is only
  // fetched as the panel comes near, and the stills stay in place until the ring has drawn itself.
  useEffect(() => {
    const el = ref.current;
    const fan = fanRef.current;
    const canvas = canvasRef.current;
    if (!el || !fan || !canvas || !deviceSuitsRing()) return;

    const screen = window.matchMedia(RING_SCREEN);
    let ring: { stop: () => void } | undefined;
    let state: "idle" | "loading" | "on" | "off" = "idle";
    let gone = false;
    const given = { up: false };

    const backToStills = () => {
      ring?.stop();
      ring = undefined;
      delete fan.dataset.ring;
    };
    const start = async () => {
      state = "loading";
      try {
        const { startRing } = await import("@/components/home/closing-ring");
        if (gone || !screen.matches) return void (state = "idle");
        const started = await startRing({
          canvas,
          stage: fan,
          panel: el,
          text: textRef.current,
          frames: ringFrames.map((slug) => `/work/${slug}-ring.webp`),
          onReady: () => (fan.dataset.ring = "on"),
          onGiveUp: () => {
            given.up = true;
            state = "off";
            backToStills();
          },
        });
        if (given.up) return;
        ring = started;
        state = "on";
        // The page was left, or the window narrowed, while the ring was loading.
        if (gone || !screen.matches) {
          backToStills();
          state = "idle";
        }
      } catch {
        // No 3D on this browser, or a frame failed to load: the stills simply stay.
        state = "off";
        backToStills();
      }
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && state === "idle" && screen.matches) start();
      },
      { rootMargin: "150% 0px" },
    );
    near.observe(el);

    const onScreenChange = () => {
      if (!screen.matches) {
        backToStills();
        if (state === "on") state = "idle";
      } else {
        // Ask again whether the panel is near, now that the window is wide enough.
        near.unobserve(el);
        near.observe(el);
      }
    };
    screen.addEventListener("change", onScreenChange);

    return () => {
      gone = true;
      near.disconnect();
      screen.removeEventListener("change", onScreenChange);
      backToStills();
    };
  }, []);

  return (
    <div ref={ref} className="closing">
      <div className="closing-panel">
        <div className="container-x closing-body">
          <div ref={textRef} className="closing-text">
            <h2 className="heading heading-1">Got an idea?</h2>
            <p className="max-w-md text-pretty text-lg">{"Even a rough one is fine. Tell me about it and I'll reply within a day."}</p>
            <Link href="/contact" onClick={() => track("cta_clicked", { where: "ending" })} className="btn btn-ink mt-2">
              Start a project
            </Link>
          </div>
          {/* Three stills that start as one pile and spread out like a hand of cards. Swap the files in /public/images to change them. */}
          <div ref={fanRef} className="closing-fan" aria-hidden>
            {[1, 2, 3].map((n, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`/images/ending-${n}.webp`} alt="" loading="lazy" style={{ "--side": i - 1, zIndex: i === 1 ? 2 : 1 } as CSSProperties} />
            ))}
            {/* On computers a slowly turning 3D ring of frames from the videos replaces the stills (closing-ring.ts). */}
            <canvas ref={canvasRef} className="closing-ring" />
          </div>
        </div>
        <Credits className="text-ink" />
      </div>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer>
      {["/contact", "/privacy", "/terms", "/cookies"].includes(pathname) ? (
        <div className="border-t border-line">
          <Credits className="text-muted" />
        </div>
      ) : (
        <Closing key={pathname} />
      )}
    </footer>
  );
}
