import Link from "next/link";
import { contactLinks, tradingLine } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {tradingLine()}.
      </p>
      <ul>
        {contactLinks().map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
        <li>
          <Link href="/privacy">Privacy</Link>
        </li>
        <li>
          <Link href="/terms">Terms</Link>
        </li>
        <li>
          <Link href="/cookies">Cookies</Link>
        </li>
      </ul>
    </footer>
  );
}
