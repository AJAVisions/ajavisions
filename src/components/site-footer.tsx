"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactLinks, site } from "@/lib/site";

export function SiteFooter() {
  const links = contactLinks();
  const showCta = usePathname() !== "/contact";

  return (
    <footer className="relative">
      {showCta && (
        <div className="overflow-clip border-t border-line">
          <Link href="/contact" className="container-x block py-20 md:py-28">
            <span className="widen display block whitespace-nowrap text-[clamp(2.7rem,11.4vw,13rem)]">Start a project</span>
            <span className="mt-6 block text-lg text-muted md:text-xl">Got an idea? Even a rough one is fine.</span>
          </Link>
        </div>
      )}
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-8 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Based in {site.coverage.base}.
          </p>
          <ul className="-mx-2 flex flex-wrap">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="flex min-h-11 items-center px-2 text-white underline-offset-[6px] hover:underline">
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
