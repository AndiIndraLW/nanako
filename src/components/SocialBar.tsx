"use client";

import Link from "next/link";
import type { Language } from "@/content/about";
import { socialPlatforms } from "@/content/profile";

const COPY: Record<Language, { mediaKit: string; follow: string; socialAria: string }> = {
  ID: { mediaKit: "Media Kit & Pers", follow: "Ikuti", socialAria: "Profil Sosial" },
  JP: { mediaKit: "メディアキット・プレス", follow: "フォロー", socialAria: "公式SNS" },
};

type SocialBarProps = {
  lang: Language;
  variant?: "compact" | "footer";
  onMediaKit?: () => void;
};

export default function SocialBar({ lang, variant = "compact", onMediaKit }: SocialBarProps) {
  const t = COPY[lang];

  if (variant === "footer") {
    return (
      <footer className="border-t border-rose-gold pt-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burgundy/55">
              {t.follow}
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {socialPlatforms.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy/85 transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
                  >
                    <span>{platform.name}</span>
                    <span className="text-burgundy/45 tabular-nums transition-colors group-hover:text-crimson/70">
                      {platform.followers}
                    </span>
                    <span aria-hidden className="text-[10px] opacity-55">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {onMediaKit ? (
            <button
              type="button"
              onClick={onMediaKit}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-crimson underline underline-offset-4 transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
            >
              <span>{t.mediaKit}</span>
              <span aria-hidden>↗</span>
            </button>
          ) : (
            <Link
              href="/media-kit"
              transitionTypes={["nav-forward"]}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-crimson underline underline-offset-4 transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
            >
              <span>{t.mediaKit}</span>
              <span aria-hidden>↗</span>
            </Link>
          )}
        </div>
      </footer>
    );
  }

  return (
    <div className="animate-fade-up flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-[clamp(1rem,2.2vw,2.25rem)] pt-[max(10px,1.4svh)] font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy/75 md:text-[11px]">
      {onMediaKit ? (
        <button
          type="button"
          onClick={onMediaKit}
          className="inline-flex items-center gap-1.5 text-crimson transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-crimson" />
          <span>{t.mediaKit}</span>
          <span aria-hidden>↗</span>
        </button>
      ) : (
        <Link
          href="/media-kit"
          transitionTypes={["nav-forward"]}
          className="inline-flex items-center gap-1.5 text-crimson transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-crimson" />
          <span>{t.mediaKit}</span>
          <span aria-hidden>↗</span>
        </Link>
      )}

      <nav aria-label={t.socialAria}>
        <ul className="flex items-center gap-4 sm:gap-5">
          {socialPlatforms.map((platform) => (
            <li key={platform.id}>
              <a
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-baseline gap-1 transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
              >
                <span>{platform.name}</span>
                <span className="hidden text-burgundy/45 tabular-nums transition-colors group-hover:text-crimson/70 sm:inline">
                  {platform.followers}
                </span>
                <span aria-hidden className="text-[9px] opacity-55">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
