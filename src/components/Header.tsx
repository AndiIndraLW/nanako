"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, type Ref } from "react";

const CLOCKS = [
  { label: "JP", timeZone: "Asia/Tokyo" },
  { label: "ID", timeZone: "Asia/Jakarta" },
] as const;

type Time = { h: string; m: string };

function useClocks() {
  const [times, setTimes] = useState<Time[] | null>(null);
  useEffect(() => {
    const fmts = CLOCKS.map(
      (c) =>
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: c.timeZone,
        })
    );
    const update = () => {
      const now = new Date();
      setTimes(
        fmts.map((fmt) => {
          const parts = fmt.formatToParts(now);
          return {
            h: parts.find((p) => p.type === "hour")?.value ?? "--",
            m: parts.find((p) => p.type === "minute")?.value ?? "--",
          };
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return times;
}

type HeaderProps = {
  overlayOpen: boolean;
  onHome: () => void;
  onMenu: () => void;
  onContact: () => void;
  onClose: () => void;
  dialRef: Ref<HTMLSpanElement>;
};

export default function Header({ overlayOpen, onHome, onMenu, onContact, onClose, dialRef }: HeaderProps) {
  const times = useClocks();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-[18px] pt-[18px] text-[13px] uppercase leading-[1.2] md:px-[clamp(16px,1.1vw,22px)] md:pt-[clamp(16px,1.6vw,30px)] md:text-[clamp(12px,0.85vw,17px)]">
      <div className="grid grid-cols-[1fr_auto_1fr] items-start md:grid-cols-[29fr_28fr_28fr_15fr]">
        <Link
          href="/"
          onClick={onHome}
          className="animate-fade-up justify-self-start"
          style={{ animationDelay: "0ms" }}
        >
          Nanako
          <br />
          Shibasaki
        </Link>

        <Link
          href="/"
          onClick={onHome}
          aria-label="Nanako Shibasaki — home"
          className="animate-fade-up mt-[-0.05em] justify-self-center font-signature text-[52px] normal-case leading-[1] md:justify-self-start md:text-[clamp(48px,4.4vw,88px)]"
          style={{ animationDelay: "80ms" }}
        >
          Ns.
        </Link>

        <nav
          className="animate-fade-up flex flex-col items-end justify-self-end md:items-start md:justify-self-start"
          style={{ animationDelay: "160ms" }}
        >
          {overlayOpen ? (
            <button type="button" onClick={onClose} className="uppercase transition-colors hover:text-crimson">
              Close
            </button>
          ) : (
            <>
              <button type="button" onClick={onMenu} className="uppercase transition-colors hover:text-crimson">
                Menu
              </button>
              <button type="button" onClick={onContact} className="uppercase transition-colors hover:text-crimson">
                Contact
              </button>
            </>
          )}
        </nav>

        <div
          className="animate-fade-up hidden md:grid md:grid-cols-[auto_auto] md:justify-start md:gap-x-[1.2em]"
          style={{ animationDelay: "240ms" }}
        >
          {CLOCKS.map((c, i) => (
            <Fragment key={c.label}>
              <span>{c.label} time</span>
              <span className="tabular-nums">
                {times?.[i].h ?? "--"}
                <span className="animate-blink mx-[0.4em] inline-block">:</span>
                {times?.[i].m ?? "--"}
              </span>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Scroll dial: the inner dot orbits as the gallery moves. */}
      <div
        className="animate-fade-up absolute right-[clamp(16px,1.1vw,22px)] top-[clamp(16px,1.2vw,24px)] hidden size-[clamp(48px,3.6vw,72px)] rounded-full border border-burgundy md:block"
        style={{ animationDelay: "320ms" }}
        aria-hidden
      >
        <span ref={dialRef} className="absolute inset-0 will-change-transform">
          <span className="absolute left-1/2 top-[76%] size-[clamp(7px,0.45vw,9px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson" />
        </span>
      </div>
    </header>
  );
}
