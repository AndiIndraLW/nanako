"use client";

import Image from "next/image";
import { useState } from "react";
import type { Language } from "@/content/about";
import { pressKitContent } from "@/content/profile";

const COPY: Record<
  Language,
  {
    eyebrow: string;
    bioLabel: string;
    copyBio: string;
    copied: string;
    photosLabel: string;
    download: string;
  }
> = {
  ID: {
    eyebrow: "Press Kit & Bio Resmi",
    bioLabel: "Bio Resmi (Siap untuk Media & Program Acara)",
    copyBio: "Salin Bio",
    copied: "Tersalin ✓",
    photosLabel: "Foto Pers Resolusi Tinggi",
    download: "Unduh",
  },
  JP: {
    eyebrow: "プレスキット・公式プロフィール",
    bioLabel: "公式プロフィール（メディア・イベント紹介用）",
    copyBio: "プロフィールをコピー",
    copied: "コピーしました ✓",
    photosLabel: "公式宣材写真（ダウンロード可）",
    download: "保存",
  },
};

type PressKitProps = {
  lang: Language;
  showPhotos?: boolean;
};

export default function PressKit({ lang, showPhotos = true }: PressKitProps) {
  const [copied, setCopied] = useState(false);
  const t = COPY[lang];
  const bio = pressKitContent.shortBio[lang];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bio);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = bio;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section aria-label={t.eyebrow} className="border-t border-rose-gold pt-8 md:pt-10">
      <h3 className="mb-5 font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/90">
        {t.eyebrow}
      </h3>

      {/* Copyable Official Bio */}
      <div className={`${showPhotos ? "mb-8 " : ""}border border-rose-gold/80 bg-ivory/75 p-5`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy/60">
            {t.bioLabel}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/30 bg-champagne/60 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy transition-colors hover:border-crimson hover:bg-crimson hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <span>{copied ? t.copied : t.copyBio}</span>
          </button>
        </div>
        <p className="text-[14px] leading-[1.65] text-burgundy/85 md:text-[15px]">{bio}</p>
        <span className="sr-only" aria-live="polite">
          {copied ? t.copied : ""}
        </span>
      </div>

      {/* High-Res Press Portraits */}
      {showPhotos && (
        <div>
          <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy/65">
            {t.photosLabel}
          </h4>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {pressKitContent.photos.map((photo) => (
              <li key={photo.id} className="group flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-rose-gold/80 bg-ivory/60">
                  <Image
                    src={photo.src}
                    alt={photo.label[lang]}
                    fill
                    sizes="(min-width: 768px) 14vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="truncate text-[12px] text-burgundy/80">{photo.label[lang]}</span>
                  <a
                    href={photo.src}
                    download={photo.filename}
                    className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-crimson underline underline-offset-4 transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  >
                    {t.download} ↓
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
