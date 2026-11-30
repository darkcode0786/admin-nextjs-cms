import { createHmac, randomInt, timingSafeEqual } from "crypto";
import nodemailer from "nodemailer";

export const OTP_COOKIE = "cms_otp";

export function requestIsSecure(request: Request) {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0]?.trim() === "https";
  return new URL(request.url).protocol === "https:";
}

type PendingOtp = { email: string; hashes: string[]; expires: number; attempts: number };

const pendingByEmail = new Map<string, PendingOtp>();

function adminEmail() {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

function secret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.APP_PASSWORD || "";
}

export function isAdminEmail(email: string) {
  const allowed = adminEmail();
  return Boolean(allowed) && email.trim().toLowerCase() === allowed;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

export function packOtp(record: PendingOtp) {
  const payload = Buffer.from(JSON.stringify(record)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readOtp(value: string | undefined): PendingOtp | null {
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PendingOtp;
  } catch {
    return null;
  }
}

export async function sendAdminOtp(email: string) {
  const to = email.trim().toLowerCase();
  if (!isAdminEmail(to)) {
    const error = new Error("This email is not allowed to sign in.");
    (error as Error & { status?: number }).status = 403;
    throw error;
  }
  const appPassword = (process.env.APP_PASSWORD || "").replace(/\s+/g, "");
  if (!appPassword || !secret()) {
    const error = new Error("Email login is not configured.");
    (error as Error & { status?: number }).status = 500;
    throw error;
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const hash = createHmac("sha256", secret()).update(code).digest("hex");
  const current = pendingByEmail.get(to);
  const hashes = [hash];
  if (current && current.email === to && current.expires > Date.now()) hashes.push(current.hashes[0]);
  const record: PendingOtp = {
    email: to,
    hashes: hashes.slice(0, 2),
    expires: Date.now() + 10 * 60 * 1000,
    attempts: 0,
  };
  pendingByEmail.set(to, record);
  const ticket = packOtp(record);

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: adminEmail(), pass: appPassword },
  });

  const siteName = "Dr. Mona Dahiya";
  await transport.sendMail({
    from: `"${siteName}" <${adminEmail()}>`,
    to,
    subject: `${siteName} admin login code`,
    text: `${siteName}\n\nYour admin login code is ${code}. It expires in 10 minutes.\n\nIf you did not request this code, you can ignore this email.`,
    html: `
      <div style="margin:0;padding:24px 16px;background:#ffffff;font-family:Tahoma,sans-serif;color:#0f2438;">
        <div style="max-width:560px;margin:0 auto;border-top:3px solid #061532;padding-top:18px;">
          <p style="margin:0;font-size:15px;font-weight:700;color:#061532;">${siteName}</p>
          <p style="margin:2px 0 0;font-size:12px;color:#0047ca;">Admin sign in</p>
          <h1 style="margin:22px 0 0;font-size:18px;font-weight:700;color:#0f2438;">Admin login code</h1>
          <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#0f2438;">Use this code to sign in. It expires in 10 minutes.</p>
          <table style="width:100%;margin-top:18px;border-collapse:collapse;font-size:14px;line-height:1.45;">
            <tr><td style="width:120px;padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Code</td><td style="padding:8px 0;border-top:1px solid #fff5f7;font-size:20px;font-weight:700;letter-spacing:0.12em;">${code}</td></tr>
          </table>
          <p style="margin:22px 0 0;font-size:12px;line-height:1.5;color:#0f2438;">If you did not request this code, you can ignore this email.</p>
        </div>
      </div>
    `,
  });
  return ticket;
}

function hashesMatch(hashes: string[], hash: string) {
  return hashes.some(
    (saved) => saved.length === hash.length && timingSafeEqual(Buffer.from(saved), Buffer.from(hash)),
  );
}

export function otpMatches(ticket: string | undefined, email: string, code: string) {
  const key = email.trim().toLowerCase();
  const digits = code.replace(/\D/g, "");
  const fromCookie = readOtp(ticket);
  const stored = pendingByEmail.get(key);
  const record =
    stored && stored.expires > Date.now()
      ? stored
      : fromCookie && fromCookie.email === key
        ? fromCookie
        : null;
  if (!record || record.expires < Date.now() || record.attempts >= 5 || !digits) {
    return { ok: false as const, ticket: "" };
  }
  const hash = createHmac("sha256", secret()).update(digits).digest("hex");
  const hashes = Array.isArray(record.hashes) ? record.hashes : [];
  if (hashesMatch(hashes, hash)) {
    pendingByEmail.delete(key);
    return { ok: true as const, ticket: "" };
  }
  const next = { ...record, attempts: record.attempts + 1 };
  if (stored) pendingByEmail.set(key, next);
  return { ok: false as const, ticket: packOtp(next) };
}
