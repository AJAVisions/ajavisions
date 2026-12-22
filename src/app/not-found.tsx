import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[85dvh] flex-col justify-center pt-24">
      <h1 className="heading heading-2">
        This one got
        <br />
        cut.
      </h1>
      <p className="mt-8 max-w-md text-lg">{"That page doesn't exist, or it has moved."}</p>
      <Link href="/" className="btn mt-8 self-start">
        Back to home
      </Link>
    </section>
  );
}
