import { NextResponse } from "next/server";
import type { BlogPostData } from "@/data/blogTypes";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/cms/http";
import { invalidateCmsCache } from "@/lib/cms/public";
import { seoIsComplete } from "@/lib/cms/types";
import { assertSlug, assertStatus, normalizeSeo, readPage, withCanonical, withShareImage } from "@/lib/cms/validate";
import { connectDb } from "@/lib/db/mongoose";
import { BLOG_POSTS } from "@/data/blogs";
import { BLOG_TOPICS, resolveBlogCategory } from "@/data/blogListing";
import { BlogModel } from "@/lib/models/Blog";

function summary(doc: {
  _id: unknown;
  slug: string;
  status: string;
  author?: string;
  content: BlogPostData;
  seo?: { metaTitle?: string; metaDescription?: string };
  createdAt?: Date;
  updatedAt?: Date;
}) {
  return {
    id: String(doc._id),
    slug: doc.slug,
    status: doc.status,
    author: doc.author || "Dr. Mona Dahiya",
    title: doc.content?.hero?.title || doc.slug,
    category: resolveBlogCategory(doc.slug, doc.content?.meta?.tags),
    image: doc.content?.meta?.image?.src || "",
    seoStatus: seoIsComplete(doc.seo) ? "complete" : "missing",
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function GET(request: Request) {
  try {
    await requireAdmin();
    await connectDb();
    const { page, pageSize, searchParams } = readPage(request.url);
    const q = searchParams.get("q")?.trim();
    const status = searchParams.get("status");
    const category = searchParams.get("category")?.trim();
    const filter: Record<string, unknown> = {};
    if (status === "draft" || status === "published") filter.status = status;
    if (q) {
      filter.$or = [
        { slug: { $regex: q, $options: "i" } },
        { "content.hero.title": { $regex: q, $options: "i" } },
      ];
    }
    const docs = await BlogModel.find(filter).sort({ updatedAt: -1 }).lean();
    const matched = docs.filter((doc) => {
      if (!category) return true;
      return resolveBlogCategory(doc.slug, (doc.content as BlogPostData)?.meta?.tags) === category;
    });
    const start = (page - 1) * pageSize;
    return NextResponse.json({
      items: matched.slice(start, start + pageSize).map((doc) => summary(doc as never)),
      total: matched.length,
      page,
      pageSize,
      categories: BLOG_TOPICS.map((topic) => topic.title),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    await connectDb();
    const body = await request.json();
    const content = body.content as BlogPostData;
    const slug = String(body.slug || content?.slug || "").trim();
    assertSlug(slug);
    const status = assertStatus(String(body.status || "draft"));
    if (!content?.hero?.title?.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }
    if (!Array.isArray(content.sections)) {
      return NextResponse.json({ error: "Sections must be an array" }, { status: 400 });
    }
    const exists = await BlogModel.exists({ slug });
    const staticExists = BLOG_POSTS.some((post) => post.slug === slug);
    if (exists || staticExists) {
      return NextResponse.json({ error: `A blog with this slug already exists: ${slug}` }, { status: 409 });
    }
    const seo = withShareImage(withCanonical(normalizeSeo(body.seo), `/blog/${slug}`), content.meta?.image?.src);
    content.slug = slug;
    if (seo.metaTitle) content.metadata = { ...content.metadata, title: seo.metaTitle };
    if (seo.metaDescription) {
      content.metadata = { ...content.metadata, description: seo.metaDescription };
    }
    const doc = await BlogModel.create({
      slug,
      status,
      author: String(body.author || "Dr. Mona Dahiya"),
      content,
      seo,
    });
    invalidateCmsCache();
    return NextResponse.json({ id: String(doc._id) }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
