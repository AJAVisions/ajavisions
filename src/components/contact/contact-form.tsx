"use client";

import { useActionState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { sendInquiry, type ContactState } from "@/app/contact/actions";

const TYPES = ["Music Video", "Commercial", "Wedding", "Documentary", "Event", "Other"];
const BUDGETS = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"];

const initial: ContactState = { status: "idle" };

function ChipGroup({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 text-[10px] uppercase tracking-[0.3em] text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span className="inline-block rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.15em] text-muted transition-colors duration-300 hover:border-foreground/40 hover:text-foreground peer-checked:border-accent peer-checked:bg-accent peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({
  label,
  name,
  error,
  textarea,
  ...props
}: {
  label: string;
  name: string;
  error?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `field-${name}`;
  const cls =
    "peer w-full border-b border-line bg-transparent pb-3 pt-7 text-lg text-foreground placeholder-transparent outline-none transition-colors focus:border-accent aria-[invalid=true]:border-red-400";
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          placeholder={label}
          required={props.required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${cls} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={name}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cls}
          {...props}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-[0.3em] text-muted transition-all duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.3em] peer-focus:text-accent"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendInquiry, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="flex min-h-96 flex-col justify-center gap-6 border-t border-line pt-10 animate-rise">
        <p className="text-[10px] uppercase tracking-[0.35em] text-accent">{"That's a wrap"}</p>
        <p className="font-serif text-5xl leading-none md:text-6xl">
          Message <em>received</em>.
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          {"Thank you — I'll read every word and reply within two working days."}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-10" noValidate>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required error={state.fieldErrors?.name} />
        <Field
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
          error={state.fieldErrors?.email}
        />
      </div>

      <ChipGroup legend="What are we making?" name="type" options={TYPES} />
      <ChipGroup legend="Budget" name="budget" options={BUDGETS} />

      <Field label="Shoot date or timeline (optional)" name="date" />
      <Field label="Tell me about the project" name="message" textarea required error={state.fieldErrors?.message} />

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="text-sm text-red-400">
          {state.status === "error" ? state.message : null}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center justify-center gap-4 rounded-full bg-foreground px-8 py-5 text-xs font-medium uppercase tracking-[0.3em] text-background transition-colors duration-500 hover:bg-accent disabled:opacity-60"
        >
          {pending ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
