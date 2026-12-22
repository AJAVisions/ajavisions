import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="grid gap-10 lg:grid-cols-12">
      <h2 id="faq-heading" className="display text-[clamp(2.6rem,5vw,5rem)] [font-stretch:80%] lg:col-span-4">
        Questions,
        <br />
        answered.
      </h2>
      <div className="border-t border-line lg:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} className="faq-item group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="max-w-2xl text-pretty pb-7 pr-10 text-lg text-[#d6d6d6]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
