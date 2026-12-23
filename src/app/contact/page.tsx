import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Aidan about your project: social content, ads, interviews and branded content across Cheshire and the North West.",
};

/** The same short form as the home page, for anyone who arrives on this address directly. */
export default function ContactPage() {
  const email = site.links.email;

  return (
    <section className="block split page-top">
      <div>
        <h1 className="heading">{"Let's make something good."}</h1>
        <p className="lead mt-4">{"Tell me what you have in mind, even if it's rough, and I'll reply within a day."}</p>
        <dl className="facts">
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
                <a href={`mailto:${email}`} className="link">
                  {email}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
      <EnquiryForm />
    </section>
  );
}
