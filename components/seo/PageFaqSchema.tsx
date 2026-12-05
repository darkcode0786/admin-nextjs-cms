import { headers } from "next/headers";
import { connection } from "next/server";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema, loadCachedFaqs } from "@/lib/cms/staticPages";

export default async function PageFaqSchema() {
  await connection();
  const pathname = (await headers()).get("x-pathname") || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path.startsWith("/admin")) return null;
  try {
    const faqs = await loadCachedFaqs(path);
    const schema = faqSchema(path, faqs);
    if (!schema) return null;
    return <JsonLd data={schema} />;
  } catch {
    return null;
  }
}
