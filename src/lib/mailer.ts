import nodemailer from "nodemailer";
import type { ContactPayload } from "./validation";

export type MailDeliveryResult =
  | {
      delivered: true;
      provider: "resend" | "smtp";
      messageId?: string;
    }
  | {
      delivered: false;
      code: "TRANSPORT_UNCONFIGURED" | "DELIVERY_FAILED";
      reason: string;
    };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailContent(payload: ContactPayload) {
  const subject = `[STUDIOZOIC ATELIER] ${payload.company} — ${payload.name}`;

  const text = [
    "NEW CREATIVE INQUIRY — STUDIOZOIC // THE COSMIC ATELIER",
    "========================================",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Brand / Studio: ${payload.company}`,
    `Discipline: ${payload.service}`,
    `Timeline: ${payload.budget || "Not specified"}`,
    "",
    "Creative Brief:",
    payload.requirements,
    "",
    `Submitted at: ${new Date().toISOString()}`,
  ].join("\n");

  const html = `
    <div style="background:#0B0B0D;color:#F2EDE4;font-family:Manrope,system-ui,sans-serif;padding:32px;border:1px solid #2A292E;">
      <p style="font-family:monospace;font-size:11px;letter-spacing:0.22em;color:#CBB799;margin:0 0 16px;">STUDIOZOIC — THE COSMIC ATELIER DISPATCH</p>
      <h1 style="font-size:22px;font-weight:500;margin:0 0 24px;color:#F2EDE4;">${escapeHtml(payload.company)}</h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#9D988E;width:150px;font-size:13px;">Name</td>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#F2EDE4;font-size:14px;">${escapeHtml(payload.name)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#9D988E;font-size:13px;">Email</td>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#F2EDE4;font-size:14px;">${escapeHtml(payload.email)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#9D988E;font-size:13px;">Brand / Studio</td>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#F2EDE4;font-size:14px;">${escapeHtml(payload.company)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#9D988E;font-size:13px;">Discipline</td>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#F2EDE4;font-size:14px;">${escapeHtml(payload.service)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#9D988E;font-size:13px;">Timeline</td>
          <td style="padding:10px 0;border-bottom:1px solid #1E1D22;color:#F2EDE4;font-size:14px;">${escapeHtml(payload.budget || "Not specified")}</td>
        </tr>
      </table>
      <p style="font-family:monospace;font-size:11px;letter-spacing:0.15em;color:#CBB799;margin:0 0 8px;">CREATIVE BRIEF</p>
      <p style="font-size:14px;line-height:1.7;color:#F2EDE4;white-space:pre-wrap;margin:0;">${escapeHtml(payload.requirements)}</p>
    </div>
  `;

  return { subject, text, html };
}

async function sendViaResend(
  payload: ContactPayload,
  recipientEmail: string
): Promise<MailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.FROM_EMAIL?.trim() || process.env.RESEND_FROM_EMAIL?.trim();

  if (!apiKey || !fromEmail) {
    return {
      delivered: false,
      code: "TRANSPORT_UNCONFIGURED",
      reason: "Resend configuration incomplete (RESEND_API_KEY / FROM_EMAIL).",
    };
  }

  const { subject, text, html } = buildEmailContent(payload);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipientEmail],
      reply_to: payload.email,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown Resend error");
    return {
      delivered: false,
      code: "DELIVERY_FAILED",
      reason: `Resend rejected the dispatch (${response.status}): ${errorText}`,
    };
  }

  const data = (await response.json().catch(() => ({}))) as { id?: string };
  return {
    delivered: true,
    provider: "resend",
    messageId: data.id,
  };
}

async function sendViaSmtp(
  payload: ContactPayload,
  recipientEmail: string
): Promise<MailDeliveryResult> {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const from = process.env.SMTP_FROM?.trim() || user;

  if (!host || !user || !pass || !from) {
    return {
      delivered: false,
      code: "TRANSPORT_UNCONFIGURED",
      reason: "SMTP configuration incomplete.",
    };
  }

  const port = portRaw ? Number.parseInt(portRaw, 10) : 587;
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port: Number.isNaN(port) ? 587 : port,
    secure,
    auth: { user, pass },
  });

  const { subject, text, html } = buildEmailContent(payload);

  const info = await transporter.sendMail({
    from,
    to: recipientEmail,
    replyTo: payload.email,
    subject,
    text,
    html,
  });

  return {
    delivered: true,
    provider: "smtp",
    messageId: info.messageId,
  };
}

export async function dispatchContactInquiry(
  payload: ContactPayload
): Promise<MailDeliveryResult> {
  const recipientEmail =
    process.env.CONTACT_EMAIL?.trim() ||
    process.env.CONTACT_RECIPIENT_EMAIL?.trim();

  if (!recipientEmail) {
    return {
      delivered: false,
      code: "TRANSPORT_UNCONFIGURED",
      reason:
        "Inquiry validated, but server email transport is not configured yet.",
    };
  }

  const fromEmail =
    process.env.FROM_EMAIL?.trim() || process.env.RESEND_FROM_EMAIL?.trim();

  if (process.env.RESEND_API_KEY?.trim() && fromEmail) {
    return sendViaResend(payload, recipientEmail);
  }

  if (process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim()) {
    return sendViaSmtp(payload, recipientEmail);
  }

  return {
    delivered: false,
    code: "TRANSPORT_UNCONFIGURED",
    reason:
      "Inquiry validated, but no email provider (RESEND_API_KEY + FROM_EMAIL or SMTP_*) is configured.",
  };
}
