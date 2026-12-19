"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import MenuOverlay, { type OverlaySection } from "@/components/MenuOverlay";
import MobileHeroIntro from "@/components/MobileHeroIntro";
import PageTransition from "@/components/PageTransition";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { lang, setLang } = useLanguage();
  const [menu, setMenu] = useState<OverlaySection | null>(null);
  const [visitKey, setVisitKey] = useState(0);
  const dialRef = useRef<HTMLSpanElement>(null);

  const overlayOpen = menu !== null;

  const goHome = useCallback(() => {
    setMenu(null);
    setVisitKey((k) => k + 1);
  }, []);

  const onProgress = useCallback((p: number) => {
    if (dialRef.current) dialRef.current.style.transform = `rotate(${p * 360}deg)`;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu !== null) goHome();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, goHome]);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setVisitKey((k) => k + 1);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <PageTransition>
      <main className="relative flex h-svh w-full flex-col justify-between overflow-hidden pt-[clamp(4.25rem,9.5svh,5.25rem)] pb-[max(14px,2svh)] md:justify-end md:pt-0">
        <h1 className="sr-only">
          {lang === "JP" ? "柴崎七虹 — 作品一覧" : "Nanako Shibasaki — Karya Pilihan"}
        </h1>

        <Header
          key={`header-${visitKey}`}
          lang={lang}
          onLang={setLang}
          overlayOpen={overlayOpen}
          onHome={goHome}
          onMenu={() => setMenu("work")}
          onContact={() => setMenu("contact")}
          onClose={goHome}
          dialRef={dialRef}
        />

        <MobileHeroIntro key={`mobile-intro-${visitKey}`} lang={lang} />

        <Gallery
          key={`gallery-${visitKey}`}
          lang={lang}
          onProgress={onProgress}
          paused={overlayOpen}
        />

        {menu !== null && (
          <MenuOverlay
            lang={lang}
            onLang={setLang}
            section={menu}
            onSection={setMenu}
            onSelectWork={() => setMenu(null)}
            onClose={goHome}
          />
        )}
      </main>
    </PageTransition>
  );
}
