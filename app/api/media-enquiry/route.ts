import { NextResponse } from "next/server";
import { parseMediaEnquiry, sendMediaEnquiryEmail } from "@/lib/mediaEnquiry";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  try {
    const enquiry = parseMediaEnquiry(body);
    await sendMediaEnquiryEmail(enquiry);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = (error as { status?: number }).status || 500;
    const message = error instanceof Error ? error.message : "Could not send your enquiry.";
    return NextResponse.json({ error: message }, { status });
  }
}
