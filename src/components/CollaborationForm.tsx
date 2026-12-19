"use client";

import { useState, type FormEvent } from "react";
import type { Language } from "@/content/about";
import { useLanguage } from "@/context/LanguageContext";

const COLLAB_TYPES = [
  {
    id: "sponsored",
    mark: "✦",
    label: { JP: "タイアップ投稿", ID: "Konten Bersponsor" },
  },
  {
    id: "ambassador",
    mark: "♛",
    label: { JP: "ブランドアンバサダー", ID: "Brand Ambassador" },
  },
  {
    id: "review",
    mark: "◎",
    label: { JP: "商品レビュー", ID: "Ulasan Produk" },
  },
  {
    id: "event",
    mark: "✿",
    label: { JP: "イベント出演", ID: "Penampilan Acara" },
  },
  {
    id: "ugc",
    mark: "▶",
    label: { JP: "UGC制作", ID: "Pembuatan UGC" },
  },
  {
    id: "affiliate",
    mark: "∞",
    label: { JP: "アフィリエイト提携", ID: "Kemitraan Afiliasi" },
  },
  {
    id: "long-term",
    mark: "♡",
    label: { JP: "長期パートナーシップ", ID: "Kemitraan Jangka Panjang" },
  },
  {
    id: "other",
    mark: "✎",
    label: { JP: "その他のご相談", ID: "Lainnya" },
  },
] as const;

type CollabTypeId = (typeof COLLAB_TYPES)[number]["id"];

const FORM_COPY: Record<
  Language,
  {
    sectionAria: string;
    progressAria: string;
    stepAria: (n: number, status: "current" | "done" | "upcoming") => string;
    back: string;
    continue: string;
    skip: string;
    orPressEnter: string;
    errBrand: string;
    errName: string;
    errEmail: string;
    errCollab: string;
    step1Badge: string;
    step1Heading: string;
    step1Body: string;
    step1Cta: string;
    step2Eyebrow: string;
    step2Label: string;
    step2Placeholder: string;
    step3Eyebrow: (brand: string) => string;
    step3Heading: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    workEmailLabel: string;
    workEmailPlaceholder: string;
    websiteLabel: string;
    step4EyebrowNamed: (firstName: string) => string;
    step4EyebrowDefault: string;
    step4Heading: string;
    step4OnePicked: string;
    step4ManyPicked: (count: number) => string;
    step5Eyebrow: string;
    step5Label: string;
    step5Placeholder: string;
    step6Eyebrow: string;
    step6Label: string;
    step6Placeholder: string;
    step7Eyebrow: string;
    step7Heading: string;
    postcardTo: string;
    postcardMail: string;
    summaryBrand: string;
    summaryFrom: string;
    summaryWebsite: string;
    summaryType: string;
    summaryCampaign: string;
    submitBtn: string;
    sentStampPrimary: string;
    sentStampSecondary: string;
    successHeading: string;
    successBody: string;
    sendAnother: string;
  }
