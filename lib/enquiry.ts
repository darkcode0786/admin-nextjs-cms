import nodemailer from "nodemailer";

export type EnquiryInput = {
  name: string;
  phone: string;
  clinic: string;
  notes: string;
  page: string;
};

const CLINICS = new Set(["Noida", "Ghaziabad", "Delhi"]);

function adminEmail() {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function parseEnquiry(body: unknown): EnquiryInput {
  const raw = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const name = String(raw.name || "").trim().slice(0, 120);
  const phone = String(raw.phone || "").trim().slice(0, 20);
  const clinic = String(raw.clinic || "").trim();
  const notes = String(raw.notes || "").trim().slice(0, 2000);
  const page = String(raw.page || "").trim().slice(0, 200);
  const digits = phone.replace(/\D/g, "");
  const mobile =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
  if (name.length < 2) throw Object.assign(new Error("Enter your name."), { status: 400 });
  if (!/^\d{10}$/.test(mobile)) throw Object.assign(new Error("Enter a 10-digit mobile number."), { status: 400 });
  if (!CLINICS.has(clinic)) throw Object.assign(new Error("Choose a clinic."), { status: 400 });
  return { name, phone, clinic, notes, page };
}

export async function sendEnquiryEmails(input: EnquiryInput) {
  const toAdmin = adminEmail();
  const appPassword = (process.env.APP_PASSWORD || "").replace(/\s+/g, "");
  if (!toAdmin || !appPassword) {
    throw Object.assign(new Error("Enquiry email is not configured."), { status: 500 });
  }

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: toAdmin, pass: appPassword },
  });

  const siteName = "Dr. Mona Dahiya";
  const safe = {
    name: escapeHtml(input.name),
    phone: escapeHtml(input.phone),
    clinic: escapeHtml(input.clinic),
    notes: escapeHtml(input.notes || "—"),
  };

  await transport.sendMail({
    from: `"${siteName}" <${toAdmin}>`,
    to: toAdmin,
    subject: `New appointment enquiry — ${input.name}`,
    text: [
      "New appointment enquiry",
      "",
      `Name: ${input.name}`,
      `Phone: ${input.phone}`,
      `Clinic: ${input.clinic}`,
      `Notes: ${input.notes || "—"}`,
    ].join("\n"),
    html: `
      <div style="margin:0;padding:24px 16px;background:#ffffff;font-family:Tahoma,sans-serif;color:#0f2438;">
        <div style="max-width:560px;margin:0 auto;border-top:3px solid #061532;padding-top:18px;">
          <p style="margin:0;font-size:15px;font-weight:700;color:#061532;">${siteName}</p>
          <p style="margin:2px 0 0;font-size:12px;color:#0047ca;">Appointment desk</p>
          <h1 style="margin:22px 0 0;font-size:18px;font-weight:700;color:#0f2438;">New appointment enquiry</h1>
          <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#0f2438;">A patient submitted the appointment form. Call them on the number below.</p>
          <table style="width:100%;margin-top:18px;border-collapse:collapse;font-size:14px;line-height:1.45;">
            <tr><td style="width:120px;padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Name</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.name}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Phone</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.phone}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Clinic</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.clinic}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;vertical-align:top;">Notes</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.notes}</td></tr>
          </table>
        </div>
      </div>
    `,
  });
}
