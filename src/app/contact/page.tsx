import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book AJA Visions for your next music video, commercial, wedding or documentary.",
};

const details = [
  { label: "Based in", value: "Available worldwide" },
  { label: "Response", value: "Within 2 working days" },
  { label: "Booking", value: "Now scheduling 2026" },
];

export default function ContactPage() {
  return (
    <div className="grid gap-16 px-5 pb-24 pt-36 md:px-10 md:pt-44 lg:grid-cols-[5fr_7fr] lg:gap-24">
      <div className="flex flex-col gap-12 lg:sticky lg:top-36 lg:self-start">
        <h1 className="font-serif text-[clamp(4rem,10vw,9rem)] leading-[0.85] tracking-[-0.02em] animate-rise">
          {"Let's"}
          <br />
          <em className="text-accent">talk</em>.
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-muted animate-rise [animation-delay:150ms]">
          Tell me about the story, the feeling and the deadline. Every project starts with a conversation — no
          brief is too rough.
        </p>
        <dl className="flex flex-col animate-rise [animation-delay:300ms]">
          {details.map((d) => (
            <div key={d.label} className="flex justify-between border-t border-line py-4 text-sm">
              <dt className="text-[10px] uppercase tracking-[0.3em] text-muted">{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative animate-rise [animation-delay:200ms]">
        <ContactForm />
      </div>
    </div>
  );
}
