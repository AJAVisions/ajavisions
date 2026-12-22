import Link from "next/link";

const link = "flex min-h-11 items-center px-2 font-semibold underline-offset-[6px] hover:underline sm:px-3";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex min-h-11 items-center text-xl font-extrabold tracking-[-0.03em] [font-stretch:115%]">
          AJA Visions
        </Link>
        <nav aria-label="Primary" className="-mr-2 flex sm:-mr-3">
          <Link href="/#work" className={link}>
            Work
          </Link>
          <Link href="/contact" className={link}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
