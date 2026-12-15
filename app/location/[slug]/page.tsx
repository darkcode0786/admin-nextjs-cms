import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPageView from "@/components/sections/location-detail/LocationPageView";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { locationSchemaMarkup } from "@/lib/cms/locationSchema";
import { getPublicLocation } from "@/lib/cms/public";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublicLocation(slug);
  if (!page) return {};
  return buildPageMetadata({
    path: `/location/${slug}`,
    seo: page.seo,
    fallbackTitle: page.content.metadata?.title || page.content.hero.title,
    fallbackDescription:
      page.content.metadata?.description ||
      `${page.content.hero.descriptionPrefix} ${page.content.hero.highlightLocation}`.trim(),
    fallbackImage: page.content.hero.image,
  });
}

export default async function LocationSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPublicLocation(slug);
  if (!page) notFound();
  const city = page.region === "Greater Noida" ? "Noida" : page.region || "Noida";
  const markup =
    page.seo.schemaMarkup.trim() ||
    locationSchemaMarkup({
      slug,
      title: page.seo.metaTitle || page.content.metadata?.title || page.content.hero.title,
      description: page.seo.metaDescription || page.content.metadata?.description || "",
      area: page.content.hero.highlightLocation || page.content.hero.title,
      city,
    });
  let schema: Record<string, unknown> | null = null;
  try {
    schema = JSON.parse(markup) as Record<string, unknown>;
  } catch {
    schema = null;
  }
  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <LocationPageView page={page.content} />
    </>
  );
}
