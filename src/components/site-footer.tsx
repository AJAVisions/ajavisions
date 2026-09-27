import Link from "next/link";
import { contactLinks, nav, site } from "@/lib/site";

export function SiteFooter() {
  const links = contactLinks();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 md:px-12">
        <p aria-hidden className="text-7xl font-extralight tracking-tight md:text-9xl">
          AJA
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="btn-outline" target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {l.label}
            </a>
          ))}
          <Link href="/contact" className="btn-outline">
            Get in touch
          </Link>
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name} &middot; {site.owner}
          </p>
          <nav aria-label="Footer">
            <ul className="flex gap-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
