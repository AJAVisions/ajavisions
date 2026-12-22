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
        <div className="bg-white text-black">
          <div className="container-x section flex flex-col items-start gap-8">
            <h2 className="heading heading-1">Got an idea?</h2>
            <p>{"Even a rough one is fine. I'll reply within a day."}</p>
            <Link href="/contact" className="btn !bg-black !text-white hover:!bg-[#333]">
              Start a project
            </Link>
          </div>
        </div>
      )}
      <div className="border-t border-line bg-black">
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
