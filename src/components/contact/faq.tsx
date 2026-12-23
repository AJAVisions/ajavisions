import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="container-x section faq">
      <div className="faq-intro">
        <h2 id="faq-heading" className="heading heading-2" data-reveal>
          Questions, answered
        </h2>
        <p className="mt-4 max-w-sm text-pretty text-muted">The things people usually ask before we start.</p>
      </div>
      <div className="flex flex-col gap-3">
        {faqs.map((f) => (
          <details key={f.q} className="faq-item group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 font-[550] md:px-7 [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="size-5 shrink-0 text-amber transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="max-w-2xl text-pretty px-5 pb-6 pr-12 text-muted md:px-7">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
