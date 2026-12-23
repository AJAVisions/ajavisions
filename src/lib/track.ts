/**
 * Visitor statistics. Nothing is sent unless NEXT_PUBLIC_POSTHOG_KEY is set in Netlify,
 * and nothing is stored on the visitor's device (no cookies) apart from their choice if they opt out.
 */
export const ANALYTICS_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
export const ANALYTICS_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com";
export const OPT_OUT_KEY = "aja-no-stats";

type Client = { capture: (event: string, properties?: Record<string, unknown>) => void };
let client: Client | null = null;
const waiting: [string, Record<string, unknown> | undefined][] = [];

export function setClient(next: Client | null) {
  client = next;
  if (client) for (const [event, properties] of waiting.splice(0)) client.capture(event, properties);
}

export function hasOptedOut() {
  try {
    return window.localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

/** Records something a visitor did, such as playing a video or sending an enquiry. Never include personal details. */
export function track(event: string, properties?: Record<string, unknown>) {
  if (!ANALYTICS_KEY) return;
  if (client) client.capture(event, properties);
  else if (waiting.length < 20) waiting.push([event, properties]);
}
