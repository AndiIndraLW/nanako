"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@/content/about";
import { workItems } from "@/content/work";
import { useLanguage } from "@/context/LanguageContext";
import Header from "@/components/Header";
import MenuOverlay, { type OverlaySection } from "@/components/MenuOverlay";
import CollaborationForm from "@/components/CollaborationForm";
import AudienceSnapshot from "@/components/AudienceSnapshot";
import PressKit from "@/components/PressKit";
import SocialBar from "@/components/SocialBar";

const WORK_DETAIL_COPY: Record<
  Language,
  {
    prev: string;
    next: string;
    overview: string;
    gallery: string;
    slidePrev: string;
    slideNext: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
  }
> = {
  JP: {
    prev: "前へ",
    next: "次へ",
    overview: "概要",
    gallery: "ギャラリー",
    slidePrev: "前のスライド",
    slideNext: "次のスライド",
    ctaEyebrow: "お問い合わせ",
    ctaHeading: "ご一緒にお仕事しませんか？",
    ctaBody:
      "日本とインドネシアを結ぶブランドタイアップ、イベント、メディア出演、コンテンツ制作のご相談を承っています。",
    ctaButton: "お問い合わせへ",
  },
  ID: {
    prev: "Sebelumnya",
    next: "Berikutnya",
    overview: "Tentang Karya",
    gallery: "Galeri",
    slidePrev: "Slide sebelumnya",
    slideNext: "Slide berikutnya",
    ctaEyebrow: "Kolaborasi",
    ctaHeading: "Tertarik untuk berkolaborasi?",
    ctaBody:
      "Terbuka untuk kampanye merek, acara, penampilan media & penceritaan kreatif antara Jepang dan Indonesia.",
    ctaButton: "Mulai Kolaborasi",
  },
};

type WorkDetailProps = {
  index: number;
};

