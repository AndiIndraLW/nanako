"use client";

import Link from "next/link";
import type { Language } from "@/content/about";
import {
  audienceMetrics,
  socialPlatforms,
  type DemographicItem,
} from "@/content/profile";

const COPY: Record<
  Language,
  {
    eyebrow: string;
    platforms: string;
    followers: string;
    avgViews: string;
    engagement: string;
    regions: string;
    age: string;
    gender: string;
    openMediaKit: string;
    requestRateCard: string;
  }
> = {
  ID: {
    eyebrow: "Audiens & Jangkauan",
    platforms: "Platform",
    followers: "Pengikut",
    avgViews: "Rata-rata Tayangan",
    engagement: "Interaksi",
    regions: "Wilayah Utama",
    age: "Rentang Usia",
    gender: "Proporsi Gender",
    openMediaKit: "Buka Media Kit (PDF)",
    requestRateCard: "Minta Rate Card",
  },
  JP: {
    eyebrow: "オーディエンス・実績",
    platforms: "主要プラットフォーム",
    followers: "フォロワー",
    avgViews: "平均再生数",
    engagement: "エンゲージメント",
    regions: "視聴者エリア",
    age: "年齢層",
    gender: "男女比",
    openMediaKit: "メディアキット (PDF)",
    requestRateCard: "料金表を問い合わせる",
  },
};

type AudienceSnapshotProps = {
  lang: Language;
  onRequestRateCard?: () => void;
  showMediaKitLink?: boolean;
  onNavigate?: () => void;
};

function BarList({
  title,
  items,
  lang,
}: {
  title: string;
  items: DemographicItem[];
  lang: Language;
}) {
  return (
    <div>
      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy/65">
        {title}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.label.JP} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="text-burgundy/90">{item.label[lang]}</span>
              <span className="font-mono text-[11px] tabular-nums text-crimson">
                {item.percent}%
              </span>
            </div>
            <div
              role="meter"
              aria-label={item.label[lang]}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={item.percent}
              className="h-[3px] w-full overflow-hidden bg-rose-gold/60"
            >
              <div
                className="h-full bg-crimson/85 transition-[width] duration-700 ease-out"
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AudienceSnapshot({
  lang,
  onRequestRateCard,
  showMediaKitLink = true,
  onNavigate,
}: AudienceSnapshotProps) {
  const t = COPY[lang];

  return (
    <section aria-label={t.eyebrow} className="border-t border-rose-gold pt-8 md:pt-10">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/90">
          {t.eyebrow}
        </h3>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy/55">
          {audienceMetrics.asOf[lang]}
        </span>
      </div>

      {/* Headline KPIs */}
      <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {audienceMetrics.highlights.map((kpi) => (
          <div
            key={kpi.label.JP}
            className="border border-rose-gold/80 bg-ivory/75 px-3.5 py-3.5"
          >
            <dd className="font-display text-[clamp(1.4rem,1.9vw,2.1rem)] font-medium leading-none tracking-[-0.02em] text-burgundy tabular-nums">
              {kpi.value}
            </dd>
            <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy/65">
              {kpi.label[lang]}
            </dt>
          </div>
        ))}
      </dl>

      {/* Platform Breakdown */}
      <div className="mb-8">
        <div className="mb-2 grid grid-cols-[1.3fr_repeat(3,minmax(0,1fr))] gap-2 border-b border-rose-gold pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy/55">
          <span>{t.platforms}</span>
          <span className="text-right">{t.followers}</span>
          <span className="text-right">{t.avgViews}</span>
          <span className="text-right">{t.engagement}</span>
        </div>
        <ul className="divide-y divide-rose-gold/60 border-b border-rose-gold">
          {socialPlatforms.map((platform) => (
            <li key={platform.id}>
              <a
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[1.3fr_repeat(3,minmax(0,1fr))] items-baseline gap-2 py-3 text-[13px] transition-colors hover:text-crimson md:text-[14px]"
              >
                <span className="flex flex-col">
                  <span className="font-medium text-burgundy transition-colors group-hover:text-crimson">
                    {platform.name} <span aria-hidden className="text-[11px] opacity-55">↗</span>
                  </span>
                  <span className="font-mono text-[11px] text-burgundy/55">{platform.handle}</span>
                </span>
                <span className="text-right font-mono tabular-nums">{platform.followers}</span>
                <span className="text-right font-mono tabular-nums opacity-80">
                  {platform.avgViews}
                </span>
                <span className="text-right font-mono tabular-nums text-crimson">
                  {platform.engagement}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
        <BarList title={t.regions} items={audienceMetrics.regions} lang={lang} />
        <BarList title={t.age} items={audienceMetrics.ageGroups} lang={lang} />
        <BarList title={t.gender} items={audienceMetrics.gender} lang={lang} />
      </div>

      {/* Actions */}
      {(showMediaKitLink || onRequestRateCard) && (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {showMediaKitLink && (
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
          )}
          {onRequestRateCard && (
            <button
              type="button"
              onClick={onRequestRateCard}
              className="inline-flex items-center gap-2 rounded-full border border-burgundy/35 bg-ivory/70 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy transition-colors duration-300 hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>{t.requestRateCard}</span>
              <span aria-hidden>→</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
