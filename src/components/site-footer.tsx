"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { contactLinks, nav, site } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();
  const links = contactLinks();
  const showCta = pathname !== "/contact";

  return (
    <footer className="relative border-t border-line bg-black">
      {showCta && (
        <div className="container-x border-b border-line py-20 md:py-28">
          <p className="label-mono mb-8">Got an idea? Even a rough one is fine</p>
          <Link
            href="/contact"
            className="group flex items-end justify-between gap-6 text-[clamp(3.5rem,13vw,13rem)] font-medium leading-[0.85] tracking-[-0.06em]"
          >
            <span className="relative">
              <span className="block transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-2">
                {"Let's talk"}
              </span>
            </span>
            <span className="mb-[0.08em] flex size-[0.7em] shrink-0 items-center justify-center rounded-full border border-line transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-45 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
              <ArrowUpRight className="size-[0.4em] stroke-[1.25]" aria-hidden />
            </span>
          </Link>
        </div>
      )}

      <div className="container-x grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-lg font-medium tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-xs text-base leading-relaxed text-muted">
            {`I'm ${site.owner.split(" ")[0]}. I run a video production company that helps brands grow online. Based in the ${site.location} and happy to travel.`}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono mb-4">Pages</p>
          <ul className="flex flex-col gap-2 text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label-mono mb-4">Work with me</p>
          <ul className="flex flex-col gap-2 text-base">
            {links.length ? (
              links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-muted transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))
            ) : (
              <li>
                <Link href="/contact" className="text-muted transition-colors hover:text-foreground">
                  Start your project
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="flex md:col-span-1 md:justify-end">
          <a
            href="#top"
            aria-label="Back to top"
            className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      <div className="container-x flex flex-col justify-between gap-2 border-t border-line py-6 sm:flex-row">
        <p className="label-mono">
          {"©"} {new Date().getFullYear()} {site.name}
        </p>
        <Link href="/contact" className="label-mono text-foreground transition-opacity hover:opacity-70">
          {"Now booking new projects →"}
        </Link>
      </div>
    </footer>
  );
}
