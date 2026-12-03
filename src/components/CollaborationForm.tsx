"use client";

import { useState, type FormEvent } from "react";

const COLLAB_TYPES = [
  { label: "Sponsored Content", mark: "✦" },
  { label: "Brand Ambassador", mark: "♛" },
  { label: "Product Review", mark: "◎" },
  { label: "Event Appearance", mark: "✿" },
  { label: "UGC Creation", mark: "▶" },
  { label: "Affiliate Partnership", mark: "∞" },
  { label: "Long-term Partnership", mark: "♡" },
  { label: "Something else", mark: "✎" },
] as const;

type FormData = {
  brandName: string;
  fullName: string;
  workEmail: string;
  website: string;
  collabTypes: string[];
  campaignDetails: string;
  additionalInfo: string;
};

const INITIAL_DATA: FormData = {
  brandName: "",
  fullName: "",
  workEmail: "",
  website: "",
  collabTypes: [],
  campaignDetails: "",
  additionalInfo: "",
};

const TOTAL_STEPS = 7;

export default function CollaborationForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const firstName = data.fullName.trim().split(/\s+/)[0] || "";

  const triggerError = (msg: string) => {
    setError(msg);
    setShakeKey((k) => k + 1);
  };

  const next = () => {
    setError(null);
    setStep((s) => Math.min(8, s + 1));
  };

  const back = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const jumpTo = (target: number) => {
    if (target < step && step < 8) {
      setError(null);
      setStep(target);
    }
  };

  const reset = () => {
    setData(INITIAL_DATA);
    setError(null);
    setStep(1);
  };

  const toggleCollabType = (type: string) => {
    setError(null);
    setData((prev) => ({
      ...prev,
      collabTypes: prev.collabTypes.includes(type)
        ? prev.collabTypes.filter((t) => t !== type)
        : [...prev.collabTypes, type],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (step === 1) {
      next();
      return;
    }

    if (step === 2) {
      if (!data.brandName.trim()) {
        triggerError("Tell me who you are first — drop your brand name above.");
        return;
      }
      next();
      return;
    }

    if (step === 3) {
      if (!data.fullName.trim()) {
        triggerError("I'd love to know your name!");
        return;
      }
      if (!data.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.workEmail.trim())) {
        triggerError("That doesn't quite look like a work email.");
        return;
      }
      next();
      return;
    }

    if (step === 4) {
      if (data.collabTypes.length === 0) {
        triggerError("Pick at least one vibe so we know where to start.");
        return;
      }
      next();
      return;
    }

    if (step === 5 || step === 6) {
      next();
      return;
    }

    if (step === 7) {
      // TODO: send `data` to an API route or email service (e.g. Resend / Formspree).
      next();
    }
  };

  const inputClass =
    "w-full border-b border-rose-gold bg-transparent py-2.5 text-[16px] text-burgundy placeholder:text-burgundy/35 focus:border-crimson focus:outline-none transition-colors md:text-[clamp(15px,1.1vw,20px)]";

  const primaryBtnClass =
    "group inline-flex items-center gap-3 rounded-full bg-burgundy px-6 py-3 text-[12px] uppercase tracking-[0.08em] text-ivory transition-all duration-300 hover:bg-crimson active:scale-[0.98] md:px-7 md:py-3.5 md:text-[13px]";

  const secondaryBtnClass =
    "text-[12px] uppercase tracking-[0.08em] text-burgundy/55 underline-offset-4 transition-colors hover:text-crimson hover:underline md:text-[13px]";

  return (
    <section
      aria-label="Collaboration inquiry"
      className="animate-fade-up mt-14 md:mt-16"
      style={{ animationDelay: "560ms" }}
    >
      {/* Tactile ivory stationery / postcard card */}
      <div className="relative overflow-hidden border border-rose-gold bg-ivory px-6 py-7 md:px-9 md:py-9">
        {/* Decorative tilted Japanese hanko stamp in the top-right corner */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-crimson/40 text-[11px] leading-none text-crimson/65 transition-transform duration-500 md:right-7 md:top-7 md:size-12"
          style={{ transform: `rotate(${-10 + step * 4}deg)` }}
        >
          <span className="tracking-tighter">七虹</span>
        </div>

        {/* Clickable ink-dot progress trail */}
        {step < 8 && (
          <div className="mb-8 flex items-center justify-between pr-14">
            <div className="flex items-center gap-2" role="list" aria-label="Form progress">
              {Array.from({ length: TOTAL_STEPS }, (_, idx) => {
                const n = idx + 1;
                const done = n < step;
                const current = n === step;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={!done}
                    onClick={() => jumpTo(n)}
                    aria-label={`Step ${n}${current ? " (current)" : done ? " (completed)" : ""}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      current
                        ? "w-7 bg-crimson"
                        : done
                          ? "w-2 cursor-pointer bg-burgundy/65 hover:scale-125 hover:bg-crimson"
                          : "w-2 cursor-default bg-rose-gold"
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-[11px] tabular-nums uppercase tracking-[0.08em] text-burgundy/55">
                0{step} / 0{TOTAL_STEPS}
              </span>
            </div>

            {step > 1 && (
              <button type="button" onClick={back} className={secondaryBtnClass}>
                &larr; Back
              </button>
            )}
          </div>
        )}

        <form key={step} onSubmit={handleSubmit} noValidate className="animate-fade-up">
          {/* 01. Opening */}
          {step === 1 && (
            <div>
              <p className="mb-3 inline-block -rotate-1 border border-rose-gold bg-champagne/70 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-crimson">
                Collab Postcard · Open
              </p>
              <h3 className="mb-3 pr-10 text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[clamp(24px,2.1vw,40px)]">
                Interested in working together?
              </h3>
              <p className="mb-7 max-w-[42ch] text-[14px] text-burgundy/70 md:text-[15px]">
                Drop a quick note in 60 seconds — tell me about your brand and what we can dream up
                between Tokyo &amp; Jakarta.
              </p>
              <button type="submit" className={primaryBtnClass}>
                <span>Yes, let&apos;s collaborate!</span>
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </button>
            </div>
          )}

          {/* 02. Brand Name */}
          {step === 2 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-burgundy/55">
                02 · Brand Name*
              </p>
              <label
                htmlFor="collab-brand"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                First things first, what&apos;s your brand&apos;s name?
              </label>
              <div key={shakeKey} className={error ? "animate-wiggle" : undefined}>
                <input
                  id="collab-brand"
                  type="text"
                  autoFocus
                  value={data.brandName}
                  onChange={(e) => {
                    setError(null);
                    setData((prev) => ({ ...prev, brandName: e.target.value }));
                  }}
                  placeholder="Enter your brand or company name"
                  className={inputClass}
                />
              </div>
              {error && <p className="mt-3 text-[13px] text-crimson">{error}</p>}
              <div className="mt-7 flex items-center gap-5">
                <button type="submit" className={primaryBtnClass}>
                  <span>Continue</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <span className="hidden text-[11px] uppercase tracking-[0.08em] text-burgundy/40 sm:inline">
                  or press Enter ↵
                </span>
              </div>
            </div>
          )}

          {/* 03. Contact Information */}
          {step === 3 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-crimson">
                Lovely to meet you, {data.brandName.trim()} ✦
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                Who am I speaking with, and how can I reach you?
              </h3>
              <div
                key={shakeKey}
                className={`flex flex-col gap-5 ${error ? "animate-wiggle" : ""}`}
              >
                <div>
                  <label
                    htmlFor="collab-fullname"
                    className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-burgundy/65"
                  >
                    Full Name*
                  </label>
                  <input
                    id="collab-fullname"
                    type="text"
                    autoFocus
                    value={data.fullName}
                    onChange={(e) => {
                      setError(null);
                      setData((prev) => ({ ...prev, fullName: e.target.value }));
                    }}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="collab-email"
                    className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-burgundy/65"
                  >
                    Work Email*
                  </label>
                  <input
                    id="collab-email"
                    type="email"
                    value={data.workEmail}
                    onChange={(e) => {
                      setError(null);
                      setData((prev) => ({ ...prev, workEmail: e.target.value }));
                    }}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="collab-website"
                    className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-burgundy/65"
                  >
                    Company Website (optional)
                  </label>
                  <input
                    id="collab-website"
                    type="url"
                    value={data.website}
                    onChange={(e) => setData((prev) => ({ ...prev, website: e.target.value }))}
                    placeholder="https://"
                    className={inputClass}
                  />
                </div>
              </div>
              {error && <p className="mt-3 text-[13px] text-crimson">{error}</p>}
              <div className="mt-7 flex items-center gap-5">
                <button type="submit" className={primaryBtnClass}>
                  <span>Continue</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* 04. Collaboration Type */}
          {step === 4 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-crimson">
                {firstName ? `Hi ${firstName}! Pick as many as you like` : "04 · Collaboration Type*"}
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                What kind of collaboration do you have in mind?
              </h3>
              <div
                key={shakeKey}
                className={`flex flex-wrap gap-2.5 ${error ? "animate-wiggle" : ""}`}
              >
                {COLLAB_TYPES.map(({ label, mark }) => {
                  const selected = data.collabTypes.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleCollabType(label)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-all duration-200 md:text-[14px] ${
                        selected
                          ? "-rotate-1 border-burgundy bg-burgundy text-ivory shadow-[2px_2px_0_var(--color-rose-gold)]"
                          : "border-rose-gold bg-champagne/40 text-burgundy hover:-translate-y-0.5 hover:border-crimson hover:text-crimson"
                      }`}
                    >
                      <span aria-hidden className={selected ? "text-rose-gold" : "text-crimson/70"}>
                        {selected ? "✓" : mark}
                      </span>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
              {data.collabTypes.length > 0 && (
                <p className="mt-3 text-[12px] italic text-burgundy/60">
                  {data.collabTypes.length === 1
                    ? "Great choice — feel free to add more or keep going."
                    : `${data.collabTypes.length} picked — love the ambition!`}
                </p>
              )}
              {error && <p className="mt-3 text-[13px] text-crimson">{error}</p>}
              <div className="mt-7 flex items-center gap-5">
                <button type="submit" className={primaryBtnClass}>
                  <span>Continue</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* 05. Campaign Details (Optional) */}
          {step === 5 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-burgundy/55">
                05 · Campaign Details · Optional
              </p>
              <label
                htmlFor="collab-campaign"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                Tell me a little about your campaign!
              </label>
              <textarea
                id="collab-campaign"
                rows={4}
                autoFocus
                value={data.campaignDetails}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, campaignDetails: e.target.value }))
                }
                placeholder="Share your campaign idea, product, objectives, or anything you'd like me to know..."
                className={`${inputClass} resize-none`}
              />
              <div className="mt-7 flex items-center gap-6">
                <button type="submit" className={primaryBtnClass}>
                  <span>Continue</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <button type="button" onClick={next} className={secondaryBtnClass}>
                  Skip
                </button>
              </div>
            </div>
          )}

          {/* 06. Additional Information (Optional) */}
          {step === 6 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-burgundy/55">
                06 · Additional Information · Optional
              </p>
              <label
                htmlFor="collab-additional"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                Anything else you&apos;d like me to know?
              </label>
              <textarea
                id="collab-additional"
                rows={4}
                autoFocus
                value={data.additionalInfo}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, additionalInfo: e.target.value }))
                }
                placeholder="Special requests, campaign brief, deliverables, or other details..."
                className={`${inputClass} resize-none`}
              />
              <div className="mt-7 flex items-center gap-6">
                <button type="submit" className={primaryBtnClass}>
                  <span>Continue</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <button type="button" onClick={next} className={secondaryBtnClass}>
                  Skip
                </button>
              </div>
            </div>
          )}

          {/* 07. Final Submission — Postcard preview */}
          {step === 7 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-crimson">
                07 · Ready to Seal &amp; Send
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                You&apos;re all set! Ready to make something amazing together?
              </h3>

              <div className="mb-7 border border-dashed border-rose-gold bg-champagne/45 p-5 text-[13px] md:text-[14px]">
                <div className="mb-3 flex items-center justify-between border-b border-rose-gold pb-2 text-[10px] uppercase tracking-[0.14em] text-burgundy/60">
                  <span>To: Nanako Shibasaki · 柴崎七虹</span>
                  <span>Air Mail</span>
                </div>
                <dl className="flex flex-col gap-2">
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">Brand</dt>
                    <dd className="text-right font-medium">{data.brandName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">From</dt>
                    <dd className="text-right">
                      {data.fullName} · {data.workEmail}
                    </dd>
                  </div>
                  {data.website.trim() && (
                    <div className="flex justify-between gap-4">
                      <dt className="uppercase opacity-60">Website</dt>
                      <dd className="text-right">{data.website}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">Vibe</dt>
                    <dd className="text-right">{data.collabTypes.join(" · ")}</dd>
                  </div>
                  {data.campaignDetails.trim() && (
                    <div className="mt-1 border-t border-rose-gold/70 pt-2">
                      <dt className="mb-0.5 text-[11px] uppercase opacity-60">Campaign</dt>
                      <dd className="opacity-85">{data.campaignDetails}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <button type="submit" className={primaryBtnClass}>
                <span>Submit Inquiry</span>
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </button>
            </div>
          )}

          {/* 08. Success Screen — Stamped postcard */}
          {step === 8 && (
            <div className="py-2">
              <div className="mb-5 inline-flex items-center gap-2 border-2 border-crimson px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-crimson animate-stamp-in">
                <span>✓ Sent</span>
                <span>·</span>
                <span>届きました</span>
              </div>
              <h3 className="mb-3 pr-10 text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[clamp(24px,2.1vw,40px)]">
                Thank you for reaching out! 💌
              </h3>
              <p className="mb-6 max-w-[46ch] text-burgundy/80">
                Your inquiry has been successfully submitted. I&apos;m excited to learn more about
                your project and will get back to you soon!.
              </p>
              <div className="flex items-end justify-between border-t border-rose-gold pt-5">
                <span className="font-signature text-[42px] leading-none text-burgundy">Ns.</span>
                <button type="button" onClick={reset} className={secondaryBtnClass}>
                  Send another note
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
