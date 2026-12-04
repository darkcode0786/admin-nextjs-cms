import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/cms/http";
import { ensureStaticPages, staticPageCatalog } from "@/lib/cms/staticPages";
import { seoIsComplete } from "@/lib/cms/types";
import { StaticPageModel } from "@/lib/models/StaticPage";

export async function GET() {
  try {
    await requireAdmin();
    await ensureStaticPages();
    const saved = await StaticPageModel.find().lean();
    const byPath = new Map(saved.map((doc) => [doc.path, doc]));
    const items = staticPageCatalog().flatMap((page) => {
      const doc = byPath.get(page.path);
      if (!doc) return [];
      return [{
        path: doc.path,
        label: doc.label || page.label,
        seoStatus: seoIsComplete(doc.seo) ? "complete" : "missing",
        faqCount: Array.isArray(doc.faqs) ? doc.faqs.length : 0,
      }];
    });
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}
