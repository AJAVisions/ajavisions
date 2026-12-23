import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { CoverageMap } from "@/components/contact/coverage-map";
import { Faq } from "@/components/contact/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Aidan about your project: social content, ads, interviews and branded content across Cheshire and the North West.",
};

const steps = [
  { title: "You drop me a message", text: "Tell me a bit about you and what you have in mind. Rough ideas are completely fine." },
  { title: "We have a chat", text: "A quick call to talk it through and work out timings and budget. No pressure, no hard sell." },
  { title: "I get filming", text: "I plan it, shoot it and edit it, and you get a say before anything's final." },
];

export default function ContactPage() {
  const email = site.links.email;

  return (
    <>
      <section className="contact-hero">
        <div className="container-x contact-grid">
          <div className="contact-intro">
            <h1 className="heading heading-1 reveal">
              <span className="line">
                <span>{"Let's make"}</span>
              </span>{" "}
              <span className="line">
                <span>something good.</span>
              </span>
            </h1>
            <p className="mt-7 max-w-md text-pretty text-lg text-muted">{"Tell me what you have in mind, even if it's rough, and I'll reply within a day."}</p>
            <dl className="contact-facts">
              <div>
                <dt>Starting price</dt>
                <dd>From {site.pricing.monthlyFrom} a month</dd>
              </div>
              <div>
                <dt>Reply time</dt>
                <dd>Within a day</dd>
              </div>
              {email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${email}`} className="underline underline-offset-[6px] hover:no-underline">
                      {email}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <div id="enquiry" className="contact-card scroll-mt-24">
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="container-x section">
        <h2 id="next-heading" className="heading heading-2" data-reveal>
          What happens next
        </h2>
        <ol className="contact-steps">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <span className="contact-step-number" aria-hidden>
                {i + 1}
              </span>
              <h3 className="heading heading-3">{s.title}</h3>
              <p className="mt-2 text-pretty text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Faq />

      <div className="container-x pb-24 md:pb-32">
        <CoverageMap />
      </div>
    </>
  );
}
