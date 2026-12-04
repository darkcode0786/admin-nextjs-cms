"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LuEye, LuPencil } from "react-icons/lu";

type Item = {
  path: string;
  label: string;
  seoStatus: "complete" | "missing";
  faqCount: number;
  saved: boolean;
};

const pageSize = 10;

export default function AdminPagesPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/pages")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load pages");
        setItems(data.items || []);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  const visible = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.path.toLowerCase().includes(q);
  });
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const current = Math.min(page, pages);
  const slice = visible.slice((current - 1) * pageSize, current * pageSize);

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Static pages</h1>
        <p className="mt-1 text-sm text-ink/70">SEO and FAQs for the fixed website pages. Titles and FAQs already on the site are filled in.</p>
      </div>
      <input
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(1);
        }}
        placeholder="Search pages"
        className="w-full max-w-md rounded-xl border border-rose/25 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose"
      />
      {error ? <p className="text-sm font-semibold text-rose">{error}</p> : null}
      <div className="overflow-hidden rounded-2xl border border-rose/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-pink text-xs font-bold tracking-wide text-rose uppercase">
            <tr>
              <th className="px-4 py-3">Page</th>
              <th className="px-4 py-3">SEO</th>
              <th className="px-4 py-3">FAQs</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((item) => (
              <tr key={item.path} className="border-t border-rose/10">
                <td className="px-4 py-3">
                  <p className="font-semibold text-ink">{item.label}</p>
                  <p className="text-xs text-ink/60">{item.path}</p>
                </td>
                <td className="px-4 py-3 text-ink/80">{item.seoStatus === "complete" ? "Filled" : "Missing"}</td>
                <td className="px-4 py-3 text-ink/80">{item.faqCount}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/pages/edit?path=${encodeURIComponent(item.path)}`}
                      title="Edit"
                      aria-label="Edit"
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-rose/30 text-rose"
                    >
                      <LuPencil />
                    </Link>
                    <a
                      href={item.path}
                      target="_blank"
                      rel="noreferrer"
                      title="View page"
                      aria-label="View page"
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-rose/30 text-blue"
                    >
                      <LuEye />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm">
        <p>{visible.length} total</p>
        <div className="flex gap-2">
          <button type="button" disabled={current <= 1} onClick={() => setPage(current - 1)} className="rounded-full border border-rose/30 px-3 py-1 disabled:opacity-40">Previous</button>
          <span>{current} / {pages}</span>
          <button type="button" disabled={current >= pages} onClick={() => setPage(current + 1)} className="rounded-full border border-rose/30 px-3 py-1 disabled:opacity-40">Next</button>
        </div>
      </div>
    </section>
  );
}
