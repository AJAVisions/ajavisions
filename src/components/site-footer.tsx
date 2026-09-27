import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Vimeo", href: "https://vimeo.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-5 pb-8 pt-20 md:px-10 md:pt-28">
      <Link href="/contact" className="group block">
        <p className="text-[10px] uppercase tracking-[0.35em] text-muted">Have a story worth telling?</p>
        <p className="mt-4 flex items-end gap-4 font-serif text-[clamp(3rem,11vw,10rem)] leading-[0.85] tracking-tight">
          <span>
            {"Let's roll "}
            <em className="text-accent transition-colors duration-700 group-hover:text-foreground">camera</em>
          </span>
          <ArrowUpRight
            aria-hidden
            className="mb-[0.12em] size-[0.6em] shrink-0 stroke-[0.8] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:translate-x-2"
          />
        </p>
      </Link>

      <div className="mt-20 flex flex-col gap-6 border-t border-line pt-6 text-xs uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
        <p>{`© ${new Date().getFullYear()} AJA Visions`}</p>
        <ul className="flex gap-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p>Shot with intent. Cut with care.</p>
      </div>
    </footer>
  );
}
