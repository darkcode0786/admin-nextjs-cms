"use client";

import { isValidElement, useState, type ReactNode } from "react";
import { FaChevronDown } from "react-icons/fa";
import JsonLd from "@/components/seo/JsonLd";
import { useCmsFaqs, visibleHtml } from "@/components/seo/CmsAnswer";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

function extractText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function FaqCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? "border-[#fbcfe0] shadow-[0_8px_24px_rgba(232,62,116,0.1)] ring-1 ring-[#fecdd3]/40"
          : "border-[#fde2ec] hover:border-[#f8b4cb]"
      }`}
    >
      <button
        type="button"
        suppressHydrationWarning
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-5.5"
      >
        <span className="font-serif text-[1rem] font-semibold text-black sm:text-[1.0625rem]">
          {item.question}
        </span>
        <span
          className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen
              ? "rotate-180 bg-[#ffe4ee] text-rose"
              : "bg-[#fff0f5] text-black"
          }`}
        >
          <FaChevronDown className="size-3" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#fde8ef] px-5 pt-3 pb-5 text-[13.5px] leading-relaxed text-black sm:px-5.5 sm:text-[14px] [&_b]:font-bold [&_li]:mt-1.5 [&_ol]:mt-2.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-bold [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-5">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Single-open smooth FAQ accordion. Pass one column or split left/right. */
export function FaqAccordion({
  items,
  leftItems,
  rightItems,
  includeSchema = false,
}: {
  items?: FaqItem[];
  leftItems?: FaqItem[];
  rightItems?: FaqItem[];
  includeSchema?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(leftItems || rightItems ? "left-0" : "faq-0");
  const cms = useCmsFaqs();
  const cmsItems: FaqItem[] | null = cms?.length
    ? cms.map((item) => ({
        question: item.question,
        answer: <span dangerouslySetInnerHTML={{ __html: visibleHtml(item.answer) }} />,
      }))
    : null;
  if (cmsItems) {
    const mid = Math.ceil(cmsItems.length / 2);
    leftItems = leftItems || rightItems ? cmsItems.slice(0, mid) : undefined;
    rightItems = leftItems ? cmsItems.slice(mid) : rightItems;
    items = leftItems ? undefined : cmsItems;
  }

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const allFaqs = leftItems || rightItems
    ? [...(leftItems ?? []), ...(rightItems ?? [])]
    : items ?? [];

  const schemaEntities = includeSchema
    ? allFaqs
        .map((faq) => ({
          question: faq.question.trim(),
          answer: extractText(faq.answer).replace(/\s+/g, " ").trim(),
        }))
        .filter((faq) => faq.question && faq.answer)
    : [];

  const faqSchema =
    schemaEntities.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: schemaEntities.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  if (leftItems || rightItems) {
    return (
      <>
        {faqSchema ? <JsonLd data={faqSchema} /> : null}
        <div className="mt-8 grid grid-cols-1 items-start gap-3.5 lg:grid-cols-2 lg:gap-5">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            {(leftItems ?? []).map((faq, idx) => {
              const id = `left-${idx}`;
              return (
                <FaqCard
                  key={id}
                  item={faq}
                  isOpen={openId === id}
                  onToggle={() => toggle(id)}
                />
              );
            })}
          </div>
          <div className="flex flex-col gap-3 sm:gap-3.5">
            {(rightItems ?? []).map((faq, idx) => {
              const id = `right-${idx}`;
              return (
                <FaqCard
                  key={id}
                  item={faq}
                  isOpen={openId === id}
                  onToggle={() => toggle(id)}
                />
              );
            })}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <div className="mt-8 flex flex-col gap-3 sm:gap-3.5">
        {(items ?? []).map((faq, idx) => {
          const id = `faq-${idx}`;
          return (
            <FaqCard
              key={id}
              item={faq}
              isOpen={openId === id}
              onToggle={() => toggle(id)}
            />
          );
        })}
      </div>
    </>
  );
}
