import { v } from "convex/values";
import { internalAction } from "./_generated/server";

const SITE_URL = process.env.SITE_URL ?? "http://localhost:5173";
const EMAIL_FROM = process.env.EMAIL_FROM ?? "PrefabIQ <noreply@prefabiq.io>";

const BRAND = {
  teal: "#004c54",
  emerald: "#10b981",
  shell: "#101820",
  ink: "#1a2b2e",
  muted: "#5c6f72",
  border: "#d7e2e1",
  soft: "#f3f7f7",
  white: "#ffffff",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function emailLayout(opts: {
  preheader: string;
  title: string;
  bodyHtml: string;
  cta?: { label: string; href: string };
  footerNote?: string;
}): string {
  const ctaBlock = opts.cta
    ? `
      <tr>
        <td style="padding:8px 0 28px;">
          <a href="${escapeHtml(opts.cta.href)}"
             style="display:inline-block;background:${BRAND.teal};color:${BRAND.white};font-size:15px;font-weight:700;line-height:1;text-decoration:none;padding:14px 22px;border-radius:10px;">
            ${escapeHtml(opts.cta.label)}
          </a>
        </td>
      </tr>`
    : "";

  const footerNote = opts.footerNote
    ? `<p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:${BRAND.muted};">${opts.footerNote}</p>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.soft};color:${BRAND.ink};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(opts.preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.soft};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${BRAND.white};border:1px solid ${BRAND.border};border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background:${BRAND.shell};padding:28px 32px;text-align:left;">
              <p style="margin:0;font-size:11px;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:${BRAND.emerald};">
                Factory-Built. Data-Driven.
              </p>
              <p style="margin:10px 0 0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1;">
                <span style="color:${BRAND.white};">prefab</span><span style="color:${BRAND.emerald};">iq</span>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:0 0 8px;">
                    <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:800;letter-spacing:-0.02em;color:${BRAND.ink};">
                      ${escapeHtml(opts.title)}
                    </h1>
                  </td>
                </tr>
                ${opts.bodyHtml}
                ${ctaBlock}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid ${BRAND.border};background:${BRAND.soft};">
              ${footerNote}
              <p style="margin:0;font-size:12px;line-height:1.5;color:${BRAND.muted};">
                PrefabIQ · The manufactured &amp; modular housing platform
              </p>
              <p style="margin:6px 0 0;">
                <a href="${escapeHtml(SITE_URL)}" style="color:${BRAND.teal};font-size:12px;font-weight:600;text-decoration:none;">
                  prefabiq.io
                </a>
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

function paragraph(text: string): string {
  return `
    <tr>
      <td style="padding:0 0 16px;">
        <p style="margin:0;font-size:15px;line-height:1.6;color:${BRAND.ink};">
          ${text}
        </p>
      </td>
    </tr>`;
}

function mutedParagraph(text: string): string {
  return `
    <tr>
      <td style="padding:0 0 16px;">
        <p style="margin:0;font-size:13px;line-height:1.6;color:${BRAND.muted};">
          ${text}
        </p>
      </td>
    </tr>`;
}

function detailBlock(rows: Array<{ label: string; value: string }>): string {
  const content = rows
    .map(
      (row) => `
        <tr>
          <td style="padding:0 0 10px;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:${BRAND.muted};width:96px;vertical-align:top;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:0 0 10px;font-size:14px;line-height:1.5;color:${BRAND.ink};">
            ${row.value}
          </td>
        </tr>`,
    )
    .join("");

  return `
    <tr>
      <td style="padding:0 0 20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.soft};border:1px solid ${BRAND.border};border-radius:12px;padding:16px;">
          ${content}
        </table>
      </td>
    </tr>`;
}

export const sendPasswordResetEmail = internalAction({
  args: {
    email: v.string(),
    name: v.union(v.string(), v.null()),
    token: v.string(),
  },
  handler: async (_ctx, args) => {
    const resetUrl = `${SITE_URL}/reset-password?token=${encodeURIComponent(args.token)}`;
    const apiKey = process.env.RESEND_API_KEY;
    const greeting = args.name ? `Hi ${escapeHtml(args.name)},` : "Hi,";
    const subject = "Reset your PrefabIQ password";
    const html = emailLayout({
      preheader: "Use this secure link to choose a new PrefabIQ password.",
      title: "Reset your password",
      bodyHtml: [
        paragraph(greeting),
        paragraph(
          "We received a request to reset the password for your PrefabIQ account. Click the button below to choose a new one.",
        ),
        mutedParagraph(
          `If the button doesn’t work, copy and paste this link into your browser:<br /><a href="${escapeHtml(resetUrl)}" style="color:${BRAND.teal};word-break:break-all;">${escapeHtml(resetUrl)}</a>`,
        ),
        mutedParagraph("If you didn’t ask for this, you can safely ignore this email."),
      ].join(""),
      cta: { label: "Reset password", href: resetUrl },
      footerNote: "This link expires in 1 hour.",
    });

    if (!apiKey) {
      console.log("[email stub] Password reset for", args.email, resetUrl);
      return;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: args.email,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Failed to send password reset email", await res.text());
    }
  },
});

export const sendListingInquiryEmail = internalAction({
  args: {
    sellerEmail: v.string(),
    listingTitle: v.string(),
    fromName: v.string(),
    fromEmail: v.string(),
    message: v.string(),
  },
  handler: async (_ctx, args) => {
    const apiKey = process.env.RESEND_API_KEY;
    const subject = `Inquiry: ${args.listingTitle}`;
    const text = `Inquiry about: ${args.listingTitle}\nFrom: ${args.fromName} <${args.fromEmail}>\n\n${args.message}`;
    const html = emailLayout({
      preheader: `${args.fromName} sent an inquiry about ${args.listingTitle}.`,
      title: "New listing inquiry",
      bodyHtml: [
        paragraph("You have a new message about one of your PrefabIQ listings."),
        detailBlock([
          { label: "Listing", value: escapeHtml(args.listingTitle) },
          {
            label: "From",
            value: `${escapeHtml(args.fromName)} &lt;<a href="mailto:${escapeHtml(args.fromEmail)}" style="color:${BRAND.teal};text-decoration:none;">${escapeHtml(args.fromEmail)}</a>&gt;`,
          },
        ]),
        paragraph(
          escapeHtml(args.message).replace(/\n/g, "<br />"),
        ),
        mutedParagraph("Reply directly to this email to continue the conversation with the buyer."),
      ].join(""),
      footerNote: "Sent via PrefabIQ marketplace inquiries.",
    });

    if (!apiKey) {
      console.log("[email stub] Listing inquiry to", args.sellerEmail, text);
      return;
    }

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: args.sellerEmail,
        reply_to: args.fromEmail,
        subject,
        text,
        html,
      }),
    });
  },
});
