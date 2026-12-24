import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Faq } from "@/components/contact/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Aidan about your project: social content, ads, interviews and branded content across Cheshire and the North West.",
};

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

      <Faq />
    </>
  );
}
