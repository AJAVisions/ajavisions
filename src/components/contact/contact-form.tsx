"use client";

import { useActionState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { sendInquiry, type ContactState } from "@/app/contact/actions";
import { SERVICES } from "@/app/contact/services";

const initial: ContactState = { status: "idle" };

const inputCls =
  "peer w-full rounded-xl border border-line bg-background px-4 py-3.5 text-lg tracking-tight text-foreground placeholder:text-neutral-500 outline-none transition-colors hover:border-foreground/50 focus:border-foreground focus-visible:outline-none aria-[invalid=true]:border-red-400 md:px-5 md:py-4 md:text-xl";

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
      <label htmlFor={`field-${name}`} className="label-mono flex items-center gap-3 text-foreground">
        {label}
        {optional && <span className="normal-case tracking-normal">(optional)</span>}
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
  const [state, action, pending] = useActionState(sendInquiry, initial);
  const err = state.fieldErrors ?? {};
  const aria = (name: keyof typeof err) => ({
    id: `field-${name}`,
    name,
    "aria-invalid": !!err[name],
    "aria-describedby": err[name] ? `field-${name}-error` : undefined,
  });

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-96 animate-fade flex-col items-start justify-center gap-6 rounded-md border border-line bg-surface p-8 md:p-12"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
          <Check className="size-6" aria-hidden />
        </span>
        <div>
          <p className="text-4xl font-medium tracking-[-0.04em]">Got it, thank you!</p>
          <p className="mt-3 text-muted">
            {"I'll give it a proper read and get back to you within a day or two. Speak soon, Aidan."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      action={action}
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
            defaultValue={state.values?.name}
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
            defaultValue={state.values?.email}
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
          defaultValue={state.values?.business}
          className={inputCls}
        />
      </Field>

      <fieldset className="flex flex-col gap-5">
  <legend className="label-mono mb-4 text-foreground">
  {"What can I help with?"}{" "}
  <span className="whitespace-nowrap normal-case tracking-normal">(pick one if you know)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={s}
                defaultChecked={state.values?.service === s}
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
          defaultValue={state.values?.message}
          placeholder="What you have in mind, when you need it, and a rough budget if you know it. Nothing's too small."
          className={`${inputCls} resize-none`}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="text-base text-red-400 sm:order-2">
          {state.status === "error" ? state.message : null}
        </p>
        <button type="submit" disabled={pending} className="btn btn-solid h-14 px-8 text-base sm:order-1">
          {pending ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send message <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
