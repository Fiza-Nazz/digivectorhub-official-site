import { Resend } from "resend";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const DEFAULT_FROM = "DigiVector Hub <onboarding@resend.dev>";
const DEFAULT_TO = "support@digivectorhub.us";

function getEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value || null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBudget(value: string): string {
  const map: Record<string, string> = {
    "under-50": "Under $50",
    "50-200": "$50 – $200",
    "200-1000": "$200 – $1,000",
    "1000-plus": "$1,000+",
    "under-100": "Under $100",
    "100-500": "$100 – $500",
    "500-2000": "$500 – $2,000",
    "2000-plus": "$2,000+",
  };
  return map[value] || value || "—";
}

function formatTimeline(value: string): string {
  const map: Record<string, string> = {
    rush: "Rush (Same Day)",
    standard: "Standard (24h)",
    flexible: "Flexible",
  };
  return map[value] || value || "—";
}

function emailSubjectPrefix(formSource: string, subject: string): string {
  const source = formSource.toLowerCase();
  const topic = subject.toLowerCase();
  if (source.includes("quote") || topic.includes("quote")) return "[Quote]";
  return "[Contact]";
}

function formatContactPref(value: string): string {
  return value === "phone" ? "Phone" : "Email";
}

const BRAND = {
  red: "#C41E3A",
  redDark: "#9b1530",
  redDeep: "#7a0f1e",
  gold: "#D4AF37",
  ink: "#111111",
  body: "#555555",
  muted: "#888888",
  border: "#EEEEEE",
  cream: "#FAF7F2",
  white: "#FFFFFF",
};

function rowHtml(label: string, value: string, highlight = false): string {
  const safeValue = escapeHtml(value || "—").replace(/\n/g, "<br>");
  return `
    <tr>
      <td style="padding:13px 18px;width:150px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.red};background:${BRAND.cream};border-bottom:1px solid ${BRAND.border};vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:13px 18px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:${highlight ? BRAND.ink : BRAND.body};background:${BRAND.white};border-bottom:1px solid ${BRAND.border};vertical-align:top;${highlight ? "font-weight:700;" : ""}">
        ${safeValue}
      </td>
    </tr>
  `;
}

