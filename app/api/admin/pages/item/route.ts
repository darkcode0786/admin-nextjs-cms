import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/cms/http";
import { ensureStaticPages, refreshStaticPage, staticPageCatalog, type PageFaq } from "@/lib/cms/staticPages";
import { emptySeo, type SeoFields } from "@/lib/cms/types";
import { normalizeSeo, withCanonical } from "@/lib/cms/validate";
import { plainQuestion } from "@/lib/cms/faqText";
import { connectDb } from "@/lib/db/mongoose";
import { StaticPageModel } from "@/lib/models/StaticPage";

function cleanFaqs(value: unknown): PageFaq[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      question: plainQuestion(String((item as PageFaq)?.question || "")),
      answer: String((item as PageFaq)?.answer || "").trim(),
    }))
    .filter((item) => item.question || item.answer);
}

export async function GET(request: Request) {
  try {
    await requireAdmin();
    const path = new URL(request.url).searchParams.get("path") || "";
    const page = staticPageCatalog().find((item) => item.path === path);
    if (!page) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    await ensureStaticPages();
    const doc = await StaticPageModel.findOne({ path }).lean();
    if (!doc) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    return NextResponse.json({
      path: doc.path,
      label: doc.label || page.label,
      seo: doc.seo,
      faqs: doc.faqs || [],
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const path = String(body.path || "");
    const page = staticPageCatalog().find((item) => item.path === path);
    if (!page) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    await connectDb();
    const seo = withCanonical(normalizeSeo({ ...emptySeo(), ...(body.seo as Partial<SeoFields>) }), path);
    const faqs = cleanFaqs(body.faqs);
    await StaticPageModel.findOneAndUpdate(
      { path },
      { path, label: page.label, seo, faqs },
      { upsert: true, new: true },
    );
    refreshStaticPage(path);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
