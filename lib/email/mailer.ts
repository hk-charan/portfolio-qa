import nodemailer from "nodemailer";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface EmailDeliveryResult {
  notificationSent: boolean;
  acknowledgementSent: boolean;
  error: string | null;
}

interface EmailTemplateConfig {
  replySubject: string;
  replyHeading: string;
  replyBody: string;
  replySignature: string;
}

const DEFAULT_EMAIL_TEMPLATE: EmailTemplateConfig = {
  replySubject: "Thanks for reaching out — H K Charan",
  replyHeading: "Message Received",
  replyBody:
    'Hi {{name}},\n\nThank you for reaching out! I have received your message regarding "{{subject}}" and will review it shortly. I appreciate you taking the time to connect and will get back to you as soon as possible.',
  replySignature: "H K Charan\nSDET / QA Automation Engineer",
};

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD
  );
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || "465");
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyPlaceholders(
  template: string,
  payload: ContactEmailPayload
): string {
  return template
    .replace(/\{\{\s*name\s*\}\}/gi, payload.name)
    .replace(/\{\{\s*subject\s*\}\}/gi, payload.subject);
}

function formatBodyToHtml(text: string): string {
  return text
    .split(/\r?\n\r?\n/)
    .map((para) => para.trim())
    .filter(Boolean)
    .map(
      (para) =>
        `<p style="margin: 0 0 14px; font-size: 15px; line-height: 1.65; color: #1F2D27;">${escapeHtml(para).replace(/\r?\n/g, "<br />")}</p>`
    )
    .join("");
}

