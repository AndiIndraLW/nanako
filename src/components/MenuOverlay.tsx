"use client";

import Link from "next/link";
import type { Language } from "@/content/about";
import { contactEmails, socialPlatforms } from "@/content/profile";
import AboutNanakoView from "@/components/AboutNanakoView";
import CollaborationForm from "@/components/CollaborationForm";

export type OverlaySection = "work" | "about" | "contact";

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
    work: string;
    about: string;
    contact: string;
    menuAria: string;
    sectionsAria: string;
  }
> = {
  JP: {
    work: "作品",
    about: "紹介",
    contact: "問合せ",
    menuAria: "メニュー",
    sectionsAria: "セクション",
  },
  ID: {
    work: "Karya",
    about: "Tentang",
    contact: "Kontak",
    menuAria: "Menu",
    sectionsAria: "Bagian",
  },
};

const WORK_CATEGORIES: {
  id: string;
  slug: string;
  label: Record<Language, string>;
}[] = [
  {
    id: "content-creation",
    slug: "content-creation-storytelling",
    label: {
      JP: "コンテンツ制作・ストーリーテリング",
      ID: "Kreasi Konten & Penceritaan",
    },
  },
  {
    id: "event",
    slug: "event",
    label: {
      JP: "イベント",
      ID: "Acara & Event",
    },
  },
  {
    id: "media-entertainment",
    slug: "media-entertainment",
    label: {
      JP: "メディア・エンターテインメント出演",
      ID: "Penampilan Media & Hiburan",
    },
  },
  {
    id: "brand-collaborations",
    slug: "brand-collaborations",
    label: {
      JP: "ブランドコラボレーション・キャンペーン",
      ID: "Kolaborasi Merek & Kampanye",
    },
  },
];

export default function MenuOverlay({
  lang,
  section,
  onSection,
  onSelectWork,
}: MenuOverlayProps) {
  const ui = OVERLAY_COPY[lang];

  const contacts = [
    ...contactEmails.map((e) => ({
      key: e.id,
      label: e.label[lang],
      value: e.value,
      href: e.href,
      meta: e.region[lang],
    })),
    ...socialPlatforms.map((p) => ({
      key: p.id,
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
          className={`${section === "about" ? "max-w-3xl" : "max-w-[56ch]"} text-[15px] leading-[1.45] md:text-[clamp(14px,1vw,19px)]`}
        >
          {section === "work" && (
            <div>
              <div
                className="animate-fade-up mb-6 flex items-center justify-between text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]"
                style={{ animationDelay: "300ms" }}
              >
                <span className="opacity-60">{ui.work}</span>
              </div>
              <ul className="flex flex-col">
                {WORK_CATEGORIES.map((item, i) => (
                  <li
                    key={item.id}
                    className="animate-fade-up border-t border-rose-gold last:border-b"
                    style={{ animationDelay: `${340 + i * 50}ms` }}
                  >
                    <Link
                      href={`/work/${item.slug}`}
                      transitionTypes={["nav-forward"]}
                      onClick={onSelectWork}
                      className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                    >
                      <span className="text-[20px] tracking-[-0.01em] transition-colors group-hover:text-crimson md:text-[clamp(18px,1.5vw,30px)]">
                        {item.label[lang]}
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
            <AboutNanakoView
              lang={lang}
              onNavigate={onSelectWork}
            />
          )}

          {section === "contact" && (
            <>
              <ul className="flex flex-col">
                {contacts.map((c, i) => (
                  <li
                    key={c.key}
                    className="animate-fade-up border-t border-rose-gold py-5 last:border-b"
                    style={{ animationDelay: `${350 + i * 80}ms` }}
                  >
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="flex shrink-0 items-baseline gap-2.5 text-[13px] uppercase md:text-[clamp(12px,0.85vw,17px)]">
                        <span>{c.label}</span>
                        {c.meta && (
                          <span className="font-mono text-[11px] normal-case tabular-nums opacity-50">
                            {c.meta}
                          </span>
                        )}
                      </span>
                      <span className="break-all text-[20px] tracking-[-0.01em] transition-colors group-hover:text-crimson sm:text-right sm:text-[22px] md:text-[clamp(18px,1.45vw,28px)]">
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
