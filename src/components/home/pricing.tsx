import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { site } from "@/lib/site";

const included = [
  "Filming at your business",
  "Reels, TikToks & Shorts",
  "Hooks & captions written for you",
  "A content plan every month",
  "First videos within a week",
  "2 rounds of revisions",
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="container-x scroll-mt-20 pb-16 md:pb-24">
      <Reveal className="mb-12 md:mb-16">
        <SectionLabel index="02">Pricing</SectionLabel>
        <h2
          id="pricing-heading"
          className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
        >
          {"Simple pricing. No surprises."}
        </h2>
      </Reveal>

      <Reveal>
        <article className="hover-glow grid gap-10 rounded-3xl border border-line bg-surface p-6 sm:p-10 md:grid-cols-2 md:gap-16 md:p-14">
          <div className="flex flex-col">
            <p className="label-mono">Monthly content</p>
            <p className="mt-6 flex flex-col gap-3">
              <span className="text-lg font-medium text-muted">Starting from</span>
              <span className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="text-7xl font-medium leading-none tracking-[-0.05em] md:text-8xl">
                  {site.pricing.monthlyFrom}
                </span>
                <span className="text-lg font-medium text-muted">/ month</span>
              </span>
            </p>
            <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-foreground/85">
              {
                "Regular filming and a steady flow of ready-to-post videos, so your socials never go quiet. Every package is built around your business, and you'll get a clear quote on our first call."
              }
            </p>
            <Link href="/contact" className="btn btn-solid mt-10 self-start">
              Book a call <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="flex flex-col justify-center border-t border-line pt-10 md:border-l md:border-t-0 md:pl-16 md:pt-0">
            <p className="label-mono mb-6">{"What's included"}</p>
            <ul className="flex flex-col">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 border-b border-line py-4 text-lg first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