> = {
  JP: {
    sectionAria: "コラボレーションのお問い合わせ",
    progressAria: "フォームの進捗",
    stepAria: (n, status) =>
      `ステップ${n}${status === "current" ? "（現在）" : status === "done" ? "（完了）" : ""}`,
    back: "戻る",
    continue: "次へ進む",
    skip: "スキップ",
    orPressEnter: "または Enter キー ↵",
    errBrand: "まずはブランド名または企業名をご入力ください。",
    errName: "お名前をご入力ください。",
    errEmail: "正しいメールアドレスをご入力ください。",
    errCollab: "ご希望のコラボレーション内容を1つ以上お選びください。",
    step1Badge: "お仕事のご相談 · 受付中",
    step1Heading: "ご一緒にお仕事しませんか？",
    step1Body:
      "約60秒で入力できます。東京とジャカルタを結ぶ新しい企画について、ぜひお気軽にご相談ください。",
    step1Cta: "相談を始める",
    step2Eyebrow: "ブランド名・企業名*",
    step2Label: "まずはブランド名（または企業名）を教えてください。",
    step2Placeholder: "ブランド名または企業名を入力",
    step3Eyebrow: (brand) => `${brand} 様、はじめまして ✦`,
    step3Heading: "ご担当者様のお名前とご連絡先を教えてください。",
    fullNameLabel: "お名前*",
    fullNamePlaceholder: "ご担当者様のフルネーム",
    workEmailLabel: "メールアドレス*",
    workEmailPlaceholder: "name@company.co.jp",
    websiteLabel: "企業・ブランドサイト（任意）",
    step4EyebrowNamed: (firstName) => `${firstName} 様、複数選択いただけます`,
    step4EyebrowDefault: "コラボレーション内容*",
    step4Heading: "どのようなコラボレーションをご検討中ですか？",
    step4OnePicked: "選択ありがとうございます。複数お選びいただくことも可能です。",
    step4ManyPicked: (count) => `${count}件選択中 — 素敵な企画になりそうですね！`,
    step5Eyebrow: "企画・キャンペーン概要 · 任意",
    step5Label: "企画やキャンペーンについて少し教えてください。",
    step5Placeholder: "企画アイデア、対象商品、目的やスケジュールなどをご自由にご記入ください...",
    step6Eyebrow: "その他・補足事項 · 任意",
    step6Label: "その他にお伝えしたいことはありますか？",
    step6Placeholder: "特別なご要望、制作物の詳細、ご質問などがあればご記入ください...",
    step7Eyebrow: "送信前の確認",
    step7Heading: "入力が完了しました。こちらの内容で送信しますか？",
    postcardTo: "宛先：柴崎七虹 · Nanako Shibasaki",
    postcardMail: "航空便",
    summaryBrand: "ブランド",
    summaryFrom: "差出人",
    summaryWebsite: "サイト",
    summaryType: "ご希望内容",
    summaryCampaign: "企画概要",
    submitBtn: "お問い合わせを送信",
    sentStampPrimary: "✓ 送信完了",
    sentStampSecondary: "届きました",
    successHeading: "お問い合わせありがとうございます！ 💌",
    successBody:
      "メッセージを受け取りました。内容を確認のうえ、担当者より折り返しご連絡いたします。",
    sendAnother: "別の相談を送る",
  },
  ID: {
    sectionAria: "Formulir kolaborasi",
    progressAria: "Progres formulir",
    stepAria: (n, status) =>
      `Langkah ${n}${status === "current" ? " (saat ini)" : status === "done" ? " (selesai)" : ""}`,
    back: "Kembali",
    continue: "Lanjutkan",
    skip: "Lewati",
    orPressEnter: "atau tekan Enter ↵",
    errBrand: "Silakan masukkan nama merek atau perusahaan Anda terlebih dahulu.",
    errName: "Silakan masukkan nama lengkap Anda.",
    errEmail: "Format alamat email kerja belum sesuai.",
    errCollab: "Pilih minimal satu jenis kolaborasi yang diinginkan.",
    step1Badge: "Kartu Pos Kolaborasi · Dibuka",
    step1Heading: "Tertarik untuk bekerja sama?",
    step1Body:
      "Kirim catatan singkat dalam 60 detik — ceritakan tentang merek Anda dan ide yang bisa kita wujudkan antara Tokyo & Jakarta.",
    step1Cta: "Ya, mari berkolaborasi!",
    step2Eyebrow: "Nama Merek*",
    step2Label: "Pertama-tama, apa nama merek atau perusahaan Anda?",
    step2Placeholder: "Masukkan nama merek atau perusahaan",
    step3Eyebrow: (brand) => `Senang berkenalan, ${brand} ✦`,
    step3Heading: "Dengan siapa saya berbicara, dan bagaimana saya bisa menghubungi Anda?",
    fullNameLabel: "Nama Lengkap*",
    fullNamePlaceholder: "Nama lengkap Anda",
    workEmailLabel: "Email Kerja*",
    workEmailPlaceholder: "nama@perusahaan.com",
    websiteLabel: "Situs Web Perusahaan (opsional)",
    step4EyebrowNamed: (firstName) => `Halo ${firstName}! Pilih sebanyak yang Anda mau`,
    step4EyebrowDefault: "Jenis Kolaborasi*",
    step4Heading: "Kolaborasi seperti apa yang Anda bayangkan?",
    step4OnePicked: "Pilihan menarik — Anda bisa menambah pilihan lain atau langsung lanjut.",
    step4ManyPicked: (count) => `${count} dipilih — rencana yang seru!`,
    step5Eyebrow: "Detail Kampanye · Opsional",
    step5Label: "Ceritakan sedikit tentang kampanye Anda!",
    step5Placeholder:
      "Bagikan ide kampanye, produk, tujuan, atau hal lain yang ingin Anda sampaikan...",
    step6Eyebrow: "Informasi Tambahan · Opsional",
    step6Label: "Ada hal lain yang ingin Anda sampaikan?",
    step6Placeholder: "Permintaan khusus, ringkasan kampanye, deliverable, atau detail lainnya...",
    step7Eyebrow: "Siap Dikirim",
    step7Heading: "Semua sudah siap! Mari wujudkan karya luar biasa bersama.",
    postcardTo: "Kepada: Nanako Shibasaki · 柴崎七虹",
    postcardMail: "Pos Udara",
    summaryBrand: "Merek",
    summaryFrom: "Dari",
    summaryWebsite: "Situs Web",
    summaryType: "Kolaborasi",
    summaryCampaign: "Kampanye",
    submitBtn: "Kirim Permintaan",
    sentStampPrimary: "✓ Terkirim",
    sentStampSecondary: "届きました",
    successHeading: "Terima kasih telah menghubungi! 💌",
    successBody:
      "Permintaan kolaborasi Anda telah berhasil dikirim. Saya antusias mempelajari proyek Anda dan akan segera menghubungi Anda kembali.",
    sendAnother: "Kirim pesan lain",
  },
};