function formatSubmittedDate(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return d.toLocaleString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function getEmailTemplateConfig(): Promise<EmailTemplateConfig> {
  try {
    const supabase = createAdminClient() ?? createPublicClient();
    if (!supabase) return DEFAULT_EMAIL_TEMPLATE;

    const { data, error } = await supabase
      .from("profiles")
      .select(
        "email_reply_subject, email_reply_heading, email_reply_body, email_reply_signature"
      )
      .limit(1)
      .maybeSingle();

    if (error || !data) return DEFAULT_EMAIL_TEMPLATE;

    return {
      replySubject:
        data.email_reply_subject?.trim() || DEFAULT_EMAIL_TEMPLATE.replySubject,
      replyHeading:
        data.email_reply_heading?.trim() || DEFAULT_EMAIL_TEMPLATE.replyHeading,
      replyBody:
        data.email_reply_body?.trim() || DEFAULT_EMAIL_TEMPLATE.replyBody,
      replySignature:
        data.email_reply_signature?.trim() ||
        DEFAULT_EMAIL_TEMPLATE.replySignature,
    };
  } catch {
    return DEFAULT_EMAIL_TEMPLATE;
  }
}

function wrapEmailLayout({
  badge,
  title,
  contentHtml,
  footerNote,
}: {
  badge: string;
  title: string;
  contentHtml: string;
  footerNote: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin: 0; padding: 0; background-color: #F2F7F4; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0B1411;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F2F7F4; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #CFE0D8; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 24px rgba(5, 150, 105, 0.06);">
          <!-- Top Brand Header -->
          <tr>
            <td style="background-color: #070D0A; padding: 20px 28px; border-bottom: 2px solid #10B981;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align: middle;">
                    <span style="display: inline-block; padding: 5px 9px; border: 1.5px solid #2EE686; border-radius: 7px; font-size: 13px; font-weight: 800; letter-spacing: -0.5px; color: #2EE686; vertical-align: middle;">HK</span>
                    <span style="display: inline-block; margin-left: 10px; font-size: 13px; font-weight: 700; letter-spacing: 1.8px; color: #F3F6F8; vertical-align: middle;">CHARAN</span>
                  </td>
                  <td align="right" style="vertical-align: middle;">
                    <span style="display: inline-block; padding: 4px 10px; border-radius: 999px; background-color: rgba(46, 230, 134, 0.14); border: 1px solid rgba(46, 230, 134, 0.35); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: #6EE7B7;">
                      ${escapeHtml(badge)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding: 28px 28px 24px;">
              <h1 style="margin: 0 0 18px; font-size: 21px; font-weight: 700; line-height: 1.3; color: #0B1411;">
                ${escapeHtml(title)}
              </h1>
              ${contentHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #F7FBF9; padding: 16px 28px; border-top: 1px solid #E2EEE7;">
              <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #566C63;">
                ${escapeHtml(footerNote)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendContactEmails(
  payload: ContactEmailPayload
): Promise<EmailDeliveryResult> {
  if (!isSmtpConfigured()) {
    return {
      notificationSent: false,
      acknowledgementSent: false,
      error: "SMTP is not configured.",
    };
  }

  const transporter = createTransporter();
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER!;
  const ownerEmail = process.env.CONTACT_EMAIL || process.env.SMTP_USER!;
  const template = await getEmailTemplateConfig();
  const formattedDate = formatSubmittedDate(payload.submittedAt);

  let notificationSent = false;
  let acknowledgementSent = false;
  const errors: string[] = [];

  try {
    const ownerContentHtml = `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F7FBF9; border: 1px solid #DDE9E3; border-radius: 12px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 16px 18px;">
            <p style="margin: 0 0 8px; font-size: 13px; color: #4A5E56;">
              <strong style="color: #0B1411;">From:</strong> ${escapeHtml(payload.name)} &lt;<a href="mailto:${escapeHtml(payload.email)}" style="color: #059669; text-decoration: none;">${escapeHtml(payload.email)}</a>&gt;
            </p>
            <p style="margin: 0 0 8px; font-size: 13px; color: #4A5E56;">
              <strong style="color: #0B1411;">Subject:</strong> ${escapeHtml(payload.subject)}
            </p>
            <p style="margin: 0; font-size: 13px; color: #4A5E56;">
              <strong style="color: #0B1411;">Received:</strong> ${escapeHtml(formattedDate)}
            </p>
          </td>
        </tr>
      </table>
      <div style="border-left: 3px solid #059669; padding-left: 16px; margin-bottom: 8px;">
        <p style="margin: 0 0 6px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: #059669;">
          Message
        </p>
        <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #1F2D27; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    `;

    await transporter.sendMail({
      from,
      to: ownerEmail,
      replyTo: payload.email,
      subject: `[Portfolio Contact] ${payload.subject}`,
      text: [
        `New portfolio enquiry from ${payload.name} (${payload.email})`,
        `Date: ${formattedDate}`,
        `Subject: ${payload.subject}`,
        "",
        payload.message,
      ].join("\n"),
      html: wrapEmailLayout({
        badge: "New Enquiry",
        title: "New Portfolio Contact Message",
        contentHtml: ownerContentHtml,
        footerNote: `Reply directly to this email to respond to ${payload.name} (${payload.email}).`,
      }),
    });
    notificationSent = true;
  } catch (err) {
    errors.push(
      `Notification email failed: ${err instanceof Error ? err.message : "Unknown error"}`
    );
  }

  try {
    const replySubject = applyPlaceholders(template.replySubject, payload);
    const replyHeading = applyPlaceholders(template.replyHeading, payload);
    const replyBody = applyPlaceholders(template.replyBody, payload);
    const signatureLines = template.replySignature
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const signatureHtml =
      signatureLines.length > 0
        ? `<div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid #E2EEE7;">
            <p style="margin: 0; font-size: 14px; font-weight: 700; color: #0B1411;">${escapeHtml(signatureLines[0])}</p>
            ${signatureLines
              .slice(1)
              .map(
                (line) =>
                  `<p style="margin: 3px 0 0; font-size: 13px; color: #566C63;">${escapeHtml(line)}</p>`
              )
              .join("")}
          </div>`
        : "";

    const replyContentHtml = `
      ${formatBodyToHtml(replyBody)}
      <div style="margin-top: 18px; padding: 12px 16px; background-color: #F7FBF9; border: 1px solid #DDE9E3; border-radius: 10px;">
        <p style="margin: 0; font-size: 12px; color: #566C63;">
          <strong style="color: #059669;">Reference Subject:</strong> ${escapeHtml(payload.subject)}
        </p>
      </div>
      ${signatureHtml}
    `;

    await transporter.sendMail({
      from,
      to: payload.email,
      subject: replySubject,
      text: [
        replyBody,
        "",
        `Reference Subject: ${payload.subject}`,
        "",
        template.replySignature,
      ].join("\n"),
      html: wrapEmailLayout({
        badge: "Auto-Reply",
        title: replyHeading,
        contentHtml: replyContentHtml,
        footerNote:
          "This is an automated confirmation from H K Charan's portfolio.",
      }),
    });
    acknowledgementSent = true;
  } catch (err) {
    errors.push(
      `Acknowledgement email failed: ${err instanceof Error ? err.message : "Unknown error"}`
    );
  }

  return {
    notificationSent,
    acknowledgementSent,
    error: errors.length > 0 ? errors.join(" | ") : null,
  };
}
