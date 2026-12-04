"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { LuLink } from "react-icons/lu";
import { getSiteUrl } from "@/data/sitemapData";

const fieldClass =
  "w-full rounded-xl border border-rose/25 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose";

export type LinkedTextHandle = { openLink: () => void };

const LinkedTextField = forwardRef<LinkedTextHandle, {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  autoFocus?: boolean;
  hideButton?: boolean;
  onFocus?: () => void;
}>(function LinkedTextField({
  value,
  onChange,
  placeholder,
  multiline = false,
  autoFocus = false,
  hideButton = false,
  onFocus,
}, forwarded) {
  const ref = useRef<HTMLDivElement>(null);
  const siteUrl = getSiteUrl();
  const [linkBox, setLinkBox] = useState<{ value: string; custom: boolean } | null>(null);
  const rangeRef = useRef<Range | null>(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value;
  }, [value]);

  function remember() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !ref.current?.contains(sel.anchorNode)) return;
    rangeRef.current = sel.getRangeAt(0).cloneRange();
  }

  function openLink() {
    setLinkBox({ value: "/", custom: false });
  }

  useImperativeHandle(forwarded, () => ({ openLink }));

  function applyLink(href: string) {
    const field = ref.current;
    const range = rangeRef.current;
    if (!field || !range) return;
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    document.execCommand("createLink", false, href);
    onChange(field.innerHTML);
  }

  return (
    <div className="space-y-2">
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label={placeholder}
        data-placeholder={placeholder}
        autoFocus={autoFocus}
        onFocus={onFocus}
        onMouseUp={remember}
        onKeyUp={remember}
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        className={`${fieldClass} whitespace-pre-wrap [&:empty]:before:text-ink/40 [&:empty]:before:content-[attr(data-placeholder)] [&_a]:font-semibold [&_a]:text-rose [&_a]:underline ${multiline ? "min-h-24" : "min-h-11"}`}
      />
      {hideButton ? null : (
        <button type="button" onClick={openLink} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-rose/30 px-3 text-xs font-semibold text-rose">
          <LuLink className="size-3.5" /> Add link
        </button>
      )}
      {linkBox ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 px-4">
          <form
            className="w-full max-w-md rounded-2xl border border-rose/20 bg-white p-5 shadow-lg"
            onSubmit={(event) => {
              event.preventDefault();
              const raw = linkBox.value.trim();
              const href = !raw
                ? ""
                : linkBox.custom || /^https?:\/\//i.test(raw)
                  ? raw
                  : raw.startsWith("/") ? raw : `/${raw}`;
              if (href) applyLink(href);
              setLinkBox(null);
            }}
          >
            <h2 className="text-lg font-semibold text-ink">Link address</h2>
            <p className="mt-1 text-sm text-ink/70">
              {linkBox.custom
                ? "Enter the full address, including https://."
                : "Add the page path. It opens on this website."}
            </p>
            {linkBox.custom ? (
              <input
                autoFocus
                value={linkBox.value}
                onChange={(event) => setLinkBox({ ...linkBox, value: event.target.value })}
                placeholder="https://"
                className="mt-4 w-full rounded-xl border border-rose/25 px-3 py-2 text-sm text-ink outline-none focus:border-rose"
              />
            ) : (
              <div className="mt-4 flex overflow-hidden rounded-xl border border-rose/25 focus-within:border-rose">
                <span className="shrink-0 bg-pink px-3 py-2 text-sm text-ink/70">{siteUrl}</span>
                <input
                  autoFocus
                  value={linkBox.value}
                  onChange={(event) => setLinkBox({ ...linkBox, value: event.target.value })}
                  placeholder="/blog"
                  className="w-full px-3 py-2 text-sm text-ink outline-none"
                />
              </div>
            )}
            <button
              type="button"
              className="mt-3 text-sm font-semibold text-rose"
              onClick={() => setLinkBox({ ...linkBox, custom: !linkBox.custom, value: linkBox.custom ? "/" : "" })}
            >
              {linkBox.custom ? "Use a page on this website" : "Use a custom link"}
            </button>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className="rounded-full border border-rose/30 px-4 py-2 text-sm font-semibold text-ink" onClick={() => setLinkBox(null)}>Cancel</button>
              <button type="submit" className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark">Add link</button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
});

export default LinkedTextField;
