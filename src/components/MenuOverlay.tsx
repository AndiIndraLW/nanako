"use client";

import Link from "next/link";
import { aboutContent, languages, type Language } from "@/content/about";
import { contactEmail, socialPlatforms } from "@/content/profile";
import { workItems } from "@/content/work";
import CollaborationForm from "@/components/CollaborationForm";
import AudienceSnapshot from "@/components/AudienceSnapshot";
import PressKit from "@/components/PressKit";

export type OverlaySection = "work" | "about" | "media-kit" | "contact";

type MenuOverlayProps = {
  lang: Language;
  onLang: (l: Language) => void;
  section: OverlaySection;
  onSection: (s: OverlaySection) => void;
  onSelectWork: () => void;
  onClose: () => void;
};

const OVERLAY_COPY: Record<
  Language,
  {
    selectedWork: string;
    viewGallery: string;
    work: string;
    about: string;
    mediaKit: string;
    mediaKitHeading: string;
    contact: string;
    menuAria: string;
    sectionsAria: string;
    socialAria: string;
  }
> = {
  JP: {
    selectedWork: "作品一覧",
    viewGallery: "ギャラリーを見る",
    work: "作品",
    about: "紹介",
    mediaKit: "媒体資料",
    mediaKitHeading: "メディアキット・プレス",
    contact: "問合せ",
    menuAria: "メニュー",
    sectionsAria: "セクション",
    socialAria: "公式SNS",
  },
  ID: {
    selectedWork: "Karya Pilihan",
    viewGallery: "Lihat Galeri",
    work: "Karya",
    about: "Tentang",
    mediaKit: "Media Kit",
    mediaKitHeading: "Media Kit & Pers",
    contact: "Kontak",
    menuAria: "Menu",
    sectionsAria: "Bagian",
    socialAria: "Profil Sosial",
  },
};

const WORK_CATEGORIES: {
  id: string;
  label: Record<Language, string>;
  workIndex: number;
}[] = [
  {
    id: "content-creation",
    label: {
      JP: "コンテンツ制作・ストーリーテリング",
      ID: "Kreasi Konten & Penceritaan",
    },
    workIndex: 0,
  },
  {
    id: "event",
    label: {
      JP: "イベント",
      ID: "Acara & Event",
    },
    workIndex: 1,
  },
  {
    id: "media-entertainment",
    label: {
      JP: "メディア・エンターテインメント出演",
      ID: "Penampilan Media & Hiburan",
    },
    workIndex: 4,
  },
  {
    id: "brand-collaborations",
    label: {
      JP: "ブランドコラボレーション・キャンペーン",
      ID: "Kolaborasi Merek & Kampanye",
    },
    workIndex: 2,
  },
];

