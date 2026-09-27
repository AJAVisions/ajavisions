"use server";

import { createHash } from "node:crypto";
import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const PROJECT_TYPES = ["Music Video", "Commercial", "Wedding", "Documentary", "Event", "Other"];
const BUDGETS = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"];

export async function sendInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (String(formData.get("company_website") ?? "").trim()) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  const typeRaw = String(formData.get("type") ?? "");
  const budgetRaw = String(formData.get("budget") ?? "");
  const date = String(formData.get("date") ?? "").trim().slice(0, 40);
  const type = PROJECT_TYPES.includes(typeRaw) ? typeRaw : "Not specified";
  const budget = BUDGETS.includes(budgetRaw) ? budgetRaw : "Not specified";

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "That email doesn't look quite right.";
  if (message.length < 10) fieldErrors.message = "A few more words about the project, please.";
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors };

  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  const inbox = process.env.CONTACT_INBOX_EMAIL;
  if (!apiKey || !domain || !inbox) {
    console.error("Contact form is missing RESEND_API_KEY, RESEND_EMAIL_DOMAIN or CONTACT_INBOX_EMAIL");
    return { status: "error", message: "The inbox isn't connected yet. Please email directly for now." };
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Project type", type],
    ["Budget", budget],
    ["Date / timeline", date || "Not specified"],
  ];

  const html = `
    <div style="font-family:Georgia,serif;background:#0a0a09;color:#ece6dc;padding:32px">
      <p style="font:11px/1 Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#c9a86a;margin:0 0 16px">New inquiry · AJA Visions</p>
      <h1 style="font-weight:400;font-size:28px;margin:0 0 24px">${escapeHtml(name)}</h1>
      <table style="font:14px/1.6 Arial,sans-serif;border-collapse:collapse;margin-bottom:24px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#8b857b;padding:4px 24px 4px 0">${k}</td><td>${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="font:15px/1.7 Arial,sans-serif;white-space:pre-wrap;border-top:1px solid #333;padding-top:20px">${escapeHtml(message)}</p>
    </div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;
  const idempotencyKey = `contact-inquiry/${createHash("sha256").update(`${email}|${message}`).digest("hex").slice(0, 40)}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send(
    {
      from: `AJA Visions <inquiries@${domain}>`,
      to: [inbox],
      replyTo: email,
      subject: `New ${type.toLowerCase()} inquiry from ${name}`,
      html,
      text,
    },
    { idempotencyKey },
  );

  if (error) {
    console.error("Resend error:", error.message);
    return { status: "error", message: "Something went wrong sending your message. Please try again." };
  }

  return { status: "success" };
}
