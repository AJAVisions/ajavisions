"use client";

import { useActionState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { sendInquiry, type ContactState } from "@/app/contact/actions";
import { SERVICES } from "@/app/contact/services";

const initial: ContactState = { status: "idle" };

const inputCls =
  "peer w-full border-0 border-b border-line bg-transparent pb-3 pt-2 text-xl tracking-tight text-foreground placeholder:text-neutral-700 outline-none transition-colors focus:border-foreground focus-visible:outline-none aria-[invalid=true]:border-red-400 md:text-2xl";

function Field({
  index,
  label,
  name,
  error,
  optional,
  children,
}: {
  index: string;
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`field-${name}`} className="label-mono flex items-center gap-3">
        <span className="text-foreground">{index}</span>
        {label}
        {optional && <span className="normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`field-${name}-error`} className="text-sm text-red-400">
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
          <p className="text-4xl font-medium tracking-[-0.04em]">Message received.</p>
          <p className="mt-3 text-muted">{"Thanks for reaching out — I'll be in touch within 48 hours."}</p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-12">
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-8">
        <Field index="01" label="Your name" name="name" error={err.name}>
          <input
            {...aria("name")}
            autoComplete="name"
            required
            placeholder="Jane Smith"
            defaultValue={state.values?.name}
            className={inputCls}
          />
        </Field>
        <Field index="02" label="Email" name="email" error={err.email}>
          <input
            {...aria("email")}
            type="email"
            autoComplete="email"
            required
            placeholder="jane@company.com"
            defaultValue={state.values?.email}
            className={inputCls}
          />
        </Field>
      </div>

      <Field index="03" label="Business" name="business" optional>
        <input
          id="field-business"
          name="business"
          autoComplete="organization"
          placeholder="Company or brand name"
          defaultValue={state.values?.business}
          className={inputCls}
        />
      </Field>

      <fieldset className="flex flex-col gap-5">
        <legend className="label-mono mb-5 flex items-center gap-3">
          <span className="text-foreground">04</span>
          {"What do you need?"}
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
              <span className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field index="05" label="Project details" name="message" error={err.message}>
        <textarea
          {...aria("message")}
          rows={4}
          required
          defaultValue={state.values?.message}
          placeholder="Tell me about your goals, timeline and budget"
          className={`${inputCls} resize-none`}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="text-sm text-red-400 sm:order-2">
          {state.status === "error" ? state.message : null}
        </p>
        <button type="submit" disabled={pending} className="btn btn-solid h-14 px-8 text-base sm:order-1">
          {pending ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
