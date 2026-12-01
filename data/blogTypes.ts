import siteData from "./site.json";

export type InlineTextSegment =
  | string
  | {
      bold: string;
    }
  | {
      text: string;
      href: string;
      variant?: "default" | "heading" | "subheading";
    };

export type ArticleBlock =
  | {
      type: "paragraph";
      content: InlineTextSegment[];
      spacing?: "sm" | "md" | "lg";
    }
  | {
      type: "paragraphs";
      items: InlineTextSegment[][];
      spacing?: "normal" | "tight";
      topMargin?: "sm" | "md" | "lg";
    }
  | {
      type: "lead";
      text: InlineTextSegment[];
      spacing?: "sm" | "md" | "lg";
    }
  | {
      type: "subheading";
      id?: string;
      tocLabel?: string;
      content: InlineTextSegment[];
      first?: boolean;
    }
  | {
      type: "list";
      items: InlineTextSegment[][];
      spacing?: "sm" | "md";
      ordered?: boolean;
      checks?: boolean;
    }
  | {
      type: "table";
      headers: Array<string | InlineTextSegment[]>;
      rows: Array<Array<string | InlineTextSegment[]>>;
    }
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "faqs";
      items: {
        question: InlineTextSegment[];
        answer: InlineTextSegment[];
      }[];
    };

export type BlogSectionData = {
  id?: string;
  tocLabel?: string;
  heading?: InlineTextSegment[];
  blocks: ArticleBlock[];
};

export type BlogPostData = {
  slug: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    breadcrumbParent: { label: string; href: string };
    breadcrumbLabel: string;
    eyebrow: string;
    title: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    reviewLink: { label: string; href: string };
  };
  registration: {
    title: string;
    subtitle: string;
  };
  meta: {
    date: string;
    tags: string[];
    image?: {
      src: string;
      alt: string;
    };
  };
  sections: BlogSectionData[];
  consultation: {
    sectionId: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    consultationDuration: string;
    defaultClinic: string;
  };
};

export const DEFAULT_BLOG_POST: BlogPostData = (
  siteData.blogPosts as BlogPostData[]
)[0];
