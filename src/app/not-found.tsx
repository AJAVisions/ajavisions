import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[85dvh] flex-col justify-center pt-24">
      <h1 className="display text-[clamp(3.2rem,11vw,11rem)] [font-stretch:80%]">
        This one got
        <br />
        cut.
      </h1>
      <p className="mt-8 max-w-md text-lg">{"That page doesn't exist, or it has moved."}</p>
      <Link href="/" className="btn btn-solid mt-8 self-start">
        Back to home
      </Link>
    </section>
  );
}
