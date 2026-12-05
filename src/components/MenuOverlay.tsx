"use client";

import { aboutContent, languages, type Language } from "@/content/about";
import CollaborationForm from "@/components/CollaborationForm";

export type OverlaySection = "work" | "about" | "contact";

type MenuOverlayProps = {
  lang: Language;
  onLang: (l: Language) => void;
  section: OverlaySection;
  onSection: (s: OverlaySection) => void;
  onSelectWork: (index: number) => void;
  onClose: () => void;
};

const OVERLAY_COPY: Record<
  Language,
  { selectedWork: string; viewGallery: string; work: string; about: string; contact: string }
> = {
  EN: {
    selectedWork: "Selected Work",
    viewGallery: "View Gallery",
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  JP: {
    selectedWork: "作品一覧",
    viewGallery: "ギャラリーを見る",
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  ID: {
    selectedWork: "Karya Pilihan",
    viewGallery: "Lihat Galeri",
    work: "Karya",
    about: "Tentang",
    contact: "Kontak",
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
      EN: "Content Creation & Storytelling",
      JP: "コンテンツ制作・ストーリーテリング",
      ID: "Kreasi Konten & Penceritaan",
    },
    workIndex: 0,
  },
  {
    id: "event",
    label: {
      EN: "Event",
      JP: "イベント",
      ID: "Acara & Event",
    },
    workIndex: 1,
  },
  {
    id: "media-entertainment",
    label: {
      EN: "Media & Entertainment Appearances",
      JP: "メディア・エンターテインメント出演",
      ID: "Penampilan Media & Hiburan",
    },
    workIndex: 4,
  },
  {
    id: "brand-collaborations",
    label: {
      EN: "Brand Collaborations & Campaigns",
      JP: "ブランドコラボレーション・キャンペーン",
      ID: "Kolaborasi Merek & Kampanye",
    },
    workIndex: 2,
  },
];

// TODO: replace with Nanako's real contact details.
const contacts = [
  { label: "Email", value: "hello@nanako.jp", href: "mailto:hello@nanako.jp" },
  { label: "Instagram", value: "@nanako", href: "https://instagram.com" },
  { label: "TikTok", value: "@nanako", href: "https://tiktok.com" },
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
      aria-label="Menu"
      className="animate-overlay-in fixed inset-0 z-40 overflow-y-auto bg-champagne"
    >
      <div className="grid min-h-full grid-cols-1 gap-12 px-[18px] pb-10 pt-32 md:grid-cols-[29fr_56fr_15fr] md:px-[clamp(16px,1.1vw,22px)] md:pt-[22svh]">
        <ul role="tablist" aria-label="Sections" className="flex flex-col gap-3 md:gap-4">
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
                    {active && <span className="mt-0.5">{n.jp}</span>}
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
                    <button
                      type="button"
                      onClick={() => onSelectWork(item.workIndex)}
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
                    </button>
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
                className="animate-fade-up mb-10 text-[22px] leading-[1.2] tracking-[-0.01em] md:text-[clamp(20px,1.8vw,36px)]"
                style={{ animationDelay: "420ms" }}
              >
                {t.lead}
              </p>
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
                      <span className="text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]">
                        {c.label}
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
