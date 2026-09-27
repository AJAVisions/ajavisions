"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-line bg-black/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5 text-base font-medium tracking-tight">
          <span className="relative flex size-2.5 items-center justify-center" aria-hidden>
            <span className="absolute size-2.5 rounded-full bg-foreground/30 animate-blink" />
            <span className="size-1.5 rounded-full bg-foreground" />
          </span>
          AJA Visions
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-black/40 p-1 backdrop-blur">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 text-base transition-colors duration-300 ${
                    isActive(item.href) ? "bg-foreground text-background" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact" className="btn btn-ghost hidden min-h-11 px-5 text-base md:inline-flex">
          Start a project
          <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="label-mono -mr-3 flex h-11 items-center gap-2 px-3 text-foreground md:hidden"
        >
          {open ? "Close" : "Menu"}
          <span className="flex w-4 flex-col gap-1" aria-hidden>
            <span className={`h-px bg-foreground transition-transform ${open ? "translate-y-[2.5px] rotate-45" : ""}`} />
            <span className={`h-px bg-foreground transition-transform ${open ? "-translate-y-[2.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="container-x h-[calc(100dvh-4rem)] border-t border-line pb-10 pt-8 md:hidden"
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5 text-5xl font-medium tracking-tighter"
                >
                  <span className={isActive(item.href) ? "" : "text-muted"}>{item.label}</span>
                  <span className="label-mono">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-solid w-full">
            Start a project <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  );
}
