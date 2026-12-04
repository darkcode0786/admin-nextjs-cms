import { NextResponse } from "next/server";
import { faqSchema, loadCachedFaqs, staticPageCatalog } from "@/lib/cms/staticPages";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") || "/";
  if (!staticPageCatalog().some((page) => page.path === path)) {
    return NextResponse.json({ schema: null });
  }
  try {
    const faqs = await loadCachedFaqs(path);
    return NextResponse.json({ schema: faqSchema(path, faqs), faqs });
  } catch {
    return NextResponse.json({ schema: null });
  }
}
