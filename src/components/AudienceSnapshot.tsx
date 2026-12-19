"use client";

import Link from "next/link";
import type { Language } from "@/content/about";
import { socialPlatforms } from "@/content/profile";

const COPY: Record<
  Language,
  {
    eyebrow: string;
    openMediaKit: string;
  }
> = {
  ID: {
    eyebrow: "Audiens & Jangkauan",
    openMediaKit: "Buka Media Kit (PDF)",
  },
  JP: {
    eyebrow: "オーディエンス・実績",
    openMediaKit: "メディアキット (PDF)",
  },
};

type AudienceSnapshotProps = {
  lang: Language;
  showMediaKitLink?: boolean;
  onNavigate?: () => void;
};

export default function AudienceSnapshot({
  lang,
  showMediaKitLink = true,
  onNavigate,
}: AudienceSnapshotProps) {
  const t = COPY[lang];

  return (
    <section aria-label={t.eyebrow} className="border-t border-rose-gold pt-8 md:pt-10">
      <h3 className="mb-6 font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/90">
        {t.eyebrow}
      </h3>

      {/* Platform Breakdown */}
      <div>
        <ul className="divide-y divide-rose-gold/60 border-b border-rose-gold">
          {socialPlatforms.map((platform) => (
            <li key={platform.id}>
              <a
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between gap-4 py-3 text-[13px] transition-colors hover:text-crimson md:text-[14px]"
              >
                <span className="flex flex-col">
                  <span className="font-medium text-burgundy transition-colors group-hover:text-crimson">
                    {platform.name} <span aria-hidden className="text-[11px] opacity-55">↗</span>
                  </span>
                  <span className="font-mono text-[11px] text-burgundy/55">{platform.handle}</span>
                </span>
                <span className="text-right font-mono tabular-nums">{platform.followers}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      {showMediaKitLink && (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/media-kit"
            transitionTypes={["nav-forward"]}
            onClick={onNavigate}
            className="group inline-flex items-center gap-2.5 rounded-full border border-burgundy bg-burgundy px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:border-crimson hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <span>{t.openMediaKit}</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
      )}
    </section>
  );
}
