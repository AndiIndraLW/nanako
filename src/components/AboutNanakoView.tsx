"use client";

import Image from "next/image";
import type { Language } from "@/content/about";
import { aboutNanakoItem } from "@/content/work";
import AudienceSnapshot from "@/components/AudienceSnapshot";

const COPY: Record<Language, { overview: string }> = {
  JP: { overview: "概要" },
  ID: { overview: "Tentang Nanako" },
};

type AboutNanakoViewProps = {
  lang: Language;
  onNavigate: () => void;
};

export default function AboutNanakoView({
  lang,
  onNavigate,
}: AboutNanakoViewProps) {
  const ui = COPY[lang];

  return (
    <div className="flex flex-col gap-10">
      {/* Section header */}
      <div
        className="animate-fade-up flex items-center justify-between text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]"
        style={{ animationDelay: "300ms" }}
      >
        <span className="opacity-60">{aboutNanakoItem.label[lang]}</span>
      </div>

      {/* Hero Split: Image + Tentang Nanako overview */}
      <section
        className="animate-fade-up grid grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-8"
        style={{ animationDelay: "350ms" }}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-rose-gold/80 bg-ivory/50">
          <Image
            src={aboutNanakoItem.src}
            alt={aboutNanakoItem.label[lang]}
            fill
            priority
            sizes="(min-width: 768px) 28vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/90">
            {ui.overview}
          </h3>
          <div className="space-y-4 text-[15px] leading-[1.7] text-burgundy/85 md:text-[clamp(14px,1.02vw,18px)]">
            {aboutNanakoItem.description[lang].map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <div className="animate-fade-up" style={{ animationDelay: "420ms" }}>
        <AudienceSnapshot
          lang={lang}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}
