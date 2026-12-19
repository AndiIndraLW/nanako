"use client";

import type { Language } from "@/content/about";
import { socialPlatforms } from "@/content/profile";

type MobileHeroIntroProps = {
  lang: Language;
};

const STATEMENT_COPY: Record<Language, { statement: string; overviewAria: string }> = {
  ID: {
    statement: "Arahan kreatif, modeling & penceritaan visual yang menjembatani Jepang dan Indonesia.",
    overviewAria: "Ringkasan",
  },
  JP: {
    statement: "日本とインドネシアを繋ぐ、クリエイティブディレクション・モデル・ビジュアル表現。",
    overviewAria: "概要",
  },
};

export default function MobileHeroIntro({ lang }: MobileHeroIntroProps) {
  const t = STATEMENT_COPY[lang];

  return (
    <section
      aria-label={t.overviewAria}
      className="flex min-h-0 flex-1 flex-col justify-center gap-4 px-[clamp(1rem,4vw,1.5rem)] pb-2 md:hidden"
    >
      <p
        className="animate-fade-up font-display text-[clamp(1.8rem,7.6vw,2.35rem)] font-normal italic leading-[1.12] tracking-[-0.015em] text-burgundy"
        style={{ animationDelay: "60ms" }}
      >
        {t.statement}
      </p>

      <div
        className="animate-fade-up grid grid-cols-3 gap-4"
        style={{ animationDelay: "130ms" }}
      >
        {socialPlatforms.map((platform) => (
          <a
            key={platform.id}
            href={platform.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <span className="font-display text-[clamp(1.1rem,4.6vw,1.35rem)] font-medium leading-none tracking-[-0.01em] text-burgundy transition-colors group-hover:text-crimson">
              {platform.followers}
            </span>
            <span className="font-mono text-[0.58rem] uppercase leading-none tracking-[0.12em] text-burgundy/60 transition-colors group-hover:text-crimson">
              {platform.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
