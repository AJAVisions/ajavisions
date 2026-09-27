import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BookCall } from "@/components/contact/book-call";
import { ContactForm } from "@/components/contact/contact-form";
import { CoverageMap } from "@/components/contact/coverage-map";
import { LocalTime } from "@/components/home/local-time";
import { contactLinks, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AJA Visions about your project — promotional films, social content and video strategy.",
};

const steps = [
  { title: "You drop me a message", text: "Tell me a bit about you and what you have in mind. Rough ideas are completely fine." },
  { title: "We have a chat", text: "A quick call to talk it through and work out timings and budget. No pressure, no hard sell." },
  { title: "I get filming", text: "I plan it, shoot it and edit it, and you get a say before anything's final." },
];

export default function ContactPage() {
  const links = contactLinks();

  return (
    <section className="container-x pb-24 pt-32 md:pb-36 md:pt-44">
      <p className="label-mono animate-fade text-foreground">{"Now booking new projects"}</p>
      <h1 className="mt-6 max-w-5xl text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.06em]">
        <span className="-mb-[0.14em] block overflow-hidden pb-[0.2em]">
          <span className="block animate-rise [animation-delay:100ms]">{"Let's make"}</span>
        </span>
        <span className="-mb-[0.14em] block overflow-hidden pb-[0.2em]">
          <span className="block animate-rise [animation-delay:220ms]">
            something good.
          </span>
        </span>
      </h1>

      <div className="mt-16 grid gap-16 border-t border-line pt-10 md:mt-24 md:grid-cols-12 md:gap-8">
        <aside className="flex animate-fade flex-col gap-12 [animation-delay:500ms] md:col-span-4">
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="label-mono mb-2">I usually reply</dt>
              <dd className="text-base">Within a day or two</dd>
            </div>
            <div>
              <dt className="label-mono mb-2">My time</dt>
              <dd className="text-base">
                <LocalTime />
              </dd>
            </div>
            <div>
              <dt className="label-mono mb-2">Based in</dt>
              <dd className="text-base">North West, UK</dd>
            </div>
            <div>
              <dt className="label-mono mb-2">Travel</dt>
              <dd className="text-base">Happy to come to you</dd>
            </div>
          </dl>

          <div>
            <p className="label-mono mb-5">What happens next</p>
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-t border-line py-5">
                  <span className="label-mono pt-1 text-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-medium tracking-tight">{s.title}</p>
                    <p className="mt-1 text-base leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {links.length > 0 && (
            <ul className="flex flex-col border-t border-line">
              {links.map((l) => (
                <li key={l.label} className="border-b border-line">
                  <a href={l.href} className="group flex items-center justify-between py-4 text-base">
                    <span className="label-mono">{l.label}</span>
                    <span className="flex items-center gap-2">
                      {l.value}
                      <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <div className="flex animate-fade flex-col gap-8 [animation-delay:650ms] md:col-span-7 md:col-start-6">
          <div id="enquiry" className="scroll-mt-24">
            <ContactForm />
          </div>
          <BookCall />
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <CoverageMap />
      </div>
    </section>
  );
}
