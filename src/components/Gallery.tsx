"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Language } from "@/content/about";
import { workItems } from "@/content/work";
import { startRouteLoading } from "@/components/RouteLoadingScreen";

const COPIES = 3;
const loop = Array.from({ length: COPIES }, () => workItems).flat();

const GALLERY_COPY: Record<Language, { label: string; openPrefix: string }> = {
  JP: { label: "作品一覧", openPrefix: "開く：" },
  ID: { label: "Karya Pilihan", openPrefix: "Buka " },
};

type GalleryProps = {
  lang: Language;
  /** Called every frame with loop progress in [0, 1). Mutate the DOM, don't set state. */
  onProgress?: (progress: number) => void;
  paused?: boolean;
};

export default function Gallery({ lang, onProgress, paused = false }: GalleryProps) {
  const router = useRouter();
  const ui = GALLERY_COPY[lang];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const onProgressRef = useRef(onProgress);
  const dragDistRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused;
    onProgressRef.current = onProgress;
  }, [paused, onProgress]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = {
      target: 0,
      current: 0,
      setWidth: 0,
      itemWidth: 0,
      dragging: false,
      lastX: 0,
      dirty: true,
    };

    const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-panel]"));
    const media = Array.from(track.querySelectorAll<HTMLElement>("[data-parallax]"));
    let panelOffsets: number[] = [];
    let panelWidth = 0;
    let viewportWidth = window.innerWidth;

    const applyTransforms = () => {
      track.style.transform = `translate3d(${-s.current}px,0,0)`;

      if (!reduceMotion && viewportWidth > 0) {
        for (let i = 0; i < media.length; i++) {
          const left = panelOffsets[i] - s.current;
          if (left + panelWidth < -100 || left > viewportWidth + 100) continue;
          const offset = (left + panelWidth * 0.5 - viewportWidth * 0.5) / viewportWidth;
          const shift = Math.max(-1, Math.min(1, offset)) * -7;
          media[i].style.transform = `translate3d(${shift}%,0,0) scale(1.18)`;
        }
      }

      if (s.setWidth > 0) {
        onProgressRef.current?.((s.current - s.setWidth) / s.setWidth);
      }
    };

    const measure = () => {
      const first = panels[0];
      const firstOfMiddle = panels[workItems.length];
      const prevSet = s.setWidth;
      viewportWidth = window.innerWidth;
      panelWidth = first.offsetWidth;
      panelOffsets = panels.map((p) => p.offsetLeft);
      s.setWidth = firstOfMiddle.offsetLeft - first.offsetLeft;
      s.itemWidth = s.setWidth / workItems.length;
      if (!prevSet) {
        // Start inside the middle copy, with the first panel half off-screen (like the reference).
        s.current = s.target = s.setWidth + s.itemWidth * 0.5;
      } else {
        const ratio = s.setWidth / prevSet;
        s.current *= ratio;
        s.target *= ratio;
      }
      applyTransforms();
      s.dirty = false;
    };

    measure();
    const readyRaf = requestAnimationFrame(() => {
      track.dataset.ready = "true";
    });
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(viewport);

    // ---- Defer video playback until the entrance animation settles ------
    let videosUnlocked = reduceMotion;
    const visibleVideos = new Set<HTMLVideoElement>();
    const unlockVideos = () => {
      if (videosUnlocked) return;
      videosUnlocked = true;
      for (const v of visibleVideos) v.play().catch(() => {});
    };
    const videoTimer = reduceMotion ? 0 : window.setTimeout(unlockVideos, 650);

    // ---- Input ----------------------------------------------------------
    const onWheel = (e: WheelEvent) => {
      if (pausedRef.current) return;
      e.preventDefault();
      unlockVideos();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      s.target += d * unit;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || e.button !== 0) return;
      unlockVideos();
      s.dragging = true;
      s.lastX = e.clientX;
      dragDistRef.current = 0;
      viewport.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!s.dragging) return;
      const dx = e.clientX - s.lastX;
      s.lastX = e.clientX;
      dragDistRef.current += Math.abs(dx);
      s.target -= dx * (e.pointerType === "touch" ? 1.6 : 1.2);
    };
    const onPointerUp = () => {
      s.dragging = false;
      viewport.style.cursor = "";
    };

    const onKey = (e: KeyboardEvent) => {
      if (pausedRef.current) return;
      if (e.key === "ArrowRight") {
        unlockVideos();
        s.target += s.itemWidth;
      }
      if (e.key === "ArrowLeft") {
        unlockVideos();
        s.target -= s.itemWidth;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKey);

    // ---- Videos only play while visible ---------------------------------
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            visibleVideos.add(v);
            if (videosUnlocked) v.play().catch(() => {});
          } else {
            visibleVideos.delete(v);
            v.pause();
          }
        }
      },
      { rootMargin: "0px 10% 0px 10%" }
    );
    track.querySelectorAll("video").forEach((v) => io.observe(v));

    // ---- Render loop ----------------------------------------------------
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const diff = s.target - s.current;
      if (Math.abs(diff) < 0.05 && !s.dirty) return;
      s.dirty = false;

      s.current += reduceMotion ? diff : diff * 0.085;

      // Infinite wrap: keep `current` inside the middle copy.
      if (s.current >= s.setWidth * 2) {
        s.current -= s.setWidth;
        s.target -= s.setWidth;
      } else if (s.current < s.setWidth) {
        s.current += s.setWidth;
        s.target += s.setWidth;
      }

      applyTransforms();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(readyRaf);
      cancelAnimationFrame(raf);
      window.clearTimeout(videoTimer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className="relative w-full cursor-grab touch-none select-none overflow-hidden"
      aria-roledescription="carousel"
      aria-label={ui.label}
    >
      <div
        ref={trackRef}
        data-gallery-track
        className="flex w-max gap-[max(6px,0.55vw)] will-change-transform"
      >
        {loop.map((item, i) => {
          const index = i % workItems.length;
          const isClone = i < workItems.length || i >= workItems.length * 2;
          const isInitialVisible = !isClone && index < 5;
          return (
            <figure
              key={i}
              data-panel
              className="group m-0 shrink-0"
              aria-hidden={isClone || undefined}
            >
              <figcaption
                title={item.label[lang]}
                className={`${isInitialVisible ? "animate-caption-in " : ""}mb-[max(10px,1.8svh)] w-0 min-w-full truncate text-[13px] uppercase leading-none md:text-[clamp(12px,0.85vw,17px)]`}
                style={isInitialVisible ? { animationDelay: `${180 + index * 60}ms` } : undefined}
              >
                {item.label[lang]}
              </figcaption>
              <button
                type="button"
                tabIndex={isClone ? -1 : 0}
                onClick={() => {
                  if (dragDistRef.current < 6) {
                    startRouteLoading();
                    router.push(`/work/${item.slug}`);
                  }
                }}
                aria-label={`${ui.openPrefix}${item.label[lang]}`}
                className={`${isInitialVisible ? "animate-panel-in " : ""}relative block aspect-[4/5] h-[min(54svh,94vw)] cursor-[inherit] overflow-hidden bg-champagne outline-none focus-visible:ring-2 focus-visible:ring-crimson md:h-[min(64svh,34.5vw)]`}
                style={isInitialVisible ? { animationDelay: `${60 + index * 70}ms` } : undefined}
              >
                <div
                  data-parallax
                  className="absolute inset-0"
                  style={{ transform: "scale(1.18)" }}
                >
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      preload={isInitialVisible ? "metadata" : "none"}
                      className="pointer-events-none h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.label[lang]}
                      fill
                      draggable={false}
                      loading={isInitialVisible ? "eager" : "lazy"}
                      fetchPriority={isInitialVisible ? (index <= 1 ? "high" : "auto") : "low"}
                      sizes="(min-width: 768px) 28vw, 75vw"
                      className="pointer-events-none object-cover"
                    />
                  )}
                </div>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-burgundy/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full p-4 text-left text-[12px] leading-snug text-ivory transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 md:text-[clamp(11px,0.75vw,15px)]">
                  {item.caption[lang]}
                </span>
              </button>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
