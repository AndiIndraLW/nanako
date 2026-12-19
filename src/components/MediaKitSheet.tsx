"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@/content/about";
import { contactEmail, socialPlatforms } from "@/content/profile";
import { useLanguage } from "@/context/LanguageContext";
import Header from "@/components/Header";
import MenuOverlay, { type OverlaySection } from "@/components/MenuOverlay";
import AudienceSnapshot from "@/components/AudienceSnapshot";
import PressKit from "@/components/PressKit";

const COPY: Record<
  Language,
  {
    back: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    printBtn: string;
    inquireBtn: string;
    directContact: string;
  }
> = {
  ID: {
    back: "Kembali ke Galeri",
    eyebrow: "Media Kit Resmi · Pers",
    title: "Nanako Shibasaki",
    subtitle:
      "Ringkasan audiens, demografi lintas budaya, bio resmi pers, dan foto resolusi tinggi untuk merek, agensi, serta penyelenggara acara.",
    printBtn: "Simpan PDF / Cetak",
    inquireBtn: "Mulai Kolaborasi",
    directContact: "Kontak Langsung & Kanal",
  },
  JP: {
    back: "ギャラリーに戻る",
    eyebrow: "公式メディアキット・プレス",
    title: "柴崎七虹 · Nanako Shibasaki",
    subtitle:
      "ブランド担当者・代理店・メディア関係者向けのオーディエンス実績、視聴者属性、公式プロフィール、宣材写真一覧。",
    printBtn: "PDF保存 / 印刷",
    inquireBtn: "お仕事のご相談",
    directContact: "お問い合わせ・公式SNS",
  },
};

export default function MediaKitSheet() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [menu, setMenu] = useState<OverlaySection | null>(null);
  const dialRef = useRef<HTMLSpanElement>(null);
  const t = COPY[lang];

  const closeMenu = useCallback(() => setMenu(null), []);

  useEffect(() => {
    const onScroll = () => {
      if (!dialRef.current) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      dialRef.current.style.transform = `rotate(${progress * 360}deg)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu !== null) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, closeMenu]);

  return (
    <div className="min-h-svh w-full bg-champagne">
      <div className="print:hidden">
        <Header
          lang={lang}
          onLang={setLang}
          overlayOpen={menu !== null}
          surface="champagne"
          onHome={closeMenu}
          onMenu={() => setMenu("work")}
          onContact={() => setMenu("contact")}
          onClose={closeMenu}
          dialRef={dialRef}
        />
      </div>

      <main className="mx-auto flex w-full max-w-[1040px] flex-col gap-12 px-[18px] pb-20 pt-28 md:gap-14 md:px-[clamp(1.25rem,3vw,3rem)] md:pb-24 md:pt-[15svh] print:max-w-none print:gap-8 print:p-6">
        {/* Top bar & Title */}
        <section className="animate-fade-up flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rose-gold pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy/70 print:hidden">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
            >
              ← {t.back}
            </Link>
            <span>{t.eyebrow}</span>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[54ch]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-crimson/90">
                {t.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,4rem)] font-medium leading-[1.02] tracking-[-0.02em] text-burgundy">
                {t.title}
              </h1>
              <p className="mt-4 text-[15px] leading-[1.65] text-burgundy/80 md:text-[16px]">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-burgundy bg-burgundy px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:border-crimson hover:bg-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <span>{t.printBtn}</span>
                <span aria-hidden>↓</span>
              </button>
              <button
                type="button"
                onClick={() => setMenu("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-burgundy/35 bg-ivory/75 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy transition-colors duration-300 hover:border-crimson hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <span>{t.inquireBtn}</span>
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </section>

        {/* Audience & Reach */}
        <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
          <AudienceSnapshot
            lang={lang}
            showMediaKitLink={false}
            onRequestRateCard={() => setMenu("contact")}
          />
        </div>

        {/* Press Kit & Official Bio */}
        <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
          <PressKit lang={lang} />
        </div>

        {/* Direct Contact Strip */}
        <section
          aria-label={t.directContact}
          className="animate-fade-up border-t border-rose-gold pt-8"
          style={{ animationDelay: "260ms" }}
        >
          <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-crimson/90">
            {t.directContact}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-4 text-[14px]">
            <a
              href={contactEmail.href}
              className="font-display text-[22px] text-burgundy underline decoration-rose-gold underline-offset-4 transition-colors hover:text-crimson"
            >
              {contactEmail.value}
            </a>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              {socialPlatforms.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-burgundy/80 transition-colors hover:text-crimson"
                  >
                    {platform.name} · {platform.handle} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {menu !== null && (
        <div className="print:hidden">
          <MenuOverlay
            lang={lang}
            onLang={setLang}
            section={menu}
            onSection={setMenu}
            onSelectWork={closeMenu}
            onClose={() => router.push("/", { transitionTypes: ["nav-back"] })}
          />
        </div>
      )}
    </div>
  );
}
