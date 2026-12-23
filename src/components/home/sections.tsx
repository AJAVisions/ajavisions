import { EnquiryForm } from "@/components/enquiry-form";
import { faqs, site } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

/** Everything after the videos: price, reviews, four questions and the enquiry form. Each is a heading on the left with its content on the right. */

export function Price() {
  return (
    <section aria-labelledby="price-heading" className="block split">
      <h2 id="price-heading" className="heading">
        From {site.pricing.monthlyFrom} a month
      </h2>
      <div>
        <p className="lead">The price depends on how much filming and how many videos you need. You always get a clear quote before anything is booked.</p>
        <a href="#enquiry" className="btn mt-8">
          Get a quote
        </a>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-heading" className="block split">
      <div>
        <h2 id="reviews-heading" className="heading">
          What clients say
        </h2>
        <p className="mt-4 text-muted">
          Rated {site.rating.score} on Google from {site.rating.count} reviews
        </p>
        {site.googleReviews && (
          <a href={site.googleReviews} target="_blank" rel="noreferrer" className="link mt-3 inline-block">
            Read them on Google
          </a>
        )}
      </div>
      <div className="quotes">
        {testimonials.map((t) => (
          <figure key={t.name}>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              {t.name}
              <span>, {t.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="block split">
      <div>
        <h2 id="faq-heading" className="heading">
          Questions, answered
        </h2>
        <p className="mt-4 text-muted">The things people usually ask before we start.</p>
      </div>
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Enquiry() {
  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="block split">
      <div>
        <h2 id="enquiry-heading" className="heading">
          Got an idea?
        </h2>
        <p className="lead mt-4">{"Even a rough one is fine. Tell me about it and I'll reply within a day."}</p>
      </div>
      <EnquiryForm />
    </section>
  );
}
