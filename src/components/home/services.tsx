import Link from "next/link";
import { categories } from "@/lib/work";

/** The form on the contact page uses these names for its options. */
const formOption: Record<string, string> = { "Social media": "Social media", "Ad creative": "Ad creative", "Brand films": "Brand film" };

/** What you can book, as three rows. Each one opens the contact form with that type already picked. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="container-x section">
      <h2 id="services-heading" className="heading heading-2">
        What I can make for you
      </h2>
      <ul className="services">
        {categories.map((c) => (
          <li key={c.name}>
            <Link href={`/contact?service=${encodeURIComponent(formOption[c.name] ?? "")}`} className="service">
              <h3 className="heading service-name">{c.name}</h3>
              <p className="text-pretty text-lg text-muted">{c.text}</p>
              <span className="service-ask">
                Get a quote<span className="sr-only"> for {c.name.toLowerCase()}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
