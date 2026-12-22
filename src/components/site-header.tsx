import Link from "next/link";

const link = "flex min-h-11 items-center px-3 text-muted transition-colors hover:text-foreground";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex min-h-11 items-center text-lg font-semibold tracking-[-0.02em]">
          AJA Visions
        </Link>
        <nav aria-label="Primary" className="-mr-3 flex items-center md:mr-0 md:gap-1">
          <Link href="/#work" className={link}>
            Work
          </Link>
          <Link href="/#about" className={link}>
            About
          </Link>
          <Link href="/contact" className={`${link} md:hidden`}>
            Contact
          </Link>
          <Link href="/contact" className="btn btn-quiet ml-3 hidden min-h-11 px-5 md:inline-flex">
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}
