import { CalendarDays } from "lucide-react";
import { site } from "@/lib/site";

export function BookCall() {
  const url = site.calendly;

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="scroll-mt-24 hover-glow overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex flex-col gap-2 border-b border-line p-6 md:p-8">
        <div className="flex items-center gap-3">
          <CalendarDays className="size-5 shrink-0" aria-hidden />
          <h2 id="book-heading" className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
            Book a free intro call
          </h2>
        </div>
        <p className="text-pretty text-base leading-relaxed text-foreground/85">
          {"Rather talk it through? Pick a time that suits you and we'll plan your content together."}
        </p>
      </div>

      {url ? (
        <iframe
          src={`${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1&background_color=0a0a0a&text_color=f5f5f5&primary_color=ffffff`}
          title="Book a call with AJA Visions"
          loading="lazy"
          className="h-[700px] w-full border-0"
        />
      ) : (
        <div className="flex flex-col items-start gap-4 p-6 md:p-8">
          <p className="text-base text-foreground/85">
            {"Online booking is coming soon. For now, send a message using the form and I'll get a call in the diary."}
          </p>
          <a href="#enquiry" className="btn btn-ghost">
            Send a message
          </a>
        </div>
      )}
    </section>
  );
}
