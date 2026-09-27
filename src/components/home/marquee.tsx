import { Asterisk } from "lucide-react";

const offerings = [
  "Video Production",
  "Social Media Content",
  "Event Coverage",
  "Content Planning",
  "Social Media Management",
  "Growth Strategy",
  "Promotional Films",
  "Short-Form Reels",
  "Brand Storytelling",
  "Editing & Post-Production",
];

export function Marquee() {
  const row = [...offerings, ...offerings];

  return (
    <section aria-label="What I do" className="relative overflow-hidden border-y border-line bg-black/50 py-7 backdrop-blur-sm md:py-9">
      <h2 className="sr-only">What I do</h2>
      <ul className="sr-only">
        {offerings.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent md:w-32" />
      <div aria-hidden className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
            <span
              className={`whitespace-nowrap text-3xl font-medium leading-none tracking-[-0.04em] transition-colors md:text-5xl ${
                i % 2 === 0 ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {item}
            </span>
            <Asterisk className="size-6 shrink-0 text-muted md:size-8" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </section>
  );
}
