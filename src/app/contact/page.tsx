import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { CoverageMap } from "@/components/contact/coverage-map";
import { Faq } from "@/components/contact/faq";
import { contactLinks, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Aidan about your project: social content, ads, brand films and events across Cheshire and the North West.",
};

const steps = [
  { title: "You drop me a message", text: "Tell me a bit about you and what you have in mind. Rough ideas are completely fine." },
  { title: "We have a chat", text: "A quick call to talk it through and work out timings and budget. No pressure, no hard sell." },
  { title: "I get filming", text: "I plan it, shoot it and edit it, and you get a say before anything's final." },
];

export default function ContactPage() {
  const links = contactLinks();

  return (
    <div className="container-x flex flex-col gap-28 pb-28 pt-32 md:gap-40 md:pb-40 md:pt-44">
      <section className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1 className="heading heading-1">
            {"Let's make"}
            <br />
            something
            <br />
            good.
          </h1>
          <p className="mt-8 max-w-md text-pretty">
            {`Tell me what you have in mind and I'll reply within a day. I'm based in ${site.coverage.base} and happy to come to you.`}
          </p>
          <p className="mt-4 max-w-md text-pretty text-muted">
            {`Packages start from ${site.pricing.monthlyFrom} a month, and you always get a clear quote before anything is booked.`}
          </p>
          <ol className="mt-12 flex max-w-md list-decimal flex-col gap-5 pl-6 marker:font-semibold">
            {steps.map((s) => (
              <li key={s.title} className="pl-2">
                <p className="font-semibold">{s.title}</p>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          {links.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-x-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="flex min-h-11 items-center font-semibold underline underline-offset-[6px] hover:no-underline">
                    {l.value}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div id="enquiry" className="scroll-mt-24 lg:col-span-6">
          <ContactForm />
        </div>
      </section>

      <Faq />
      <CoverageMap />
    </div>
  );
}
