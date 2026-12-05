"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import MenuOverlay, { type OverlaySection } from "@/components/MenuOverlay";
import Lightbox from "@/components/Lightbox";
import type { Language } from "@/content/about";
import { workItems } from "@/content/work";

export default function Home() {
  const [lang, setLang] = useState<Language>("EN");
  const [menu, setMenu] = useState<OverlaySection | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [visitKey, setVisitKey] = useState(0);
  const dialRef = useRef<HTMLSpanElement>(null);

  const overlayOpen = menu !== null || lightbox !== null;

  const goHome = useCallback(() => {
    setMenu(null);
    setLightbox(null);
    setVisitKey((k) => k + 1);
  }, []);

  const close = useCallback(() => {
    if (menu !== null) {
      goHome();
      return;
    }
    setLightbox(null);
  }, [menu, goHome]);

  const onProgress = useCallback((p: number) => {
    if (dialRef.current) dialRef.current.style.transform = `rotate(${p * 360}deg)`;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (lightbox !== null && e.key === "ArrowRight") setLightbox((lightbox + 1) % workItems.length);
      if (lightbox !== null && e.key === "ArrowLeft")
        setLightbox((lightbox - 1 + workItems.length) % workItems.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, lightbox]);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setVisitKey((k) => k + 1);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <main className="relative flex h-svh w-full flex-col justify-end overflow-hidden pb-[max(14px,2svh)]">
      <h1 className="sr-only">Nanako Shibasaki — Selected work</h1>

      <Header
        key={`header-${visitKey}`}
        lang={lang}
        onLang={setLang}
        overlayOpen={overlayOpen}
        onHome={goHome}
        onMenu={() => setMenu("work")}
        onContact={() => setMenu("contact")}
        onClose={close}
        dialRef={dialRef}
      />

      <Gallery
        key={`gallery-${visitKey}`}
        lang={lang}
        onProgress={onProgress}
        onOpen={setLightbox}
        paused={overlayOpen}
      />

      {menu !== null && (
        <MenuOverlay
          lang={lang}
          onLang={setLang}
          section={menu}
          onSection={setMenu}
          onSelectWork={(i) => {
            setMenu(null);
            setLightbox(i);
          }}
          onClose={goHome}
        />
      )}
      {lightbox !== null && <Lightbox lang={lang} index={lightbox} onIndex={setLightbox} />}
    </main>
  );
}
