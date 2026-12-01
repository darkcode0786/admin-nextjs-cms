import nodemailer from "nodemailer";

export function mailFromAddress() {
  return (process.env.SMTP_USER || process.env.ADMIN_EMAIL || "").trim();
}

export function createMailTransport() {
  const user = mailFromAddress();
  const pass = (process.env.APP_PASSWORD || "").replace(/\s+/g, "");
  if (!user || !pass) {
    const error = new Error("Email is not configured.");
    (error as Error & { status?: number }).status = 500;
    throw error;
  }
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
  });
}
