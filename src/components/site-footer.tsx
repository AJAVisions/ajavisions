"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactLinks, site } from "@/lib/site";

export function SiteFooter() {
  const links = contactLinks();
  const showCta = usePathname() !== "/contact";

  return (
    <footer>
      {showCta && (
        <div className="container-x pb-20 md:pb-28">
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-amber px-7 py-14 text-ink md:px-14 md:py-20">
            <h2 className="heading heading-2">Got an idea?</h2>
            <p className="max-w-md text-pretty text-lg">{"Even a rough one is fine. Tell me about it and I'll reply within a day."}</p>
            <Link href="/contact" className="btn btn-ink mt-2">
              Start a project
            </Link>
          </div>
        </div>
      )}
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-8 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Based in {site.coverage.base}.
          </p>
          <ul className="-mx-3 flex flex-wrap">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="flex min-h-11 items-center px-3 transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