export default function MenuOverlay({
  lang,
  onLang,
  section,
  onSection,
  onSelectWork,
  onClose,
}: MenuOverlayProps) {
  const t = aboutContent[lang];
  const ui = OVERLAY_COPY[lang];

  const contacts = [
    {
      label: contactEmail.label[lang],
      value: contactEmail.value,
      href: contactEmail.href,
      meta: undefined as string | undefined,
    },
    ...socialPlatforms.map((p) => ({
      label: p.name,
      value: p.handle,
      href: p.href,
      meta: p.followers,
    })),
  ];

  const nav: { id: OverlaySection; label: string; jp: string; stroke: string }[] = [
    {
      id: "work",
      label: ui.work,
      jp: "作品",
      stroke: "M 3 13 C 48 6, 132 4, 216 10",
    },
    {
      id: "about",
      label: ui.about,
      jp: "紹介",
      stroke: "M 4 11 C 62 16, 148 3, 217 12",
    },
    {
      id: "media-kit",
      label: ui.mediaKit,
      jp: "資料",
      stroke: "M 3 12 C 66 5, 142 15, 216 9",
    },
    {
      id: "contact",
      label: ui.contact,
      jp: "連絡",
      stroke: "M 2 14 C 55 5, 155 14, 218 7",
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.menuAria}
      className="animate-overlay-in fixed inset-0 z-40 overflow-y-auto bg-champagne"
    >
      <div className="grid min-h-full grid-cols-1 gap-12 px-[18px] pb-10 pt-32 md:grid-cols-[29fr_56fr_15fr] md:px-[clamp(16px,1.1vw,22px)] md:pt-[22svh]">
        <ul role="tablist" aria-label={ui.sectionsAria} className="flex flex-col gap-3 md:gap-4">
          {nav.map((n, i) => {
            const active = section === n.id;
            return (
              <li
                key={n.id}
                role="presentation"
                className="animate-fade-up"
                style={{ animationDelay: `${250 + i * 80}ms` }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSection(n.id)}
                  className="group relative inline-flex items-start gap-2.5 text-left"
                >
                  <span className="relative inline-block">
                    <span
                      className={`block text-[14vw] leading-[0.92] tracking-[-0.04em] md:text-[6vw] ${
                        active ? "text-burgundy" : "nav-tab-outline"
                      }`}
                    >
                      {n.label}
                    </span>
                    {active && (
                      <svg
                        viewBox="0 0 220 18"
                        preserveAspectRatio="none"
                        aria-hidden
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-[10px] w-full overflow-visible md:-bottom-2 md:h-[14px]"
                      >
                        <path
                          d={n.stroke}
                          pathLength={1}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.6}
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          className="animate-draw-stroke text-crimson"
                        />
                      </svg>
                    )}
                  </span>
                  <span
                    className={`mt-1 flex flex-col text-[10px] leading-tight tracking-wider transition-colors duration-300 md:mt-2 md:text-[11px] ${
                      active ? "text-crimson" : "text-burgundy/40 group-hover:text-burgundy"
                    }`}
                  >
                    <span className="tabular-nums">0{i + 1}</span>
                    {active && lang !== "JP" && <span className="mt-0.5">{n.jp}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div
          key={section}
          role="tabpanel"
          aria-label={section}
          className="max-w-[56ch] text-[15px] leading-[1.45] md:text-[clamp(14px,1vw,19px)]"
        >
          {section === "work" && (
            <div>
              <div
                className="animate-fade-up mb-6 flex items-center justify-between text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]"
                style={{ animationDelay: "300ms" }}
              >
                <span className="opacity-60">
                  {ui.selectedWork} ({WORK_CATEGORIES.length})
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="uppercase underline underline-offset-4 transition-colors hover:text-crimson"
                >
                  {ui.viewGallery}
                </button>
              </div>
              <ul className="flex flex-col">
                {WORK_CATEGORIES.map((item, i) => (
                  <li
                    key={item.id}
                    className="animate-fade-up border-t border-rose-gold last:border-b"
                    style={{ animationDelay: `${340 + i * 50}ms` }}
                  >
                    <Link
                      href={`/work/${workItems[item.workIndex].slug}`}
                      transitionTypes={["nav-forward"]}
                      onClick={onSelectWork}
                      className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[12px] tabular-nums opacity-50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[20px] tracking-[-0.01em] transition-colors group-hover:text-crimson md:text-[clamp(18px,1.5vw,30px)]">
                          {item.label[lang]}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="text-[14px] opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-crimson group-hover:opacity-100"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section === "about" && (
            <>
              <div
                className="animate-fade-up mb-8 flex gap-4 text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]"
                style={{ animationDelay: "350ms" }}
              >
                {languages.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => onLang(l)}
                    className={
                      l === lang
                        ? "text-crimson underline underline-offset-4"
                        : "opacity-50 transition-colors hover:text-crimson hover:opacity-100"
                    }
                  >
                    {l}
                  </button>
                ))}
              </div>
              <p
                className="animate-fade-up mb-8 text-[22px] leading-[1.2] tracking-[-0.01em] md:text-[clamp(20px,1.8vw,36px)]"
                style={{ animationDelay: "420ms" }}
              >
                {t.lead}
              </p>
              <nav
                aria-label={ui.socialAria}
                className="animate-fade-up mb-10 border-y border-rose-gold py-4"
                style={{ animationDelay: "460ms" }}
              >
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] md:text-[12px]">
                  {socialPlatforms.map((platform) => (
                    <li key={platform.id}>
                      <a
                        href={platform.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-baseline gap-1.5 text-burgundy/85 transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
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
              </nav>
              {[
                [t.whoTitle, t.whoText],
                [t.whyTitle, t.whyText],
                [t.relatableTitle, t.relatableText],
              ].map(([title, text], i) => (
                <div
                  key={title}
                  className="animate-fade-up mb-8"
                  style={{ animationDelay: `${500 + i * 70}ms` }}
                >
                  <h3 className="mb-2 text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]">
                    {title}
                  </h3>
                  <p className="opacity-80">{text}</p>
                </div>
              ))}
              <blockquote
                className="animate-fade-up mt-12 border-t border-rose-gold pt-6 text-[18px] italic md:text-[clamp(16px,1.3vw,24px)]"
                style={{ animationDelay: "720ms" }}
              >
                {t.quote}
                <footer className="mt-3 text-[12px] not-italic uppercase opacity-60">
                  — Nanako Shibasaki · {t.kanji}
                </footer>
              </blockquote>
            </>
          )}

          {section === "media-kit" && (
            <div className="flex flex-col gap-10">
              <div
                className="animate-fade-up flex items-center justify-between text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]"
                style={{ animationDelay: "300ms" }}
              >
                <span className="opacity-60">{ui.mediaKitHeading}</span>
                <div className="flex gap-3">
                  {languages.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => onLang(l)}
                      className={
                        l === lang
                          ? "text-crimson underline underline-offset-4"
                          : "opacity-50 transition-colors hover:text-crimson hover:opacity-100"
                      }
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: "360ms" }}>
                <AudienceSnapshot
                  lang={lang}
                  onRequestRateCard={() => onSection("contact")}
                  onNavigate={onSelectWork}
                />
              </div>
              <div className="animate-fade-up" style={{ animationDelay: "430ms" }}>
                <PressKit lang={lang} />
              </div>
            </div>
          )}

          {section === "contact" && (
            <>
              <ul className="flex flex-col">
                {contacts.map((c, i) => (
                  <li
                    key={c.label}
                    className="animate-fade-up border-t border-rose-gold py-5 last:border-b"
                    style={{ animationDelay: `${350 + i * 80}ms` }}
                  >
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-6"
                    >
                      <span className="flex items-baseline gap-2.5 text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]">
                        <span>{c.label}</span>
                        {c.meta && (
                          <span className="font-mono text-[11px] tabular-nums opacity-50">
                            {c.meta}
                          </span>
                        )}
                      </span>
                      <span className="text-[22px] tracking-[-0.01em] transition-colors group-hover:text-crimson md:text-[clamp(20px,1.8vw,36px)]">
                        {c.value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <CollaborationForm />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
