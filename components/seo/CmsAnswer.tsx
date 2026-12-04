"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export function visibleHtml(value: string) {
  return value
    .replace(/<a\s+href="([^"]*)"[^>]*>/gi, (_match, href: string) => {
      const safe = href.startsWith("/") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")
        ? href
        : "#";
      return `<a href="${safe}" class="font-semibold text-blue underline">`;
    })
    .replace(/<(?!\/?a\b)[^>]*>/gi, "");
}

export function useCmsFaqMap() {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const [map, setMap] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancel = false;
    fetch(`/api/page-faq?path=${encodeURIComponent(path)}`)
      .then((response) => response.json())
      .then((data) => {
        if (cancel || !Array.isArray(data.faqs)) return;
        const next: Record<string, string> = {};
        for (const item of data.faqs) {
          if (item?.question && item?.answer) next[String(item.question).trim()] = String(item.answer);
        }
        setMap(next);
      })
      .catch(() => {
        if (!cancel) setMap({});
      });
    return () => {
      cancel = true;
    };
  }, [path]);

  return map;
}

export function CmsAnswer({ question, fallback }: { question: string; fallback: ReactNode }) {
  const html = useCmsFaqMap()[question.trim()];
  if (!html) return <>{fallback}</>;
  return <span dangerouslySetInnerHTML={{ __html: visibleHtml(html) }} />;
}
