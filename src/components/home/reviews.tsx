import { testimonials, type Testimonial } from "@/lib/testimonials";

function By({ t }: { t: Testimonial }) {
  return (
    <figcaption className="mt-6">
      <span className="font-semibold">{t.name}</span>
      <span className="text-muted">, {t.company}</span>
    </figcaption>
  );
}

export function Reviews() {
  const [lead, ...rest] = testimonials;
  if (!lead) return null;

  return (
    <section aria-labelledby="reviews-heading" className="container-x py-28 md:py-40">
      <h2 id="reviews-heading" className="sr-only">
        What clients say
      </h2>
      <figure>
        <blockquote className="text-pretty text-[clamp(1.9rem,4.4vw,4.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">
          {`\u201C${lead.quote}\u201D`}
        </blockquote>
        <By t={lead} />
      </figure>
      <div className="mt-20 grid gap-14 md:mt-28 md:grid-cols-2 md:gap-16">
        {rest.map((t) => (
          <figure key={t.name}>
            <blockquote className="max-w-xl text-pretty text-xl leading-snug md:text-2xl">{`\u201C${t.quote}\u201D`}</blockquote>
            <By t={t} />
          </figure>
        ))}
      </div>
    </section>
  );
}
