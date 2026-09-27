import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { site } from "@/lib/site";

const plans = [
  {
    name: "Monthly content",
    price: site.pricing.monthlyFrom,
    unit: "/ month",
    prefix: "From",
    description: "Regular filming days and a steady flow of posts to keep your brand growing every month.",
    points: ["Filming at your business", "Reels, TikToks & Shorts", "Hooks & captions written for you", "Content plan each month"],
    featured: true,
  },
  {
    name: "Events & brand films",
    price: "Custom",
    unit: "quote",
    prefix: "",
    description: "Launches, sports, conferences, club nights and brand films. Priced on the day and the deliverables.",
    points: ["Full event coverage", "Highlight film", "Vertical social cuts", "Web & ad versions"],
    featured: false,
  },
];

const included = ["Videos delivered within your first week", "2 rounds of revisions included", `Covering ${site.coverage.region}`];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="container-x scroll-mt-20 pb-24 md:pb-36">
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
        <div className="grid gap-4 md:grid-cols-2">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col rounded-2xl border p-6 md:p-10 ${
                p.featured ? "border-foreground bg-foreground text-background" : "border-line bg-surface"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{p.name}</h3>
                {p.featured && (
                  <span className="rounded-full bg-background px-3 py-1 font-mono text-xs uppercase tracking-wider text-foreground">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
                {p.prefix && <span className="text-lg font-medium">{p.prefix}</span>}
                <span className="text-6xl font-medium tracking-[-0.05em] md:text-7xl">{p.price}</span>
                <span className="text-lg font-medium">{p.unit}</span>
              </p>
              <p className={`mt-4 max-w-md text-pretty text-base leading-relaxed ${p.featured ? "text-background/80" : "text-foreground/85"}`}>
                {p.description}
              </p>
              <ul className={`mb-8 mt-8 flex flex-col gap-3 border-t pt-6 ${p.featured ? "border-background/20" : "border-line"}`}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-base">
                    <Check className="size-4 shrink-0" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`btn mt-auto self-start ${
                  p.featured ? "bg-background text-foreground hover:bg-black" : "btn-solid"
                }`}
              >
                {p.featured ? "Book a call" : "Get a quote"} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {included.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-line px-5 py-4 text-base font-medium"
            >
              <Check className="size-4 shrink-0" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
