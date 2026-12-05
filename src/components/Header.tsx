"use client";

import Link from "next/link";
import type { Ref } from "react";
import type { Language } from "@/content/about";

const LANG_OPTIONS: { id: Language; short: string; name: string }[] = [
  { id: "JP", short: "JP", name: "日本語 (Japan)" },
  { id: "ID", short: "ID", name: "Bahasa Indonesia" },
  { id: "EN", short: "EN", name: "English" },
];

const HEADER_COPY: Record<
  Language,
  { menu: string; contact: string; close: string }
> = {
  EN: {
    menu: "Menu",
    contact: "Contact",
    close: "Close",
  },
  JP: {
    menu: "メニュー",
    contact: "お問い合わせ",
    close: "閉じる",
  },
  ID: {
    menu: "Menu",
    contact: "Kontak",
    close: "Tutup",
  },
};

type HeaderProps = {
  lang: Language;
  onLang: (lang: Language) => void;
  overlayOpen: boolean;
  onHome: () => void;
  onMenu: () => void;
  onContact: () => void;
  onClose: () => void;
  dialRef: Ref<HTMLSpanElement>;
};

export default function Header({
  lang,
  onLang,
  overlayOpen,
  onHome,
  onMenu,
  onContact,
  onClose,
  dialRef,
}: HeaderProps) {
  const t = HEADER_COPY[lang];

  const cycleLang = () => {
    const idx = LANG_OPTIONS.findIndex((o) => o.id === lang);
    onLang(LANG_OPTIONS[(idx + 1) % LANG_OPTIONS.length].id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors duration-500 ${
        overlayOpen ? "bg-champagne/85" : "bg-ivory/75"
      }`}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-[clamp(1rem,2.2vw,2.25rem)] py-[clamp(0.7rem,1.15vw,1.1rem)] md:gap-6">
        {/* Left: Hanko vertical seal + Editorial serif name lockup */}
        <Link
          href="/"
          onClick={onHome}
          className="animate-fade-up group inline-flex items-center gap-2.5 justify-self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson sm:gap-3.5"
          style={{ animationDelay: "0ms" }}
        >
          <span
            aria-hidden
            className="hidden shrink-0 border border-crimson/70 bg-crimson/[0.04] px-[0.28em] py-[0.34em] text-[0.56rem] leading-none tracking-[0.16em] text-crimson transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [writing-mode:vertical-rl] -rotate-3 group-hover:rotate-0 sm:inline-block"
          >
            柴崎七虹
          </span>

          <span className="flex flex-col">
            <span className="font-display text-[clamp(1.15rem,0.92rem+0.9vw,1.85rem)] font-medium leading-[0.9] tracking-[-0.02em] text-burgundy transition-colors duration-300 group-hover:text-crimson">
              Nanako
            </span>
            <span className="pl-[0.45em] font-display text-[clamp(1.15rem,0.92rem+0.9vw,1.85rem)] font-normal italic leading-[0.96] tracking-[0.01em] text-crimson">
              Shibasaki
            </span>
          </span>
        </Link>

        {/* Center: Sculptural Atelier Monogram Crest */}
        <Link
          href="/"
          onClick={onHome}
          aria-label="Nanako Shibasaki — home"
          className="animate-fade-up group relative inline-flex items-center justify-center gap-2 justify-self-center rounded-full border border-burgundy/20 bg-ivory/80 px-[clamp(0.9rem,1.4vw,1.5rem)] py-[clamp(0.2rem,0.35vw,0.38rem)] transition-all duration-500 hover:border-crimson/60 hover:bg-champagne/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
          style={{ animationDelay: "80ms" }}
        >
          <span
            aria-hidden
            className="hidden size-1 rounded-full bg-rose-gold transition-colors duration-300 group-hover:bg-crimson sm:inline-block"
          />
          <span className="inline-flex items-baseline">
            <span className="font-display text-[clamp(1.5rem,1.1rem+1.45vw,2.55rem)] font-light leading-none tracking-[-0.06em] text-burgundy">
              N
            </span>
            <span className="-ml-[0.12em] translate-y-[0.05em] font-signature text-[clamp(1.75rem,1.25rem+1.65vw,2.9rem)] leading-none text-crimson transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[0.04em]">
              s.
            </span>
          </span>
          <span
            aria-hidden
            className="hidden size-1 rounded-full bg-rose-gold transition-colors duration-300 group-hover:bg-crimson sm:inline-block"
          />
        </Link>

        {/* Right: Translation Switcher (JP / ID / EN) + Editorial Nav + Astrolabe Dial */}
        <div className="flex items-center justify-end gap-[clamp(0.65rem,1.6vw,1.85rem)] justify-self-end">
          {/* Desktop / Tablet Segmented Translation Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="animate-fade-up hidden items-center rounded-full border border-burgundy/20 bg-ivory/70 p-0.5 font-mono text-[clamp(0.64rem,0.6rem+0.15vw,0.74rem)] leading-none tracking-[0.12em] md:inline-flex"
            style={{ animationDelay: "160ms" }}
          >
            {LANG_OPTIONS.map((option) => {
              const active = lang === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onLang(option.id)}
                  aria-pressed={active}
                  aria-label={option.name}
                  title={option.name}
                  className={`rounded-full px-2.5 py-1.5 uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson ${
                    active
                      ? "bg-burgundy text-ivory"
                      : "text-burgundy/65 hover:text-crimson"
                  }`}
                >
                  {option.short}
                </button>
              );
            })}
          </div>

          {/* Compact Mobile Language Cycle Button */}
          <button
            type="button"
            onClick={cycleLang}
            aria-label={`Switch language (current: ${lang})`}
            className="animate-fade-up inline-flex items-center rounded-full border border-burgundy/25 bg-ivory/75 px-2 py-1 font-mono text-[0.65rem] uppercase leading-none tracking-[0.12em] text-burgundy transition-colors hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson md:hidden"
            style={{ animationDelay: "160ms" }}
          >
            {lang}
          </button>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary"
            className="animate-fade-up flex items-center gap-[clamp(0.75rem,1.3vw,1.5rem)]"
            style={{ animationDelay: "220ms" }}
          >
            {overlayOpen ? (
              <button
                type="button"
                onClick={onClose}
                className="group inline-flex items-center gap-2 rounded-full border border-burgundy bg-burgundy px-3.5 py-1.5 font-mono text-[clamp(0.68rem,0.64rem+0.18vw,0.78rem)] uppercase leading-none tracking-[0.16em] text-ivory transition-colors duration-300 hover:border-crimson hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
              >
                <span>{t.close}</span>
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden
                  className="size-2.5 transition-transform duration-300 group-hover:rotate-90"
                >
                  <path
                    d="M2 2l8 8M10 2l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onMenu}
                  className="header-nav-link group inline-flex items-baseline gap-1.5 py-1 leading-none transition-colors duration-300 hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
                >
                  <span className="hidden font-mono text-[0.6rem] tracking-[0.1em] text-crimson/65 transition-colors group-hover:text-crimson sm:inline">
                    01
                  </span>
                  <span className="font-display text-[clamp(1.05rem,0.92rem+0.45vw,1.4rem)] font-medium italic tracking-[0.02em]">
                    {t.menu}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onContact}
                  className="header-nav-link group inline-flex items-baseline gap-1.5 py-1 leading-none transition-colors duration-300 hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
                >
                  <span className="hidden font-mono text-[0.6rem] tracking-[0.1em] text-crimson/65 transition-colors group-hover:text-crimson sm:inline">
                    02
                  </span>
                  <span className="font-display text-[clamp(1.05rem,0.92rem+0.45vw,1.4rem)] font-medium italic tracking-[0.02em]">
                    {t.contact}
                  </span>
                </button>
              </>
            )}
          </nav>

          {/* Astrolabe Scroll Dial: inner crimson bead orbits as the gallery moves */}
          <div
            className="animate-fade-up relative hidden size-[clamp(2.75rem,2.35rem+1.1vw,3.6rem)] shrink-0 items-center justify-center md:flex"
            style={{ animationDelay: "300ms" }}
            aria-hidden
          >
            <svg
              viewBox="0 0 64 64"
              className="absolute inset-0 size-full text-burgundy/40"
              fill="none"
            >
              <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1" />
              <circle
                cx="32"
                cy="32"
                r="22"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="2 3"
              />
              {/* Cardinal compass ticks */}
              <path
                d="M32 1v5M32 58v5M1 32h5M58 32h5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <span className="size-1 rounded-full bg-burgundy/55" />
            <span ref={dialRef} className="absolute inset-0 will-change-transform">
              <span className="absolute left-1/2 top-[2px] size-[7px] -translate-x-1/2 rounded-full bg-crimson shadow-[0_0_6px_rgba(188,37,39,0.5)]" />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
