import { headers } from "next/headers";
import { connection } from "next/server";
import JsonLd from "@/components/seo/JsonLd";
import { staticPageCatalog } from "@/lib/cms/staticPages";
import { connectDb } from "@/lib/db/mongoose";
import { StaticPageModel } from "@/lib/models/StaticPage";

export default async function PageSchema() {
  await connection();
  const pathname = (await headers()).get("x-pathname") || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path.startsWith("/admin")) return null;
  if (!staticPageCatalog().some((page) => page.path === path)) return null;

  try {
    await connectDb();
    const doc = await StaticPageModel.findOne({ path }).select("seo.schemaMarkup").lean();
    const text = String(doc?.seo?.schemaMarkup || "").trim();
    if (!text) return null;
    return <JsonLd data={JSON.parse(text) as Record<string, unknown>} />;
  } catch {
    return null;
  }
}
