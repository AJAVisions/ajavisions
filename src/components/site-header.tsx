"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home", index: "01" },
  { href: "/projects", label: "Work", index: "02" },
  { href: "/contact", label: "Contact", index: "03" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between bg-gradient-to-b from-background via-background/85 to-transparent px-5 pb-8 pt-5 md:px-10 md:pb-10 md:pt-7">
        <Link
          href="/"
          className="relative z-50 flex items-baseline gap-2 text-foreground"
          aria-label="AJA Visions — home"
        >
          <span className="font-serif text-2xl leading-none tracking-tight">AJA</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-muted">Visions</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-background/40 p-1 backdrop-blur-md">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`group flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${
                    isActive(link.href)
                      ? "bg-foreground text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <span className="font-mono text-[9px] opacity-60">{link.index}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted md:flex">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          Booking 2026
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative z-50 flex h-10 items-center gap-3 text-xs uppercase tracking-[0.25em] md:hidden"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-2.5 w-6">
            <span
              className={`absolute left-0 h-px w-full bg-foreground transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-foreground transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-background px-5 pb-12 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line pb-2">
                <Link
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  className="flex items-baseline justify-between font-serif text-6xl"
                >
                  <span className={isActive(link.href) ? "italic text-accent" : ""}>{link.label}</span>
                  <span className="font-mono text-xs text-muted">{link.index}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-muted">Now booking 2026</p>
      </div>
    </header>
  );
}
