"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { faqAnswerHtml, plainQuestion } from "@/lib/cms/faqText";

export function visibleHtml(value: string) {
  return faqAnswerHtml(value);
}

export type CmsFaq = { question: string; answer: string };

export function useCmsFaqs(): CmsFaq[] | null {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const [faqs, setFaqs] = useState<CmsFaq[] | null>(null);

  useEffect(() => {
    let cancel = false;
    fetch(`/api/page-faq?path=${encodeURIComponent(path)}`)
      .then((response) => response.json())
      .then((data) => {
        if (cancel || !Array.isArray(data.faqs)) return;
        setFaqs(
          data.faqs
            .filter((item: CmsFaq) => item?.question?.trim() && item?.answer?.trim())
            .map((item: CmsFaq) => ({ question: plainQuestion(String(item.question)), answer: String(item.answer) }))
            .filter((item: CmsFaq) => item.question && item.answer.trim()),
        );
      })
      .catch(() => {
        if (!cancel) setFaqs(null);
      });
    return () => {
      cancel = true;
    };
  }, [path]);

  return faqs;
}

export function useCmsFaqMap() {
  const faqs = useCmsFaqs();
  const map: Record<string, string> = {};
  for (const item of faqs || []) map[item.question] = item.answer;
  return map;
}

export function CmsAnswer({ question, fallback }: { question: string; fallback: ReactNode }) {
  const html = useCmsFaqMap()[question.trim()];
  if (!html) return <>{fallback}</>;
  return <span dangerouslySetInnerHTML={{ __html: visibleHtml(html) }} />;
}
