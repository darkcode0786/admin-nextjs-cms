import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPageView from "@/components/sections/blog/BlogPageView";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { getPublicBlog } from "@/lib/cms/public";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlog(slug);
  if (!post) return {};
  return buildPageMetadata({
    path: `/blog/${slug}`,
    seo: post.seo,
    fallbackTitle: post.content.metadata?.title || post.content.hero.title,
    fallbackDescription: post.content.metadata?.description || post.content.hero.title,
    fallbackImage: post.content.meta.image?.src,
    ogType: "article",
  });
}

export default async function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublicBlog(slug);
  if (!post) notFound();
  let schema: Record<string, unknown> | null = null;
  if (post.seo.schemaMarkup.trim()) {
    try {
      schema = JSON.parse(post.seo.schemaMarkup) as Record<string, unknown>;
    } catch {
      schema = null;
    }
  }
  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <BlogPageView post={post.content} />
    </>
  );
}
