"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { clamp, onScrollFrame, prefersReducedMotion, smooth } from "@/lib/scroll";
import { Wash } from "@/components/wash";
import { contactLinks, tradingLine } from "@/lib/site";
import { track } from "@/lib/track";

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

/** The last scene: a panel of warm colour that grows to fill the screen as you reach the end of the page. */
function Closing() {
  const ref = useRef<HTMLDivElement>(null);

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
    });
  }, []);

  return (
    <div ref={ref} className="closing">
      <div className="closing-panel">
        {/* The panel's own copy of the background: the warm colours of the still at the front of the fan, brighter than the page around it. */}
        <Wash tone="warm" show={0} />
        <div className="container-x closing-body">
          <div className="closing-text">
            <h2 className="heading heading-1">Got an idea?</h2>
            <p className="max-w-md text-pretty text-lg">{"Even a rough one is fine. Tell me about it and I'll reply within a day."}</p>
            <Link href="/contact" onClick={() => track("cta_clicked", { where: "ending" })} className="btn mt-2">
              Start a project
            </Link>
          </div>
          {/* Three stills that start as one pile and spread out like a hand of cards. Swap the files in /public/images to change them. */}
          <div className="closing-fan" aria-hidden>
            {[1, 2, 3].map((n, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`/images/ending-${n}.webp`} alt="" loading="lazy" style={{ "--side": i - 1, zIndex: i === 1 ? 2 : 1 } as CSSProperties} />
            ))}
          </div>
        </div>
        <Credits className="text-foreground" />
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
