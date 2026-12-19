"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const ROUTE_START_EVENT = "nanako:route-start";
const MIN_DISPLAY_MS = 380;
const SAFETY_TIMEOUT_MS = 2500;

export function startRouteLoading() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(ROUTE_START_EVENT));
  }
}

export default function RouteLoadingScreen() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  const prevPathnameRef = useRef(pathname);
  const shownAtRef = useRef<number>(0);
  const hideTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const showLoader = useCallback(() => {
    clearTimers();
    shownAtRef.current = performance.now();
    setVisible(true);
    safetyTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, SAFETY_TIMEOUT_MS);
  }, [clearTimers]);

  const scheduleHide = useCallback(() => {
    clearTimers();
    const elapsed = performance.now() - shownAtRef.current;
    const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
    hideTimerRef.current = window.setTimeout(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(false);
        });
      });
    }, remaining);
  }, [clearTimers]);

  // Listen for programmatic navigation events and internal <a> link clicks
  useEffect(() => {
    const onRouteStart = () => showLoader();

    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.hasAttribute("download") || anchor.target === "_blank") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        const normalizedTarget = url.pathname.replace(/\/+$/, "") || "/";
        const normalizedCurrent = window.location.pathname.replace(/\/+$/, "") || "/";
        if (normalizedTarget === normalizedCurrent) return;
        showLoader();
      } catch {
        // Ignore malformed URLs
      }
    };

    const onPopState = () => {
      showLoader();
    };

    window.addEventListener(ROUTE_START_EVENT, onRouteStart);
    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener(ROUTE_START_EVENT, onRouteStart);
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
    };
  }, [showLoader, clearTimers]);

  // Hide once the new pathname has mounted and settled
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (shownAtRef.current === 0) {
        shownAtRef.current = performance.now();
      }
      scheduleHide();
    }
  }, [pathname, scheduleHide]);

  return (
    <div
      aria-live="polite"
      aria-busy={visible}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory transition-opacity print:hidden ${
        visible
          ? "pointer-events-auto opacity-100 duration-150"
          : "pointer-events-none opacity-0 duration-300 ease-out"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <span
          aria-hidden
          className="border border-crimson/65 bg-crimson/[0.04] px-2 py-1 text-[0.62rem] leading-none tracking-[0.22em] text-crimson"
        >
          柴崎七虹
        </span>

        <div className="inline-flex items-baseline" aria-hidden>
          <span className="font-display text-[2.4rem] font-light leading-none tracking-[-0.06em] text-burgundy">
            N
          </span>
          <span className="-ml-[0.12em] translate-y-[0.05em] font-signature text-[2.8rem] leading-none text-crimson">
            s.
          </span>
        </div>

        <div className="relative h-[1.5px] w-28 overflow-hidden bg-rose-gold/65">
          <span className="animate-loader-slide absolute inset-y-0 left-0 w-1/2 bg-crimson" />
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy/60">
          {lang === "JP" ? "読み込み中" : "Memuat"}
        </span>
      </div>
    </div>
  );
}
