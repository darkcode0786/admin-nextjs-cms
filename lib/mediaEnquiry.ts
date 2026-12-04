import { createMailTransport, mailFromAddress } from "@/lib/mailTransport";

export const MEDIA_NEEDS = [
  "Expert quote",
  "Interview (TV, digital or podcast)",
  "Medical article review",
  "Speaking or panel invitation",
  "Photos or brand assets",
] as const;

export type MediaEnquiryInput = {
  name: string;
  outlet: string;
  need: string;
  deadline: string;
  email: string;
  message: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fail(message: string) {
  throw Object.assign(new Error(message), { status: 400 });
}

export function parseMediaEnquiry(body: unknown): MediaEnquiryInput {
  const raw = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const name = String(raw.name || "").trim().slice(0, 120);
  const outlet = String(raw.outlet || "").trim().slice(0, 160);
  const need = String(raw.need || "").trim();
  const deadline = String(raw.deadline || "").trim().slice(0, 80);
  const email = String(raw.email || "").trim().slice(0, 160).toLowerCase();
  const message = String(raw.message || "").trim().slice(0, 4000);

  if (name.length < 2) fail("Enter your name.");
  if (outlet.length < 2) fail("Enter your outlet or organisation.");
  if (!MEDIA_NEEDS.includes(need as (typeof MEDIA_NEEDS)[number])) fail("Choose what you need.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("Enter a valid email address.");
  if (message.length < 10) fail("Describe the topic or question.");

  return { name, outlet, need, deadline, email, message };
}

export async function sendMediaEnquiryEmail(input: MediaEnquiryInput) {
  const toAdmin = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!toAdmin) {
    throw Object.assign(new Error("Enquiry email is not configured."), { status: 500 });
  }

  const transport = createMailTransport();
  const from = mailFromAddress();
  const safe = {
    name: escapeHtml(input.name),
    outlet: escapeHtml(input.outlet),
    need: escapeHtml(input.need),
    deadline: escapeHtml(input.deadline || "—"),
    email: escapeHtml(input.email),
    message: escapeHtml(input.message),
  };

  await transport.sendMail({
    from: `"Dr. Mona Dahiya" <${from}>`,
    to: toAdmin,
    replyTo: input.email,
    subject: `Media desk request — ${input.outlet}`,
    text: [
      "New media desk request",
      "",
      `Name: ${input.name}`,
      `Outlet: ${input.outlet}`,
      `Need: ${input.need}`,
      `Deadline: ${input.deadline || "—"}`,
      `Email: ${input.email}`,
      "",
      input.message,
    ].join("\n"),
    html: `
      <div style="margin:0;padding:24px 16px;background:#ffffff;font-family:Tahoma,sans-serif;color:#0f2438;">
        <div style="max-width:560px;margin:0 auto;border-top:3px solid #061532;padding-top:18px;">
          <p style="margin:0;font-size:15px;font-weight:700;color:#061532;">Dr. Mona Dahiya</p>
          <p style="margin:2px 0 0;font-size:12px;color:#e83e74;">Media desk</p>
          <h1 style="margin:22px 0 0;font-size:18px;font-weight:700;color:#0f2438;">New media inquiry</h1>
          <table style="width:100%;margin-top:18px;border-collapse:collapse;font-size:14px;line-height:1.45;">
            <tr><td style="width:120px;padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Name</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.name}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Outlet</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.outlet}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Need</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.need}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Deadline</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.deadline}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;">Email</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.email}</td></tr>
            <tr><td style="padding:8px 0;border-top:1px solid #fff5f7;color:#061532;font-weight:700;vertical-align:top;">Message</td><td style="padding:8px 0;border-top:1px solid #fff5f7;">${safe.message}</td></tr>
          </table>
        </div>
      </div>
    `,
  });
}
