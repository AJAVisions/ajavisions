import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-8 px-6 pt-20 text-center">
      <h1 className="text-7xl font-extralight md:text-9xl">404</h1>
      <p className="text-lg text-muted">{"This page doesn't exist."}</p>
      <Link href="/" className="btn-outline">
        Back to home
      </Link>
    </div>
  );
}
