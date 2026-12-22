import { testimonials } from "@/lib/testimonials";

export function Reviews() {
  return (
    <section aria-labelledby="reviews-heading" className="container-x section">
      <h2 id="reviews-heading" className="heading heading-2">
        What clients say
      </h2>
      <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3 lg:gap-5">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col justify-between gap-10 rounded-2xl bg-surface p-7 md:p-9">
            <blockquote className="text-pretty text-lg">{`\u201C${t.quote}\u201D`}</blockquote>
            <figcaption>
              <span className="block font-medium">{t.name}</span>
              <span className="block text-muted">{t.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
