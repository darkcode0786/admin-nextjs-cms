"use client";

import { useEffect, useState } from "react";

const input =
  "w-full rounded-xl border border-rose/25 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose";

type LibraryImage = { url: string; path: string };

export default function ImageField({
  label,
  value,
  folder,
  onChange,
}: {
  label: string;
  value: string;
  folder: "blogs" | "locations" | "general";
  onChange: (value: string) => void;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<LibraryImage[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    fetch("/api/admin/upload")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load images");
        if (active) setImages(data.images || []);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open]);

  async function upload(file: File) {
    setBusy(true);
    setError("");
    const body = new FormData();
    body.set("file", file);
    body.set("folder", folder);
    const response = await fetch("/api/admin/upload", { method: "POST", body });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(data.error || "Upload failed");
      return;
    }
    onChange(data.url);
    setImages((current) => [{ url: data.url, path: data.url }, ...current.filter((image) => image.url !== data.url)]);
  }

  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-24 w-24 rounded-xl border border-rose/20 object-cover" />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-dashed border-rose/30 bg-pink text-xs text-ink/50">No image</div>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <input className={input} value={value} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/..." />
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setError("");
              setOpen(true);
            }}
            className="inline-flex cursor-pointer items-center rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark disabled:opacity-60"
          >
            {busy ? "Uploading…" : value ? "Change" : "Choose image"}
          </button>
          {error && !open && <p className="text-xs font-semibold text-rose">{error}</p>}
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4">
          <div className="flex max-h-[80vh] w-full max-w-3xl flex-col rounded-2xl bg-white p-5 shadow-[0_16px_40px_rgba(6,21,50,0.18)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-ink">Choose an image</p>
                <p className="text-sm text-ink/70">Select an uploaded image or add a new one.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-rose/30 bg-white px-4 py-2 text-sm font-semibold text-ink">
                Close
              </button>
            </div>
            <div className="mt-4">
              <label className={`inline-flex cursor-pointer items-center rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark ${busy ? "pointer-events-none opacity-60" : ""}`}>
                {busy ? "Uploading…" : "Upload new image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={busy}
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void upload(file);
                    event.target.value = "";
                  }}
                />
              </label>
            </div>
            {error ? <p className="mt-3 text-xs font-semibold text-rose">{error}</p> : null}
            <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
              {loading ? <p className="text-sm text-ink/70">Loading images…</p> : null}
              {!loading && images.length === 0 ? <p className="text-sm text-ink/70">No uploaded images yet.</p> : null}
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {images.map((image) => {
                  const selected = image.url === value;
                  return (
                    <button
                      key={image.url}
                      type="button"
                      onClick={() => {
                        onChange(image.url);
                        setOpen(false);
                      }}
                      className={`overflow-hidden rounded-xl border bg-pink ${selected ? "border-rose ring-2 ring-rose" : "border-rose/20"}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.url} alt="" className="aspect-square w-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
