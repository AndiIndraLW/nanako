"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { workItems } from "@/content/work";

const COPIES = 3;
const loop = Array.from({ length: COPIES }, () => workItems).flat();

type GalleryProps = {
  /** Called every frame with loop progress in [0, 1). Mutate the DOM, don't set state. */
  onProgress?: (progress: number) => void;
  onOpen?: (index: number) => void;
  paused?: boolean;
};

export default function Gallery({ onProgress, onOpen, paused = false }: GalleryProps) {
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

    const measure = () => {
      const first = panels[0];
      const firstOfMiddle = panels[workItems.length];
      const prevSet = s.setWidth;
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
      s.dirty = true;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    // ---- Input ----------------------------------------------------------
    const onWheel = (e: WheelEvent) => {
      if (pausedRef.current) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      s.target += d * unit;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || e.button !== 0) return;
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
      if (e.key === "ArrowRight") s.target += s.itemWidth;
      if (e.key === "ArrowLeft") s.target -= s.itemWidth;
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
          if (entry.isIntersecting) v.play().catch(() => {});
          else v.pause();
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

      track.style.transform = `translate3d(${-s.current}px,0,0)`;

      if (!reduceMotion) {
        const vw = window.innerWidth;
        for (const el of media) {
          const rect = el.parentElement!.getBoundingClientRect();
          if (rect.right < -100 || rect.left > vw + 100) continue;
          const offset = (rect.left + rect.width / 2 - vw / 2) / vw;
          const shift = Math.max(-1, Math.min(1, offset)) * -7;
          el.style.transform = `translate3d(${shift}%,0,0) scale(1.18)`;
        }
      }

      onProgressRef.current?.((s.current - s.setWidth) / s.setWidth);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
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
      aria-label="Selected work"
    >
      <div
        ref={trackRef}
        className="flex w-max gap-[max(6px,0.55vw)] will-change-transform"
      >
        {loop.map((item, i) => {
          const index = i % workItems.length;
          const isClone = i < workItems.length || i >= workItems.length * 2;
          return (
            <figure
              key={i}
              data-panel
              className="group m-0 shrink-0"
              aria-hidden={isClone || undefined}
            >
              <figcaption
                className="animate-fade-up mb-[max(10px,1.8svh)] text-[13px] uppercase leading-none md:text-[clamp(12px,0.85vw,17px)]"
                style={{ animationDelay: `${500 + index * 70}ms` }}
              >
                {item.label}
              </figcaption>
              <button
                type="button"
                tabIndex={isClone ? -1 : 0}
                onClick={() => {
                  if (dragDistRef.current < 6) onOpen?.(index);
                }}
                aria-label={`Open ${item.label}`}
                className="animate-panel-in relative block aspect-[4/5] h-[min(60svh,92vw)] cursor-[inherit] overflow-hidden bg-champagne outline-none focus-visible:ring-2 focus-visible:ring-crimson md:h-[min(64svh,34.5vw)]"
                style={{ animationDelay: `${150 + index * 90}ms` }}
              >
                <div
                  data-parallax
                  className="absolute inset-0 will-change-transform"
                  style={{ transform: "scale(1.18)" }}
                >
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="pointer-events-none h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      draggable={false}
                      loading={index < 4 ? "eager" : "lazy"}
                      sizes="(min-width: 768px) 28vw, 75vw"
                      className="pointer-events-none object-cover"
                    />
                  )}
                </div>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-burgundy/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full p-4 text-left text-[12px] leading-snug text-ivory transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 md:text-[clamp(11px,0.75vw,15px)]">
                  {item.caption}
                </span>
              </button>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
