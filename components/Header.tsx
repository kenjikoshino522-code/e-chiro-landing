"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CtaButton from "@/components/CtaButton";
import { LINE_URL } from "@/lib/constants";

const NAV_ITEMS = [
  { href: "/#echiro", label: "e-CHIROとは" },
  { href: "/#menu", label: "メニュー・料金" },
  { href: "/#booking", label: "場所・予約方法" },
  { href: "/#about", label: "施術者" },
  { href: "/business", label: "法人の方" },
  { href: "/manga", label: "マンガ" },
  { href: "/tshirts", label: "グッズ" },
];

const MOBILE_MENU_ID = "mobile-nav-panel";

function isCurrentPage(pathname: string | null, href: string) {
  // アンカーリンク（/#...）は現在地判定しない
  if (!pathname || href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ページ遷移したらメニューを閉じる
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // パネル外タップ・Escキーで閉じる
  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
        solid
          ? "border-b border-black/5 bg-white/95 shadow-lg backdrop-blur-md"
          : "border-b border-transparent bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/#top" className="flex min-h-11 shrink-0 items-center gap-2 py-2">
          <Image
            src="/images/logo-square.jpg"
            alt="e-CHIRO"
            width={36}
            height={36}
            className="rounded-md"
          />
          {/* 375px未満のスマホではメニューボタンと並べるとはみ出すため文字ロゴを隠す（画像のaltで名称は残る） */}
          <span className="text-lg font-extrabold tracking-tight text-brand-blue max-[374px]:hidden">
            e-CHIRO
          </span>
        </Link>

        <nav className="hidden items-center gap-5 whitespace-nowrap text-sm font-medium text-neutral-700 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-brand-blue">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            className={`flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-2 font-heading text-sm font-bold transition lg:hidden ${
              menuOpen
                ? "border-brand-blue bg-brand-blue/10 text-brand-blue"
                : "border-neutral-300 bg-white/80 text-neutral-800 hover:border-brand-blue hover:text-brand-blue"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              className="h-5 w-5"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
            <span>メニュー</span>
          </button>

          <CtaButton
            href={LINE_URL}
            variant="blue"
            className="flex min-h-11 items-center rounded-full px-4 py-2.5 text-sm font-bold sm:px-5"
          >
            LINEで相談
          </CtaButton>
        </div>
      </div>

      <nav
        id={MOBILE_MENU_ID}
        aria-label="サイト内メニュー"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-b border-black/10 bg-white shadow-xl lg:hidden"
      >
        <div className="h-1 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-yellow" aria-hidden="true" />
        <ul className="mx-auto max-w-6xl divide-y divide-neutral-100 px-4 py-2 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const current = isCurrentPage(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-between gap-3 py-3 text-base transition hover:text-brand-blue ${
                    current ? "font-bold text-brand-blue" : "font-medium text-neutral-800"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {current && (
                      <span className="h-4 w-1 rounded-full bg-brand-yellow" aria-hidden="true" />
                    )}
                    {item.label}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-4 w-4 shrink-0 ${current ? "text-brand-blue" : "text-neutral-400"}`}
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
