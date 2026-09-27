"use server";

import { createHash } from "node:crypto";
import { Resend } from "resend";
import { SERVICES } from "./services";

type Values = { name: string; email: string; business: string; service: string; message: string };

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Values;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export async function sendInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (String(formData.get("company_website") ?? "").trim()) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const business = String(formData.get("business") ?? "").trim().slice(0, 160);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  const serviceRaw = String(formData.get("service") ?? "");
  const service = SERVICES.includes(serviceRaw) ? serviceRaw : "";
  const values: Values = { name, email, business, service, message };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "What should I call you?";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "I'll need a working email so I can reply.";
  if (message.length < 10) fieldErrors.message = "Tell me a little more so I know how I can help.";
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors, values };

  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  const inbox = process.env.CONTACT_INBOX_EMAIL;
  if (!apiKey || !domain || !inbox) {
    console.error("Contact form is missing RESEND_API_KEY, RESEND_EMAIL_DOMAIN or CONTACT_INBOX_EMAIL");
    return { status: "error", message: "Sorry, the form isn't working right now. Please try again in a little while.", values };
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Business", business || "—"],
    ["Service", service || "Not specified"],
  ];

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#000;color:#fff;padding:32px">
      <p style="font-size:12px;color:#a1a1a1;margin:0 0 12px">New enquiry · AJA Visions</p>
      <h1 style="font-weight:400;font-size:24px;margin:0 0 24px">${escapeHtml(name)}</h1>
      <table style="font-size:14px;line-height:1.6;border-collapse:collapse;margin-bottom:24px">
        ${rows
          .map(([k, v]) => `<tr><td style="color:#a1a1a1;padding:4px 24px 4px 0">${k}</td><td>${escapeHtml(v)}</td></tr>`)
          .join("")}
      </table>
      <p style="font-size:15px;line-height:1.7;white-space:pre-wrap;border-top:1px solid #333;padding-top:20px;margin:0">${escapeHtml(message)}</p>
    </div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;
  const idempotencyKey = `contact-enquiry/${createHash("sha256").update(`${email}|${message}`).digest("hex").slice(0, 40)}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send(
    {
      from: `AJA Visions <enquiries@${domain}>`,
      to: [inbox],
      replyTo: email,
      subject: `New enquiry from ${name}${business ? ` (${business})` : ""}`,
      html,
      text,
    },
    { idempotencyKey },
  );

  if (error) {
    console.error("Resend error:", error.message);
    return { status: "error", message: "That didn't send, sorry. Would you mind trying again?", values };
  }

  return { status: "success" };
}
