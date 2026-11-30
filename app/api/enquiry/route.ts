import { NextResponse } from "next/server";
import { parseEnquiry, sendEnquiryEmails } from "@/lib/enquiry";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  try {
    const enquiry = parseEnquiry(body);
    await sendEnquiryEmails(enquiry);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = (error as { status?: number }).status || 500;
    const message = error instanceof Error ? error.message : "Could not send your enquiry.";
    return NextResponse.json({ error: message }, { status });
  }
}
