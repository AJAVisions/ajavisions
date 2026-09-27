import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80dvh] flex-col justify-center pt-24">
      <p className="label-mono">{"Hmm, I can't find that page"}</p>
      <h1 className="mt-6 text-[clamp(5rem,22vw,20rem)] font-medium leading-[0.8] tracking-[-0.07em] text-outline">
        404
      </h1>
      <p className="mt-8 max-w-md text-lg text-muted">{"Looks like this one didn't make the final cut. Let's get you back on track."}</p>
      <Link href="/" className="btn btn-solid mt-10 self-start">
        <ArrowLeft className="size-4" aria-hidden /> Back to home
      </Link>
    </section>
  );
}
