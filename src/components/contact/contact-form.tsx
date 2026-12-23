"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { SERVICES } from "@/app/contact/services";
import { site } from "@/lib/site";
import { track } from "@/lib/track";

/** Netlify collects the form. The address and field names must match public/__forms.html. */
const FORM_NAME = "contact";
const FORM_URL = "/__forms.html";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function check(data: FormData): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (value("name").length < 2) errors.name = "What should I call you?";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "I'll need a working email so I can reply.";
  if (value("message").length < 10) errors.message = "Tell me a little more so I know how I can help.";
  return errors;
}

const inputCls =
  "peer w-full rounded-xl border border-[#5d7a80] bg-background px-4 py-3.5 text-lg text-foreground placeholder:text-[#8ba3a8] outline-none transition-colors hover:border-foreground/60 focus:border-foreground focus-visible:outline-none aria-[invalid=true]:border-red-400 md:px-5 md:py-4";

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`field-${name}`} className="font-semibold">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`field-${name}-error`} className="text-base text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [err, setErr] = useState<Errors>({});
  const pending = status === "sending";
  const [service, setService] = useState("");

  // Links such as /contact?service=Ad%20creative arrive with that option already picked.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("service") ?? "";
    if (SERVICES.includes(asked)) setService(asked);
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const errors = check(data);
    setErr(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      form.querySelector<HTMLElement>(`#field-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const fields = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === "string") fields.append(key, value.trim());
    });
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: fields.toString(),
      });
      setStatus(response.ok ? "sent" : "failed");
      if (response.ok) track("enquiry_sent", { service: fields.get("service") || "not chosen" });
    } catch {
      setStatus("failed");
    }
  };
  const aria = (name: keyof typeof err) => ({
    id: `field-${name}`,
    name,
    "aria-invalid": !!err[name],
    "aria-describedby": err[name] ? `field-${name}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-96 flex-col items-start justify-center gap-6 rounded-3xl border border-line bg-surface p-8 md:p-12"
      >
        <div>
          <p className="heading heading-2">Got it, thank you.</p>
          <p className="mt-3 text-muted">
            {"I'll give it a proper read and get back to you within a day. Speak soon, Aidan."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      onSubmit={submit}
      noValidate
      className="relative flex flex-col gap-8 rounded-3xl border border-line bg-surface p-5 sm:p-8 md:p-10"
    >
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <Field label="Your name" name="name" error={err.name}>
          <input
            {...aria("name")}
            autoComplete="name"
            required
            placeholder="What should I call you?"
            className={inputCls}
          />
        </Field>
        <Field label="Your email" name="email" error={err.email}>
          <input
            {...aria("email")}
            type="email"
            autoComplete="email"
            required
            placeholder="So I can get back to you"
            className={inputCls}
          />
        </Field>
      </div>

      <Field label="Your business" name="business" optional>
        <input
          id="field-business"
          name="business"
          autoComplete="organization"
          placeholder="If you have one"
          className={inputCls}
        />
      </Field>

      <fieldset className="flex flex-col gap-5">
  <legend className="mb-4 font-semibold">
  {"What can I help with?"}{" "}
  <span className="font-normal text-muted">(pick one if you know)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={s}
                checked={service === s}
                onChange={() => setService(s)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-base text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Tell me about it" name="message" error={err.message}>
        <textarea
          {...aria("message")}
          rows={4}
          required
          placeholder="What you have in mind, when you need it, and a rough budget if you know it. Nothing's too small."
          className={`${inputCls} resize-none`}
        />
      </Field>

      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="subject" value={`New enquiry from the ${site.name} website`} />
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="-mb-2 text-base text-muted">
        {"I'll only use these details to reply to your enquiry. See the "}
        <Link href="/privacy" className="underline underline-offset-4 hover:no-underline">
          privacy policy
        </Link>
        .
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="text-base text-red-400 sm:order-2">
          {status === "failed" && (
            <>
              {"That didn't send, sorry. Please try again"}
              {site.links.email && (
                <>
                  {" or email me at "}
                  <a href={`mailto:${site.links.email}`} className="underline underline-offset-4">
                    {site.links.email}
                  </a>
                </>
              )}
              .
            </>
          )}
        </p>
        <button type="submit" disabled={pending} className="btn sm:order-1">
          {pending ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