type FormData = {
  brandName: string;
  fullName: string;
  workEmail: string;
  website: string;
  collabTypes: CollabTypeId[];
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

type CollaborationFormProps = {
  initialStep?: number;
  embedded?: boolean;
  frameless?: boolean;
  onCancel?: () => void;
};

export default function CollaborationForm({
  initialStep = 1,
  embedded = false,
  frameless = false,
  onCancel,
}: CollaborationFormProps = {}) {
  const { lang } = useLanguage();
  const t = FORM_COPY[lang];

  const [step, setStep] = useState(initialStep);
  const [direction, setDirection] = useState<"next" | "prev">("next");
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
    setDirection("next");
    setStep((s) => Math.min(8, s + 1));
  };

  const back = () => {
    setError(null);
    if (step <= initialStep && onCancel) {
      onCancel();
      return;
    }
    setDirection("prev");
    setStep((s) => Math.max(1, s - 1));
  };

  const jumpTo = (target: number) => {
    if (target < initialStep && onCancel) {
      onCancel();
      return;
    }
    if (target < step && step < 8) {
      setError(null);
      setDirection("prev");
      setStep(target);
    }
  };

  const reset = () => {
    setData(INITIAL_DATA);
    setError(null);
    setDirection("prev");
    setStep(initialStep);
  };

  const toggleCollabType = (id: CollabTypeId) => {
    setError(null);
    setData((prev) => ({
      ...prev,
      collabTypes: prev.collabTypes.includes(id)
        ? prev.collabTypes.filter((item) => item !== id)
        : [...prev.collabTypes, id],
    }));
  };

  const selectedCollabLabels = data.collabTypes
    .map((id) => COLLAB_TYPES.find((c) => c.id === id)?.label[lang])
    .filter((label) => label !== undefined);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (step === 1) {
      next();
      return;
    }

    if (step === 2) {
      if (!data.brandName.trim()) {
        triggerError(t.errBrand);
        return;
      }
      next();
      return;
    }

    if (step === 3) {
      if (!data.fullName.trim()) {
        triggerError(t.errName);
        return;
      }
      if (!data.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.workEmail.trim())) {
        triggerError(t.errEmail);
        return;
      }
      next();
      return;
    }

    if (step === 4) {
      if (data.collabTypes.length === 0) {
        triggerError(t.errCollab);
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
      aria-label={t.sectionAria}
      className={embedded ? undefined : "animate-fade-up mt-14 md:mt-16"}
      style={embedded ? undefined : { animationDelay: "560ms" }}
    >
      {/* Tactile ivory stationery / postcard card */}
      <div
        className={
          frameless
            ? "relative overflow-hidden px-6 py-8 md:px-10 md:py-11"
            : "relative overflow-hidden border border-rose-gold bg-ivory px-6 py-7 md:px-9 md:py-9"
        }
      >
        {/* Decorative tilted Japanese hanko stamp in the top-right corner */}
        <div
          aria-hidden
          className="animate-stamp-in pointer-events-none absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-crimson/40 text-[11px] leading-none text-crimson/65 transition-transform duration-500 md:right-8 md:top-8 md:size-12"
          style={{ transform: `rotate(${-10 + step * 4}deg)` }}
        >
          <span className="tracking-tighter">七虹</span>
        </div>

        {/* Clickable ink-dot progress trail */}
        {step < 8 && (
          <div className="mb-8 flex items-center justify-between pr-14">
            <div className="flex items-center gap-2" role="list" aria-label={t.progressAria}>
              {Array.from({ length: TOTAL_STEPS }, (_, idx) => {
                const n = idx + 1;
                const done = n < step;
                const current = n === step;
                const status = current ? "current" : done ? "done" : "upcoming";
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={!done}
                    onClick={() => jumpTo(n)}
                    aria-label={t.stepAria(n, status)}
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
            </div>

            {step > 1 && (
              <button type="button" onClick={back} className={secondaryBtnClass}>
                &larr; {t.back}
              </button>
            )}
          </div>
        )}

        <form
          key={step}
          onSubmit={handleSubmit}
          noValidate
          className={direction === "next" ? "animate-step-next" : "animate-step-prev"}
        >
          {/* 01. Opening */}
          {step === 1 && (
            <div>
              <p className="mb-3 inline-block -rotate-1 border border-rose-gold bg-champagne/70 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-crimson">
                {t.step1Badge}
              </p>
              <h3 className="mb-3 pr-10 text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[clamp(24px,2.1vw,40px)]">
                {t.step1Heading}
              </h3>
              <p className="mb-7 max-w-[42ch] text-[14px] text-burgundy/70 md:text-[15px]">
                {t.step1Body}
              </p>
              <button type="submit" className={primaryBtnClass}>
                <span>{t.step1Cta}</span>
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
                {t.step2Eyebrow}
              </p>
              <label
                htmlFor="collab-brand"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                {t.step2Label}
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
                  placeholder={t.step2Placeholder}
                  className={inputClass}
                />
              </div>
              {error && <p className="mt-3 text-[13px] text-crimson">{error}</p>}
              <div className="mt-7 flex items-center gap-5">
                <button type="submit" className={primaryBtnClass}>
                  <span>{t.continue}</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <span className="hidden text-[11px] uppercase tracking-[0.08em] text-burgundy/40 sm:inline">
                  {t.orPressEnter}
                </span>
              </div>
            </div>
          )}

          {/* 03. Contact Information */}
          {step === 3 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-crimson">
                {t.step3Eyebrow(data.brandName.trim())}
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                {t.step3Heading}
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
                    {t.fullNameLabel}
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
                    placeholder={t.fullNamePlaceholder}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="collab-email"
                    className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-burgundy/65"
                  >
                    {t.workEmailLabel}
                  </label>
                  <input
                    id="collab-email"
                    type="email"
                    value={data.workEmail}
                    onChange={(e) => {
                      setError(null);
                      setData((prev) => ({ ...prev, workEmail: e.target.value }));
                    }}
                    placeholder={t.workEmailPlaceholder}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="collab-website"
                    className="mb-1 block text-[11px] uppercase tracking-[0.08em] text-burgundy/65"
                  >
                    {t.websiteLabel}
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
                  <span>{t.continue}</span>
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
                {firstName ? t.step4EyebrowNamed(firstName) : t.step4EyebrowDefault}
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                {t.step4Heading}
              </h3>
              <div
                key={shakeKey}
                className={`flex flex-wrap gap-2.5 ${error ? "animate-wiggle" : ""}`}
              >
                {COLLAB_TYPES.map(({ id, label, mark }) => {
                  const selected = data.collabTypes.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleCollabType(id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-all duration-200 md:text-[14px] ${
                        selected
                          ? "-rotate-1 border-burgundy bg-burgundy text-ivory shadow-[2px_2px_0_var(--color-rose-gold)]"
                          : "border-rose-gold bg-champagne/40 text-burgundy hover:-translate-y-0.5 hover:border-crimson hover:text-crimson"
                      }`}
                    >
                      <span aria-hidden className={selected ? "text-rose-gold" : "text-crimson/70"}>
                        {selected ? "✓" : mark}
                      </span>
                      <span>{label[lang]}</span>
                    </button>
                  );
                })}
              </div>
              {data.collabTypes.length > 0 && (
                <p className="mt-3 text-[12px] italic text-burgundy/60">
                  {data.collabTypes.length === 1
                    ? t.step4OnePicked
                    : t.step4ManyPicked(data.collabTypes.length)}
                </p>
              )}
              {error && <p className="mt-3 text-[13px] text-crimson">{error}</p>}
              <div className="mt-7 flex items-center gap-5">
                <button type="submit" className={primaryBtnClass}>
                  <span>{t.continue}</span>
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
                {t.step5Eyebrow}
              </p>
              <label
                htmlFor="collab-campaign"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                {t.step5Label}
              </label>
              <textarea
                id="collab-campaign"
                rows={4}
                autoFocus
                value={data.campaignDetails}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, campaignDetails: e.target.value }))
                }
                placeholder={t.step5Placeholder}
                className={`${inputClass} resize-none`}
              />
              <div className="mt-7 flex items-center gap-6">
                <button type="submit" className={primaryBtnClass}>
                  <span>{t.continue}</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <button type="button" onClick={next} className={secondaryBtnClass}>
                  {t.skip}
                </button>
              </div>
            </div>
          )}

          {/* 06. Additional Information (Optional) */}
          {step === 6 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-burgundy/55">
                {t.step6Eyebrow}
              </p>
              <label
                htmlFor="collab-additional"
                className="mb-6 block pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]"
              >
                {t.step6Label}
              </label>
              <textarea
                id="collab-additional"
                rows={4}
                autoFocus
                value={data.additionalInfo}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, additionalInfo: e.target.value }))
                }
                placeholder={t.step6Placeholder}
                className={`${inputClass} resize-none`}
              />
              <div className="mt-7 flex items-center gap-6">
                <button type="submit" className={primaryBtnClass}>
                  <span>{t.continue}</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </button>
                <button type="button" onClick={next} className={secondaryBtnClass}>
                  {t.skip}
                </button>
              </div>
            </div>
          )}

          {/* 07. Final Submission — Postcard preview */}
          {step === 7 && (
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.1em] text-crimson">
                {t.step7Eyebrow}
              </p>
              <h3 className="mb-6 pr-10 text-[22px] leading-[1.18] tracking-[-0.015em] md:text-[clamp(20px,1.8vw,34px)]">
                {t.step7Heading}
              </h3>

              <div className="mb-7 border border-dashed border-rose-gold bg-champagne/45 p-5 text-[13px] md:text-[14px]">
                <div className="mb-3 flex items-center justify-between border-b border-rose-gold pb-2 text-[10px] uppercase tracking-[0.14em] text-burgundy/60">
                  <span>{t.postcardTo}</span>
                  <span>{t.postcardMail}</span>
                </div>
                <dl className="flex flex-col gap-2">
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">{t.summaryBrand}</dt>
                    <dd className="text-right font-medium">{data.brandName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">{t.summaryFrom}</dt>
                    <dd className="text-right">
                      {data.fullName} · {data.workEmail}
                    </dd>
                  </div>
                  {data.website.trim() && (
                    <div className="flex justify-between gap-4">
                      <dt className="uppercase opacity-60">{t.summaryWebsite}</dt>
                      <dd className="text-right">{data.website}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase opacity-60">{t.summaryType}</dt>
                    <dd className="text-right">{selectedCollabLabels.join(" · ")}</dd>
                  </div>
                  {data.campaignDetails.trim() && (
                    <div className="mt-1 border-t border-rose-gold/70 pt-2">
                      <dt className="mb-0.5 text-[11px] uppercase opacity-60">
                        {t.summaryCampaign}
                      </dt>
                      <dd className="opacity-85">{data.campaignDetails}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <button type="submit" className={primaryBtnClass}>
                <span>{t.submitBtn}</span>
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
                <span>{t.sentStampPrimary}</span>
                <span>·</span>
                <span>{t.sentStampSecondary}</span>
              </div>
              <h3 className="mb-3 pr-10 text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[clamp(24px,2.1vw,40px)]">
                {t.successHeading}
              </h3>
              <p className="mb-6 max-w-[46ch] text-burgundy/80">{t.successBody}</p>
              <div className="flex items-end justify-between border-t border-rose-gold pt-5">
                <span className="font-signature text-[42px] leading-none text-burgundy">Ns.</span>
                <button type="button" onClick={reset} className={secondaryBtnClass}>
                  {t.sendAnother}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