function sectionTitle(title: string): string {
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 12px;">
      <tr>
        <td style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:${BRAND.red};">
          ${escapeHtml(title)}
        </td>
        <td align="right" style="width:60%;">
          <div style="height:2px;background:linear-gradient(90deg,${BRAND.red},${BRAND.gold});"></div>
        </td>
      </tr>
    </table>
  `;
}

function buildEmailBody(data: Record<string, string>): { text: string; html: string } {
  const budgetLabel = formatBudget(data.budget);
  const timelineLabel = formatTimeline(data.timeline);
  const contactPrefLabel = formatContactPref(data.contactPref);
  const formSource = data.formSource || "Website Form";
  const isQuote = emailSubjectPrefix(formSource, data.subject) === "[Quote]";
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const rows = [
    ["Form", formSource],
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Company", data.company || "—"],
    ["Topic", data.subject],
    ["Budget", budgetLabel],
    ["Timeline", timelineLabel],
    ["Formats", data.formats || "—"],
    ["Preferred contact", contactPrefLabel],
    ["Attached file", data.fileName || "—"],
    ["Message", data.message],
  ];

  const text = [
    isQuote ? "NEW QUOTE REQUEST" : "NEW CONTACT FORM MESSAGE",
    "DigiVector Hub",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Submitted: ${submittedAt}`,
  ].join("\n");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Message — DigiVector Hub</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.cream};font-family:Arial,Helvetica,sans-serif;color:${BRAND.ink};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${BRAND.cream};padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:${BRAND.white};border:1px solid ${BRAND.border};overflow:hidden;box-shadow:0 16px 48px rgba(17,17,17,0.08);">

          <!-- Brand top bar (matches website navbar) -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,${BRAND.red},${BRAND.gold},${BRAND.red});font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Hero header (matches website red gradient) -->
          <tr>
            <td style="background:linear-gradient(145deg,${BRAND.red} 0%,${BRAND.redDeep} 55%,#3d0710 100%);padding:34px 36px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.72);">
                      <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${BRAND.gold};margin-right:8px;vertical-align:middle;"></span>
                      DigiVector Hub
                    </p>
                    <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:34px;line-height:1.05;font-weight:700;color:${BRAND.white};letter-spacing:-0.02em;">
                      ${isQuote ? "New Quote Request" : "New Contact Message"}
                    </h1>
                    <div style="width:56px;height:2px;background:linear-gradient(90deg,${BRAND.red},${BRAND.gold});margin:18px 0 14px;"></div>
                    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:rgba(255,255,255,0.82);font-weight:300;">
                      ${escapeHtml(formSource)} — submitted on your website.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Inquiry summary badge -->
          <tr>
            <td style="padding:28px 36px 6px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding:16px 20px;background:rgba(196,30,58,0.04);border:1px solid rgba(196,30,58,0.16);border-left:4px solid ${BRAND.red};">
                    <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:${BRAND.red};">
                      Inquiry Summary
                    </p>
                    <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;line-height:1.25;font-weight:700;color:${BRAND.ink};">
                      ${escapeHtml(data.subject)} <span style="color:${BRAND.gold};">•</span> ${escapeHtml(data.fullName)}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact details -->
          <tr>
            <td style="padding:22px 36px 0;">
              ${sectionTitle("Contact Details")}
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${BRAND.border};">
                ${rowHtml("Form source", formSource)}
                ${rowHtml("Name", data.fullName, true)}
                ${rowHtml("Email", data.email, true)}
                ${rowHtml("Phone", data.phone || "—")}
                ${rowHtml("Company", data.company || "—")}
                ${rowHtml("Preferred contact", contactPrefLabel)}
              </table>
            </td>
          </tr>

          <!-- Project details -->
          <tr>
            <td style="padding:24px 36px 0;">
              ${sectionTitle("Project Details")}
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${BRAND.border};">
                ${rowHtml("Topic", data.subject)}
                ${rowHtml("Budget", budgetLabel)}
                ${rowHtml("Timeline", timelineLabel)}
                ${rowHtml("Formats", data.formats || "—")}
                ${rowHtml("Attached file", data.fileName || "—")}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:24px 36px 0;">
              ${sectionTitle("Message")}
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${BRAND.border};">
                <tr>
                  <td style="padding:20px 22px;background:${BRAND.white};font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.75;color:${BRAND.body};">
                    ${escapeHtml(data.message).replace(/\n/g, "<br>")}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA + footer -->
          <tr>
            <td style="padding:30px 36px 34px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;padding:15px 34px;background:${BRAND.red};color:${BRAND.white};text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;box-shadow:0 8px 32px rgba(196,30,58,0.28);">
                      Reply to ${escapeHtml(data.fullName)}
                    </a>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;">
                <tr>
                  <td style="height:1px;background:linear-gradient(90deg,transparent,rgba(196,30,58,0.25),rgba(212,175,55,0.2),transparent);font-size:0;line-height:0;">&nbsp;</td>
                </tr>
              </table>

              <p style="margin:18px 0 6px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BRAND.muted};">
                Submitted on ${escapeHtml(submittedAt)}
              </p>
              <p style="margin:0;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${BRAND.red};">
                DigiVector Hub · ${isQuote ? "Quote Form" : "Contact Form"}
              </p>
            </td>
          </tr>

          <!-- Bottom brand bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,${BRAND.red},${BRAND.gold},${BRAND.red});font-size:0;line-height:0;">&nbsp;</td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return { text, html };
}

export async function POST(request: Request) {
  const apiKey = getEnv("RESEND_API_KEY");

  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured. Add RESEND_API_KEY to .env.local" },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();

    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const timeline = String(formData.get("timeline") ?? "").trim();
    const formats = String(formData.get("formats") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const contactPref = String(formData.get("contactPref") ?? "email").trim();
    const formSource = String(formData.get("formSource") ?? "Website Form").trim();
    const fileName = String(formData.get("fileName") ?? "").trim();
    const file = formData.get("file");

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const contactTo = getEnv("CONTACT_TO_EMAIL") || DEFAULT_TO;
    const fromEmail = getEnv("RESEND_FROM_EMAIL") || DEFAULT_FROM;

    const attachments: { filename: string; content: Buffer }[] = [];

    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json({ error: "File is too large (max 10 MB)." }, { status: 400 });
      }

      attachments.push({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      });
    }

    const { text, html } = buildEmailBody({
      fullName,
      email,
      phone,
      company,
      subject,
      budget,
      timeline,
      formats,
      contactPref,
      formSource,
      fileName: file instanceof File && file.size > 0 ? file.name : fileName,
      message,
    });

    const prefix = emailSubjectPrefix(formSource, subject);

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [contactTo],
      replyTo: email,
      subject: `${prefix} ${subject} — ${fullName}`,
      text,
      html,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: error.message || "Could not send your message." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json(
      { error: "Could not send your message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
