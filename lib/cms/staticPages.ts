import routeSchemaMeta from "@/data/routeSchemaMeta.json";
import staticPageFaqs from "@/data/staticPageFaqs.json";
import staticPageImages from "@/data/staticPageImages.json";
import { SITEMAP_GROUPS } from "@/data/sitemapData";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { emptySeo, type SeoFields } from "@/lib/cms/types";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { connection } from "next/server";
import { withCanonical } from "@/lib/cms/validate";
import { plainQuestion } from "@/lib/cms/faqText";
import { connectDb } from "@/lib/db/mongoose";
import { StaticPageModel } from "@/lib/models/StaticPage";

export type PageFaq = { question: string; answer: string };

type RouteMeta = { title?: string; description?: string };

const EXTRA_PAGES: { href: string; label: string }[] = [
  { href: "/editorial-policy", label: "Editorial Policy" },
];

export function staticPageCatalog() {
  const seen = new Set<string>();
  const pages: { path: string; label: string }[] = [];
  for (const group of SITEMAP_GROUPS) {
    for (const item of group.items) {
      if (seen.has(item.href)) continue;
      seen.add(item.href);
      pages.push({ path: item.href, label: item.label });
    }
  }
  for (const item of EXTRA_PAGES) {
    if (seen.has(item.href)) continue;
    pages.push({ path: item.href, label: item.label });
  }
  return pages;
}

export function defaultSeoForPath(path: string, label = ""): SeoFields {
  const meta = (routeSchemaMeta as Record<string, RouteMeta>)[path];
  const title = meta?.title?.trim() || label;
  const description = meta?.description?.trim() || "";
  const image = (staticPageImages as Record<string, string>)[path] || "";
  return {
    ...emptySeo(),
    metaTitle: title,
    metaDescription: description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  };
}

export function defaultFaqsForPath(path: string): PageFaq[] {
  const items = (staticPageFaqs as Record<string, PageFaq[]>)[path];
  return Array.isArray(items) ? items : [];
}

export function faqSchema(path: string, faqs: PageFaq[]) {
  const items = faqs.filter((item) => item.question.trim() && item.answer.trim());
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.trim(),
      },
    })),
  };
}

export async function ensureStaticPages() {
  await connectDb();
  const existing = new Set(
    (await StaticPageModel.find().select("path").lean()).map((doc) => doc.path),
  );
  const pages = staticPageCatalog();
  const missing = pages.filter((page) => !existing.has(page.path));
  if (missing.length) {
    await StaticPageModel.insertMany(
      missing.map((page) => ({
        path: page.path,
        label: page.label,
        seo: withCanonical(defaultSeoForPath(page.path, page.label), page.path),
        faqs: defaultFaqsForPath(page.path),
      })),
    );
  }
  for (const page of pages.filter((item) => existing.has(item.path))) {
    const doc = await StaticPageModel.findOne({ path: page.path });
    if (!doc) continue;
    let changed = false;
    if (!doc.label) {
      doc.label = page.label;
      changed = true;
    }
    if (!doc.seo?.metaTitle) {
      doc.seo = withCanonical(defaultSeoForPath(page.path, page.label), page.path);
      changed = true;
    }
    if (!doc.seo?.ogImage && !doc.seo?.twitterImage) {
      const image = (staticPageImages as Record<string, string>)[page.path] || "";
      if (image) {
        doc.seo.ogImage = image;
        doc.seo.twitterImage = image;
        changed = true;
      }
    }
    if (!doc.faqs?.length) {
      const faqs = defaultFaqsForPath(page.path);
      if (faqs.length) {
        doc.faqs = faqs;
        changed = true;
      }
    }
    if (changed) {
      doc.markModified("seo");
      await doc.save();
    }
  }
}

export async function loadStaticPage(path: string) {
  if (!process.env.MONGODB_URI) return null;
  try {
    await connectDb();
    const doc = await StaticPageModel.findOne({ path }).lean();
    return doc as { seo?: Partial<SeoFields>; faqs?: PageFaq[] } | null;
  } catch {
    return null;
  }
}

export function staticPageCacheTag(path: string) {
  return `static-page:${path}`;
}

function plainSeo(value: Partial<SeoFields> | null | undefined): SeoFields | null {
  if (!value?.metaTitle && !value?.metaDescription) return null;
  const blank = emptySeo();
  return {
    metaTitle: String(value.metaTitle ?? ""),
    metaDescription: String(value.metaDescription ?? ""),
    metaKeywords: String(value.metaKeywords ?? ""),
    canonicalUrl: String(value.canonicalUrl ?? ""),
    ogTitle: String(value.ogTitle ?? ""),
    ogDescription: String(value.ogDescription ?? ""),
    ogImage: String(value.ogImage ?? ""),
    twitterTitle: String(value.twitterTitle ?? ""),
    twitterDescription: String(value.twitterDescription ?? ""),
    twitterImage: String(value.twitterImage ?? ""),
    noIndex: Boolean(value.noIndex),
    noFollow: Boolean(value.noFollow),
    schemaMarkup: String(value.schemaMarkup ?? blank.schemaMarkup),
  };
}

async function loadCachedSeo(path: string) {
  "use cache";
  cacheTag(staticPageCacheTag(path));
  cacheLife("seconds");
  const doc = await loadStaticPage(path);
  return plainSeo(doc?.seo);
}

export async function loadCachedFaqs(path: string): Promise<PageFaq[]> {
  await connection();
  if (!staticPageCatalog().some((page) => page.path === path)) return [];
  const doc = await loadStaticPage(path);
  return (doc?.faqs || [])
    .map((item) => ({
      question: plainQuestion(String(item?.question || "")),
      answer: String(item?.answer || ""),
    }))
    .filter((item) => item.question.trim() && item.answer.trim());
}

export function refreshStaticPage(path: string) {
  revalidateTag(staticPageCacheTag(path), { expire: 0 });
}

export async function resolveStaticMetadata(
  path: string,
  fallback: { title: string; description: string },
) {
  await connection();
  let seo: Partial<SeoFields> | null = null;
  try {
    seo = await loadCachedSeo(path);
  } catch {
    seo = null;
  }
  return buildPageMetadata({
    path,
    seo,
    fallbackTitle: fallback.title,
    fallbackDescription: fallback.description,
  });
}
