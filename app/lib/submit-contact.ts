export type ContactFormPayload = {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  budget?: string;
  timeline?: string;
  formats?: string;
  contactPref?: string;
  fileName?: string;
  file?: File | null;
  /** e.g. "Home Quote Form", "Contact Page", "Vector Art Page" */
  formSource?: string;
};

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function submitContactForm(payload: ContactFormPayload): Promise<void> {
  const fullName = payload.fullName.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (!fullName || !email || !subject || !message) {
    throw new Error("Please fill in all required fields.");
  }

  if (!isValidEmail(email)) {
    throw new Error("Enter a valid email address.");
  }

  const body = new FormData();
  body.append("fullName", fullName);
  body.append("email", email);
  body.append("phone", payload.phone?.trim() ?? "");
  body.append("company", payload.company?.trim() ?? "");
  body.append("subject", subject);
  body.append("budget", payload.budget?.trim() ?? "");
  body.append("timeline", payload.timeline?.trim() ?? "");
  body.append("formats", payload.formats?.trim() ?? "");
  body.append("message", message);
  body.append("contactPref", payload.contactPref?.trim() || "email");
  if (payload.fileName) body.append("fileName", payload.fileName);
  if (payload.formSource) body.append("formSource", payload.formSource);
  if (payload.file && payload.file.size > 0) body.append("file", payload.file);

  const response = await fetch("/api/contact", { method: "POST", body });
  const result = (await response.json()) as { error?: string };

  if (!response.ok) {
    throw new Error(result.error || "Failed to send your message.");
  }
}
