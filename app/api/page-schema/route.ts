import { NextResponse } from "next/server";
import { staticPageCatalog } from "@/lib/cms/staticPages";
import { connectDb } from "@/lib/db/mongoose";
import { StaticPageModel } from "@/lib/models/StaticPage";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") || "/";
  if (!staticPageCatalog().some((page) => page.path === path)) {
    return NextResponse.json({ managed: false, schema: null });
  }
  try {
    await connectDb();
    const doc = await StaticPageModel.findOne({ path }).select("seo.schemaMarkup").lean();
    const text = String(doc?.seo?.schemaMarkup || "").trim();
    if (!text) return NextResponse.json({ managed: true, schema: null });
    return NextResponse.json({ managed: true, schema: JSON.parse(text) });
  } catch {
    return NextResponse.json({ managed: true, schema: null });
  }
}