export default function WorkDetail({ index }: WorkDetailProps) {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const [menu, setMenu] = useState<OverlaySection | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const item = workItems[index];
  const ui = WORK_DETAIL_COPY[lang];
  const total = workItems.length;
  const prevItem = workItems[(index - 1 + total) % total];
  const nextItem = workItems[(index + 1) % total];

  const dialRef = useRef<HTMLSpanElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startScrollLeft: number }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const closeMenu = useCallback(() => setMenu(null), []);

  const openForm = () => {
    setFormOpen(true);
    requestAnimationFrame(() => {
      ctaRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  // Update the astrolabe dial with vertical scroll progress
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

  // Keyboard navigation: Escape closes menu, Left/Right arrows move between works
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu !== null) {
        closeMenu();
        return;
      }
      if (menu !== null) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        router.push(`/work/${nextItem.slug}`, { transitionTypes: ["nav-forward"] });
      }
      if (e.key === "ArrowLeft") {
        router.push(`/work/${prevItem.slug}`, { transitionTypes: ["nav-back"] });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, closeMenu, router, nextItem.slug, prevItem.slug]);

  const scrollGallery = (dir: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    const firstSlide = el.firstElementChild as HTMLElement | null;
    const step = firstSlide ? firstSlide.offsetWidth + 20 : el.clientWidth * 0.7;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow native clicks on video controls
    if ((e.target as HTMLElement).closest("video")) return;
    const el = sliderRef.current;
    if (!el || e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    el.style.cursor = "grabbing";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el || !dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.startScrollLeft - dx;
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (sliderRef.current) sliderRef.current.style.cursor = "";
  };

  return (
    <div className="min-h-svh w-full bg-champagne">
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

      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-[18px] pb-16 pt-28 md:gap-16 md:px-[clamp(1.25rem,3vw,3rem)] md:pb-24 md:pt-[14svh]">
        {/* Section 1: Hero Split — Video/Media on Left, Title & Subtitle on Right */}
        <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-12 lg:gap-16">
          <div className="animate-fade-up flex justify-center md:justify-start">
            {item.type === "video" ? (
              <video
                src={item.src}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="block h-auto max-h-[72svh] w-auto max-w-full border border-rose-gold/80 bg-ivory/50"
              />
            ) : (
              <div className="relative aspect-[4/5] max-h-[68svh] w-full overflow-hidden border border-rose-gold/80 bg-ivory/50">
                <Image
                  src={item.src}
                  alt={item.label[lang]}
                  fill
                  priority
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div
            className="animate-fade-up flex flex-col justify-center"
            style={{ animationDelay: "120ms" }}
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-rose-gold pb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-burgundy/70">
              <Link
                href={`/work/${prevItem.slug}`}
                transitionTypes={["nav-back"]}
                className="uppercase transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
              >
                ← {ui.prev}
              </Link>
              <Link
                href={`/work/${nextItem.slug}`}
                transitionTypes={["nav-forward"]}
                className="uppercase transition-colors hover:text-crimson focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
              >
                {ui.next} →
              </Link>
            </div>

            <h1 className="font-display text-[clamp(2.1rem,3.6vw,4.15rem)] font-medium leading-[1.02] tracking-[-0.02em] text-burgundy">
              {item.label[lang]}
            </h1>

            <p className="mt-5 max-w-[44ch] text-[clamp(1rem,1.25vw,1.35rem)] leading-[1.55] text-burgundy/80">
              {item.caption[lang]}
            </p>
          </div>
        </section>

        {/* Section 2: Work Description */}
        <section
          className="animate-fade-up grid grid-cols-1 gap-5 border-t border-rose-gold pt-10 md:grid-cols-[29fr_71fr] md:gap-12 md:pt-14"
          style={{ animationDelay: "200ms" }}
        >
          <h2 className="font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/85 md:pt-1.5">
            {ui.overview}
          </h2>
          <div className="max-w-[62ch] space-y-5 text-[15px] leading-[1.7] text-burgundy/85 md:text-[clamp(15px,1.08vw,19px)]">
            {item.description[lang].map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Section 3: Slidable Gallery (Images & Videos) */}
        <section
          className="animate-fade-up border-t border-rose-gold pt-10 md:pt-14"
          style={{ animationDelay: "280ms" }}
          aria-roledescription="carousel"
          aria-label={ui.gallery}
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.16em] text-crimson/85">
              {ui.gallery}
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label={ui.slidePrev}
                className="inline-flex size-9 items-center justify-center rounded-full border border-burgundy/25 bg-ivory/70 text-burgundy transition-colors hover:border-crimson hover:bg-crimson hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label={ui.slideNext}
                className="inline-flex size-9 items-center justify-center rounded-full border border-burgundy/25 bg-ivory/70 text-burgundy transition-colors hover:border-crimson hover:bg-crimson hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            className="no-scrollbar flex cursor-grab snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-smooth pb-2 select-none md:gap-6"
          >
            {item.gallery.map((media, i) => (
              <figure key={`${media.src}-${i}`} className="m-0 w-fit shrink-0 snap-start">
                <div className="h-[46svh] max-h-[480px] min-h-[280px] overflow-hidden border border-rose-gold/70 bg-ivory/50 md:h-[52svh]">
                  {media.type === "video" ? (
                    <video
                      src={media.src}
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      className="block h-full w-auto max-w-[82vw]"
                    />
                  ) : (
                    <div className="relative aspect-[4/5] h-full">
                      <Image
                        src={media.src}
                        alt={media.alt[lang]}
                        fill
                        draggable={false}
                        loading="lazy"
                        sizes="(min-width: 1024px) 27vw, (min-width: 768px) 34vw, 78vw"
                        className="pointer-events-none object-cover"
                      />
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 w-0 min-w-full text-[12px] leading-snug text-burgundy/70 md:text-[13px]">
                  {media.alt[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Section 3b: Audience & Press Kit on the About Nanako detail page */}
        {item.slug === "about-nanako" && (
          <div className="animate-fade-up flex flex-col gap-12 md:gap-14" style={{ animationDelay: "310ms" }}>
            <AudienceSnapshot lang={lang} onRequestRateCard={openForm} />
            <PressKit lang={lang} />
          </div>
        )}

        {/* Section 4: Collaboration CTA -> unfolds smoothly into multi-step postcard form */}
        <section
          ref={ctaRef}
          className="animate-fade-up border-t border-rose-gold pt-10 md:pt-14"
          style={{ animationDelay: "340ms" }}
        >
          <div
            className={`cta-shell relative overflow-hidden border border-rose-gold/85 transition-[background-color,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              formOpen
                ? "border-crimson/35 bg-ivory shadow-[0_22px_54px_-28px_rgba(166,21,25,0.22)]"
                : "bg-ivory/65 shadow-none"
            }`}
          >
            {/* Crimson ink brush-stroke sweep along the top edge when unfolding */}
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-crimson via-burgundy to-rose-gold transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                formOpen ? "scale-x-100" : "scale-x-0"
              }`}
            />

            {/* Slot 1: CTA Invitation (glides closed smoothly) */}
            <div
              aria-hidden={formOpen}
              className={`grid transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                formOpen
                  ? "pointer-events-none -translate-y-2 grid-rows-[0fr] opacity-0"
                  : "translate-y-0 grid-rows-[1fr] opacity-100"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col items-start justify-between gap-8 px-6 py-9 md:flex-row md:items-end md:px-10 md:py-12">
                  <div className="max-w-[52ch]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-crimson/85">
                      {ui.ctaEyebrow}
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.75rem,2.8vw,3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-burgundy">
                      {ui.ctaHeading}
                    </h2>
                    <p className="mt-3 text-[14px] leading-relaxed text-burgundy/75 md:text-[15px]">
                      {ui.ctaBody}
                    </p>
                  </div>

                  <button
                    type="button"
                    tabIndex={formOpen ? -1 : 0}
                    onClick={openForm}
                    className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-burgundy bg-burgundy px-6 py-3.5 font-mono text-[12px] uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:border-crimson hover:bg-crimson active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
                  >
                    <span>{ui.ctaButton}</span>
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Slot 2: Multi-step Postcard Form (unfolds smoothly in the same card) */}
            <div
              aria-hidden={!formOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-550 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                formOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "pointer-events-none grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                {formOpen && (
                  <div className="animate-postcard-unfold">
                    <CollaborationForm
                      embedded
                      frameless
                      initialStep={2}
                      onCancel={() => setFormOpen(false)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <SocialBar lang={lang} variant="footer" onMediaKit={() => setMenu("media-kit")} />
      </main>

      {menu !== null && (
        <MenuOverlay
          lang={lang}
          onLang={setLang}
          section={menu}
          onSection={setMenu}
          onSelectWork={closeMenu}
          onClose={() => router.push("/", { transitionTypes: ["nav-back"] })}
        />
      )}
    </div>
  );
}
