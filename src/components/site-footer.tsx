"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { clamp, onScrollFrame, prefersReducedMotion, smooth } from "@/lib/scroll";
import { contactLinks, site } from "@/lib/site";

function Credits({ className }: { className: string }) {
  const links = contactLinks();
  return (
    <div className={`container-x flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <p>
        © {new Date().getFullYear()} {site.name}. Based in {site.coverage.base}.
      </p>
      <ul className="-mx-3 flex flex-wrap">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The last scene: an amber panel that grows to fill the screen as you reach the end of the page. */
function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--grow", "1");
      return;
    }
    // The clip only plays while the panel is on screen.
    const video = clip.current;
    const watch = new IntersectionObserver(([entry]) => {
      if (!video) return;
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    watch.observe(el);
    const stop = onScrollFrame(() => {
      const vh = window.innerHeight;
      const grow = smooth(clamp((vh - el.getBoundingClientRect().top) / (vh * 0.85)));
      el.style.setProperty("--grow", grow.toFixed(4));
      el.dataset.header = grow > 0.98 ? "light" : "";
    });
    return () => {
      watch.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={ref} className="closing">
      <div className="closing-panel">
        <div className="container-x closing-body">
          <div className="closing-text">
            <h2 className="heading heading-1">Got an idea?</h2>
            <p className="max-w-md text-pretty text-lg">{"Even a rough one is fine. Tell me about it and I'll reply within a day."}</p>
            <Link href="/contact" className="btn btn-ink mt-2">
              Start a project
            </Link>
          </div>
          <div className="closing-clip" aria-hidden>
            <video ref={clip} src="/work/babyliss-loop.mp4" poster="/work/babyliss.webp" muted loop playsInline preload="none" tabIndex={-1} />
          </div>
        </div>
        <Credits className="text-ink/75" />
      </div>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer>
      {pathname === "/contact" ? (
        <div className="border-t border-line">
          <Credits className="text-muted" />
        </div>
      ) : (
        <Closing key={pathname} />
      )}
    </footer>
  );
}
