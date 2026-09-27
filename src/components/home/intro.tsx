import Link from "next/link";

export function Intro() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 py-24 text-center md:py-32">
      <h2 className="text-3xl font-normal leading-tight text-balance md:text-4xl">
        Maximise Your Video Content. Boost Social Media. Drive Sales.
      </h2>
      <p className="text-lg leading-relaxed text-muted text-pretty md:text-xl">
        {
          "We help businesses create engaging video content tailored to their brand. From planning and strategising videos that resonate with your audience, to producing and managing them across social media — we make every piece of content work hard to grow your online presence and convert leads into sales."
        }
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <Link href="/projects" className="btn-outline">
          View projects
        </Link>
        <Link href="/contact" className="btn-outline">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
