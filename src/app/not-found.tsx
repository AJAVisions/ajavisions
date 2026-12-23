import Link from "next/link";

export default function NotFound() {
  return (
    <section className="block page-top">
      <h1 className="heading">This one got cut.</h1>
      <p className="lead mt-4">{"That page doesn't exist, or it has moved."}</p>
      <Link href="/" className="btn mt-8">
        Back to home
      </Link>
    </section>
  );
}
