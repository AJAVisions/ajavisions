"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { sendInquiry, type ContactState } from "@/app/contact/actions";
import { SERVICES } from "@/app/contact/services";

const initial: ContactState = { status: "idle" };

const inputCls =
  "w-full border border-line bg-transparent px-4 py-3.5 text-base text-foreground placeholder:text-neutral-600 outline-none transition-colors focus:border-foreground aria-[invalid=true]:border-red-400";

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
      <label htmlFor={`field-${name}`} className="text-sm font-normal">
        {label} {optional && <span className="text-muted">(optional)</span>}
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
      <div role="status" className="flex flex-col items-center gap-4 border border-line px-6 py-20 text-center animate-fade-up">
        <p className="text-3xl">Thanks — message received.</p>
        <p className="text-muted">{"We'll be in touch within two working days."}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={err.name}>
          <input {...aria("name")} autoComplete="name" required defaultValue={state.values?.name} className={inputCls} />
        </Field>
        <Field label="Email" name="email" error={err.email}>
          <input
            {...aria("email")}
            type="email"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
            className={inputCls}
          />
        </Field>
      </div>

      <Field label="Business" name="business" optional>
        <input
          id="field-business"
          name="business"
          autoComplete="organization"
          defaultValue={state.values?.business}
          className={inputCls}
        />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-normal">What do you need?</legend>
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
              <span className="inline-block border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-foreground hover:text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Message" name="message" error={err.message}>
        <textarea
          {...aria("message")}
          rows={6}
          required
          defaultValue={state.values?.message}
          placeholder="Tell us a bit about your business and goals"
          className={`${inputCls} resize-y`}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col items-center gap-4 pt-2">
        <button type="submit" disabled={pending} className="btn-outline w-full sm:w-auto sm:min-w-56">
          {pending ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            "Send message"
          )}
        </button>
        <p role="alert" className="text-sm text-red-400">
          {state.status === "error" ? state.message : null}
        </p>
      </div>
    </form>
  );
}
