import { testimonials } from "@/lib/testimonials";

export function Reviews() {
  return (
    <section aria-labelledby="reviews-heading" className="container-x section pt-0">
      <h2 id="reviews-heading" className="heading heading-2">
        What clients say
      </h2>
      <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-3 lg:gap-10">
        {testimonials.map((t) => (
          <figure key={t.name} className="border-t border-line pt-8">
            <blockquote className="max-w-xl text-pretty">{`\u201C${t.quote}\u201D`}</blockquote>
            <figcaption className="mt-5 text-muted">
              {t.name}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
