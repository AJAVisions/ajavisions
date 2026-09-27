import { Reveal } from "@/components/reveal";
import { proof } from "@/lib/site";

export function Proof() {
  return (
    <section aria-label="Results" className="container-x pb-24 md:pb-32">
      <Reveal>
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line lg:grid-cols-4">
          {proof.map((p, i) => (
            <div
              key={p.label}
              className={`flex flex-col gap-3 bg-surface p-6 md:p-8 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                i > 1 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="order-2 text-pretty text-sm leading-snug text-foreground/85 md:text-base">{p.label}</dt>
              <dd className="order-1 text-4xl font-medium tracking-[-0.04em] md:text-6xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
