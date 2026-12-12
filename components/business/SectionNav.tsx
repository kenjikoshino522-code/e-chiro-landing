"use client";

import { useEffect, useId, useRef, useState } from "react";

const SECTIONS = [
  { href: "#top", label: "トップ" },
  { href: "#issue", label: "課題" },
  { href: "#service", label: "サービス内容" },
  { href: "#benefit", label: "導入メリット" },
  { href: "#price", label: "料金" },
  { href: "#clients", label: "導入実績" },
  { href: "#reason", label: "選ばれる理由" },
  { href: "#flow", label: "導入の流れ" },
  { href: "#faq", label: "よくある質問" },
] as const;

export default function SectionNav() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div
      ref={rootRef}
      // スマホでは画面下の固定CTAバー（StickyMobileCta）の上に出す
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      <nav
        id={panelId}
        aria-label="ページ内目次"
        hidden={!open}
        className="mb-3 max-h-[70vh] w-60 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl"
      >
        <ul className="flex flex-col">
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                onClick={close}
                className="block rounded-xl px-4 py-2.5 text-sm font-bold text-neutral-800 transition-colors hover:bg-brand-blue/10 hover:text-brand-blue focus-visible:bg-brand-blue/10 focus-visible:outline-none"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li className="mt-1">
            <a
              href="#contact"
              onClick={close}
              className="block rounded-xl bg-brand-yellow px-4 py-2.5 text-center font-heading text-sm font-extrabold text-brand-blue transition-opacity hover:opacity-90"
            >
              お問い合わせ
            </a>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "目次を閉じる" : "目次を開く"}
        className="flex items-center gap-1.5 rounded-full bg-brand-blue px-5 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-brand-blue/30 transition-transform active:scale-95"
      >
        目次
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 transition-transform duration-200 ${open ? "" : "rotate-180"}`}
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}
