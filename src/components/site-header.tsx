"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { onScrollFrame, scrollToY } from "@/lib/scroll";
import { site } from "@/lib/site";

const link = "site-link flex min-h-11 items-center px-3";

export function SiteHeader() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Steps out of the way on the way down, comes back on the way up, and switches to dark text over the pale sections.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    return onScrollFrame(() => {
      const y = window.scrollY;
      // "last" is the furthest point reached in the current direction, so a small wobble does not flip the header.
      const hidden = el.dataset.hidden === "true";
      if (y < 120) el.dataset.hidden = "false";
      else if (!hidden && y > last + 8) el.dataset.hidden = "true";
      else if (hidden && y < last - 70) el.dataset.hidden = "false";
      last = el.dataset.hidden === "true" ? Math.max(last, y) : Math.min(last, y);
      if (el.dataset.hidden !== String(hidden)) last = y;
      el.dataset.solid = String(y > 120);

      let light = false;
      for (const s of document.querySelectorAll<HTMLElement>("[data-header='light']")) {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom >= 40) light = true;
      }
      el.dataset.theme = light ? "light" : "dark";

    });
  }, [pathname]);

  // On the home page, section links glide to their place instead of jumping.
  const glide = (id: string) => (e: React.MouseEvent) => {
    const target = pathname === "/" ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    scrollToY(target.getBoundingClientRect().top + window.scrollY);
  };

  return (
    <header ref={ref} className="site-header" data-theme="dark" data-hidden="false">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex min-h-11 items-center text-lg font-semibold tracking-[-0.02em]">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="-mr-3 flex items-center md:mr-0 md:gap-1">
          <Link href="/#work" onClick={glide("work")} className={link}>
            Work
          </Link>
          <Link href="/#about" onClick={glide("about")} className={link}>
            About
          </Link>
          <Link href="/contact" className={`${link} md:hidden`}>
            Contact
          </Link>
          <Link href="/contact" className="site-cta ml-3 hidden min-h-11 items-center rounded-full border px-5 font-[550] md:inline-flex">
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
