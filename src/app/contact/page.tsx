import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AJA Visions about your business and the video content you need.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-36 md:pt-44">
      <header className="flex flex-col items-center gap-6 pb-14 text-center">
        <h1 className="text-5xl font-extralight tracking-tight md:text-7xl">Contact</h1>
        <p className="max-w-lg text-lg text-muted text-pretty">
          {"Tell us about your business and what you'd like to create. We'll get back to you within two working days."}
        </p>
      </header>
      <ContactForm />
    </div>
  );
}
