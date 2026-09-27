import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-start justify-center gap-6 px-5 md:px-10">
      <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Scene 404</p>
      <h1 className="font-serif text-7xl leading-none md:text-9xl">
        Cut. <em className="text-muted">Lost frame.</em>
      </h1>
      <Link href="/" className="border-b border-foreground pb-1 text-xs uppercase tracking-[0.3em]">
        Back to the top
      </Link>
    </div>
  );
}
