import type { Metadata } from "next";
import type { SeoFields } from "./types";

const LIVE_SITE = "https://drmonadahiya.com";

function siteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || LIVE_SITE).replace(/\/+$/, "");
  if (/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(raw)) return LIVE_SITE;
  return raw;
}

function absoluteUrl(value: string) {
  if (!value) return "";
  const local = value.match(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(\/.*)?$/i);
  if (local) return `${siteUrl()}${local[1] || ""}`;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  const base = siteUrl();
  if (!base) return value;
  return `${base}${value.startsWith("/") ? value : `/${value}`}`;
}

export function withTrailingSlash(url: string) {
  if (!url) return url;
  const hashAt = url.indexOf("#");
  const hash = hashAt >= 0 ? url.slice(hashAt) : "";
  const withoutHash = hashAt >= 0 ? url.slice(0, hashAt) : url;
  const queryAt = withoutHash.indexOf("?");
  const query = queryAt >= 0 ? withoutHash.slice(queryAt) : "";
  const base = queryAt >= 0 ? withoutHash.slice(0, queryAt) : withoutHash;
  if (!base || base.endsWith("/")) return url;
  return `${base}/${query}${hash}`;
}

function clip(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

export function buildPageMetadata(input: {
  path: string;
  seo?: Partial<SeoFields> | null;
  fallbackTitle: string;
  fallbackDescription: string;
  fallbackImage?: string;
  ogType?: "website" | "article";
}): Metadata {
  const seo = input.seo ?? {};
  const title = seo.metaTitle?.trim() || input.fallbackTitle || "Dr. Mona Dahiya";
  const description = clip(
    seo.metaDescription?.trim() || input.fallbackDescription || input.fallbackTitle || "",
    160,
  );
  const storedCanonical = seo.canonicalUrl?.trim() || "";
  const canonical = withTrailingSlash(
    absoluteUrl(storedCanonical) || (siteUrl() ? `${siteUrl()}${input.path}` : input.path),
  );
  const image = seo.ogImage?.trim() || input.fallbackImage || "";
  const twitterImage = seo.twitterImage?.trim() || image;
  const keywords = seo.metaKeywords
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    title,
    description,
    keywords: keywords && keywords.length > 0 ? keywords : undefined,
    alternates: { canonical },
    robots: {
      index: !seo.noIndex,
      follow: !seo.noFollow,
    },
    openGraph: {
      title: seo.ogTitle?.trim() || title,
      description: seo.ogDescription?.trim() || description,
      url: canonical,
      type: input.ogType ?? "website",
      images: image ? [{ url: absoluteUrl(image) }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle?.trim() || title,
      description: seo.twitterDescription?.trim() || description,
      images: twitterImage ? [absoluteUrl(twitterImage)] : undefined,
    },
  };
}
