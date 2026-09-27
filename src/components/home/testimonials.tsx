import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <h2 id="testimonials-title" className="mx-auto max-w-3xl text-center text-3xl text-balance md:text-4xl">
          Real results for businesses like yours
        </h2>
        <ul className="mt-16 grid gap-12 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col items-center gap-6 text-center">
                <blockquote className="text-lg leading-relaxed text-pretty">
                  <p>{`“${t.quote}”`}</p>
                </blockquote>
                <figcaption className="mt-auto font-normal">
                  {t.name} <span className="text-muted">— {t.company}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
