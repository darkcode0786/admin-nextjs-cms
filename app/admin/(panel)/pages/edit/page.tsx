"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SeoFieldsForm from "@/components/admin/SeoFieldsForm";
import LinkedTextField, { type LinkedTextHandle } from "@/components/admin/LinkedTextField";
import { LuLink, LuPlus, LuTrash2, LuX } from "react-icons/lu";
import { emptySeo, type SeoFields } from "@/lib/cms/types";
import ConsentCheckbox from "@/components/ui/ConsentCheckbox";

const actionButton = "inline-flex h-8 items-center gap-1.5 rounded-full border border-rose/30 bg-white px-3 text-xs font-semibold text-rose";

const PAGES_WITHOUT_FAQ_SECTION = new Set([
  "/blog",
  "/editorial-policy",
  "/gallery",
  "/location",
  "/news-and-media",
  "/press-and-media-kit",
  "/second-opinion-failed-ivf",
  "/sitemap",
]);

type Faq = { question: string; answer: string };

function FaqFields({
  faq,
  onChange,
  onRemove,
  onAdd,
  onCancel,
  autoFocus = false,
}: {
  faq: Faq;
  onChange: (faq: Faq) => void;
  onRemove?: () => void;
  onAdd?: () => void;
  onCancel?: () => void;
  autoFocus?: boolean;
}) {
  const answerRef = useRef<LinkedTextHandle>(null);
  return (
    <div className="space-y-2">
      <input
        autoFocus={autoFocus}
        value={faq.question.replace(/<[^>]+>/g, "")}
        placeholder="Question"
        onChange={(event) => onChange({ ...faq, question: event.target.value })}
        className="w-full rounded-xl border border-rose/25 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose"
      />
      <LinkedTextField
        ref={answerRef}
        hideButton
        multiline
        value={faq.answer}
        placeholder="Answer"
        onChange={(answer) => onChange({ ...faq, answer })}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={actionButton}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => answerRef.current?.openLink()}
        >
          <LuLink className="size-3.5" /> Add link
        </button>
        {onRemove ? (
          <button type="button" className={actionButton} onClick={onRemove}>
            <LuTrash2 className="size-3.5" /> Remove
          </button>
        ) : null}
        {onAdd ? (
          <button type="button" className={actionButton} onClick={onAdd}>
            <LuPlus className="size-3.5" /> Add to list
          </button>
        ) : null}
        {onCancel ? (
          <button type="button" className={actionButton} onClick={onCancel}>
            <LuX className="size-3.5" /> Cancel
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default function EditStaticPage() {
  return (
    <Suspense fallback={<p className="text-sm text-ink/70">Loading…</p>}>
      <EditStaticPageForm />
    </Suspense>
  );
}

function EditStaticPageForm() {
  const router = useRouter();
  const path = useSearchParams().get("path") || "";
  const [label, setLabel] = useState("");
  const [seo, setSeo] = useState<SeoFields>(emptySeo());
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [draft, setDraft] = useState<Faq | null>(null);
  const [pendingRemove, setPendingRemove] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!path) return;
    fetch(`/api/admin/pages/item?path=${encodeURIComponent(path)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load page");
        setLabel(data.label);
        setSeo({ ...emptySeo(), ...data.seo });
        setFaqs(data.faqs || []);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [path]);

  const [agreed, setAgreed] = useState(true);

  async function save() {
    setError("");
    setMessage("");
    if (!agreed) {
      setError("Please agree to the Terms and Conditions and Privacy Policy.");
      return;
    }
    const nextFaqs = draft?.question.trim() && draft.answer.trim() ? [...faqs, draft] : faqs;
    const response = await fetch("/api/admin/pages/item", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, seo, faqs: nextFaqs }),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Save failed");
      return;
    }
    setMessage("Saved");
  }

  if (!path) return <p className="text-sm text-rose">Choose a page from the list.</p>;
  if (loading) return <p className="text-sm text-ink/70">Loading…</p>;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{label}</h1>
          <p className="text-sm text-ink/60">{path}</p>
        </div>
        <div className="flex gap-2">
          <a href={path} target="_blank" rel="noreferrer" className="rounded-full border border-rose/30 px-4 py-2 text-sm font-semibold text-blue">View page</a>
          <button type="button" onClick={() => router.push("/admin/pages")} className="rounded-full border border-rose/30 px-4 py-2 text-sm font-semibold text-ink">Back</button>
          <button type="button" onClick={save} disabled={!agreed} className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark disabled:cursor-not-allowed disabled:opacity-50">Save</button>
        </div>
      </div>
      <ConsentCheckbox checked={agreed} onChange={setAgreed} />
      {message ? <p className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-blue">{message}</p> : null}
      {error ? <p className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-rose">{error}</p> : null}
      <SeoFieldsForm
        seo={seo}
        folder="general"
        onChange={setSeo}
        fallbackTitle={seo.metaTitle}
        fallbackDescription={seo.metaDescription}
      />
      {PAGES_WITHOUT_FAQ_SECTION.has(path) ? null : <section className="space-y-3 rounded-2xl border border-rose/15 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">FAQs</h2>
            <p className="text-sm text-ink/70">These questions are published as FAQ schema on this page.</p>
          </div>
          <button
            type="button"
            className="rounded-full bg-rose px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-dark"
            onClick={() => setDraft({ question: "", answer: "" })}
          >
            Add FAQ
          </button>
        </div>
        {draft ? (
          <div className="space-y-2 rounded-xl border border-rose bg-pink p-3">
            <p className="text-xs font-bold tracking-wide text-rose uppercase">New FAQ</p>
            <FaqFields
              faq={draft}
              autoFocus
              onChange={setDraft}
              onAdd={() => {
                if (!draft.question.trim() || !draft.answer.trim()) {
                  setError("Add both a question and an answer.");
                  return;
                }
                setError("");
                setFaqs([...faqs, { question: draft.question.trim(), answer: draft.answer.trim() }]);
                setDraft(null);
              }}
              onCancel={() => setDraft(null)}
            />
          </div>
        ) : null}
        {faqs.map((faq, index) => (
          <div key={index} className="space-y-2 rounded-xl border border-rose/15 p-3">
            <FaqFields
              faq={faq}
              onChange={(nextFaq) => {
                const next = [...faqs];
                next[index] = nextFaq;
                setFaqs(next);
              }}
              onRemove={() => setPendingRemove(index)}
            />
          </div>
        ))}
      </section>}
      {pendingRemove !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-[0_16px_40px_rgba(6,21,50,0.18)]">
            <p className="text-lg font-semibold text-ink">Remove this FAQ?</p>
            <p className="mt-2 text-sm text-ink">This question will be taken off the page when you save.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setPendingRemove(null)} className="rounded-full border border-rose/30 bg-white px-4 py-2 text-sm font-semibold text-ink">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  setFaqs(faqs.filter((_, item) => item !== pendingRemove));
                  setPendingRemove(null);
                }}
                className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
