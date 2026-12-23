"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { chooseService, useChosenService } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { pieces } from "@/lib/work";

/**
 * Netlify collects the form and emails it on. The address and field names must match public/__forms.html.
 * Where the email goes is set in Netlify (Forms, then Form notifications), not in this file.
 */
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

function Field({ label, name, error, optional, children }: { label: string; name: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={`field-${name}`}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`field-${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [err, setErr] = useState<Errors>({});
  // "Get a quote" beside a video picks that type of video here.
  const service = useChosenService();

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
  const aria = (name: keyof Errors) => ({
    id: `field-${name}`,
    name,
    "aria-invalid": !!err[name],
    "aria-describedby": err[name] ? `field-${name}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div role="status" className="form-sent">
        <p className="heading">Got it, thank you.</p>
        <p className="lead mt-4">{"I'll give it a proper read and get back to you within a day. Speak soon, Aidan."}</p>
      </div>
    );
  }

  return (
    <form name={FORM_NAME} method="POST" onSubmit={submit} noValidate className="form">
      <div className="form-pair">
        <Field label="Your name" name="name" error={err.name}>
          <input {...aria("name")} autoComplete="name" required />
        </Field>
        <Field label="Your email" name="email" error={err.email}>
          <input {...aria("email")} type="email" autoComplete="email" required />
        </Field>
      </div>

      <Field label="What can I help with?" name="service" optional>
        <select id="field-service" name="service" value={service} onChange={(e) => chooseService(e.target.value)}>
          <option value="">Not sure yet</option>
          {pieces.map((piece) => (
            <option key={piece.category} value={piece.category}>
              {piece.category}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </Field>

      <Field label="Tell me about it" name="message" error={err.message}>
        <textarea {...aria("message")} rows={4} required placeholder="What you have in mind, when you need it, and a rough budget if you know it. Nothing's too small." />
      </Field>

      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="subject" value={`New enquiry from the ${site.name} website`} />
      <div aria-hidden className="form-trap">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-end">
        <button type="submit" disabled={status === "sending"} className="btn">
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p className="form-note">
          {"I'll only use these details to reply to your enquiry. See the "}
          <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>

      <p role="alert" className="field-error">
        {status === "failed" && (
          <>
            {"That didn't send, sorry. Please try again"}
            {site.links.email && (
              <>
                {" or email me at "}
                <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
              </>
            )}
            .
          </>
        )}
      </p>
    </form>
  );
}
