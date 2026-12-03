"use client";

import Image from "next/image";
import { workItems } from "@/content/work";

type LightboxProps = {
  index: number;
  onIndex: (i: number) => void;
};

export default function Lightbox({ index, onIndex }: LightboxProps) {
  const item = workItems[index];
  const total = workItems.length;
  const go = (d: number) => onIndex((index + d + total) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.label}
      className="animate-overlay-in fixed inset-0 z-40 flex flex-col bg-champagne px-[18px] pb-[18px] pt-28 md:px-[clamp(16px,1.1vw,22px)] md:pb-[clamp(16px,1.1vw,22px)] md:pt-[16svh]"
    >
      <div key={index} className="animate-fade-up relative min-h-0 flex-1">
        {item.type === "video" ? (
          <video
            src={item.src}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="h-full w-full object-contain"
          />
        ) : (
          <Image src={item.src} alt={item.label} fill sizes="100vw" className="object-contain" />
        )}
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto] items-end gap-4 text-[13px] uppercase leading-[1.2] md:grid-cols-[29fr_56fr_15fr] md:text-[clamp(12px,0.85vw,17px)]">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="hidden md:block">
          {item.label}
          <br />
          <span className="normal-case opacity-70">{item.caption}</span>
        </span>
        <span className="flex gap-6 justify-self-end">
          <button type="button" onClick={() => go(-1)} className="uppercase transition-colors hover:text-crimson">
            Prev
          </button>
          <button type="button" onClick={() => go(1)} className="uppercase transition-colors hover:text-crimson">
            Next
          </button>
        </span>
      </div>
    </div>
  );
}
