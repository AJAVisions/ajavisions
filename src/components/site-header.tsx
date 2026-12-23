import Link from "next/link";
import { site } from "@/lib/site";

/** Stays at the top of every page. Over the videos it is see-through; below them it gets a backing (see html[data-past] in globals.css). */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        {site.name}
      </Link>
      <nav aria-label="Primary">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#enquiry">Contact</Link>
      </nav>
    </header>
  );
}
