import type { Language } from "@/content/about";

export type SocialPlatform = {
  id: "tiktok" | "instagram" | "youtube";
  name: string;
  handle: string;
  href: string;
  followers: string;
  avgViews: string;
  engagement: string;
};

export type DemographicItem = {
  label: Record<Language, string>;
  percent: number;
};

export type PressPhoto = {
  id: string;
  src: string;
  filename: string;
  label: Record<Language, string>;
  orientation: "portrait" | "editorial";
};

// TODO: Replace placeholder handles, email, and audience metrics with Nanako's live analytics.
export const contactEmail = {
  label: {
    JP: "メール",
    ID: "Email",
  } satisfies Record<Language, string>,
  value: "hello@nanako.jp",
  href: "mailto:hello@nanako.jp",
};

export const socialPlatforms: SocialPlatform[] = [
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@nanakoshibasaki",
    href: "https://tiktok.com/@nanakoshibasaki",
    followers: "1.2M",
    avgViews: "420K",
    engagement: "9.2%",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@nanakoshibasaki",
    href: "https://instagram.com/nanakoshibasaki",
    followers: "380K",
    avgViews: "145K",
    engagement: "6.8%",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@nanakoshibasaki",
    href: "https://youtube.com/@nanakoshibasaki",
    followers: "140K",
    avgViews: "95K",
    engagement: "7.4%",
  },
];

export const audienceMetrics = {
  asOf: {
    ID: "Ringkasan · Q4 2026",
    JP: "データ時点 · 2026年Q4",
  } satisfies Record<Language, string>,
  highlights: [
    {
      value: "1.7M+",
      label: {
        ID: "Total Jangkauan",
        JP: "総フォロワー数",
      },
    },
    {
      value: "8.4%",
      label: {
        ID: "Rata-rata Interaksi",
        JP: "平均エンゲージメント",
      },
    },
    {
      value: "18M+",
      label: {
        ID: "Tayangan Bulanan",
        JP: "月間総再生数",
      },
    },
    {
      value: "JP · ID",
      label: {
        ID: "Bahasa Aktif",
        JP: "対応言語",
      },
    },
  ] as { value: string; label: Record<Language, string> }[],
  regions: [
    {
      label: { ID: "Indonesia", JP: "インドネシア" },
      percent: 78,
    },
    {
      label: { ID: "Jepang", JP: "日本" },
      percent: 14,
    },
    {
      label: { ID: "SG / MY & Global", JP: "東南アジア・その他" },
      percent: 8,
    },
  ] satisfies DemographicItem[],
  ageGroups: [
    {
      label: { ID: "18–24", JP: "18–24歳" },
      percent: 46,
    },
    {
      label: { ID: "25–34", JP: "25–34歳" },
      percent: 34,
    },
    {
      label: { ID: "35–44", JP: "35–44歳" },
      percent: 13,
    },
    {
      label: { ID: "Lainnya", JP: "その他" },
      percent: 7,
    },
  ] satisfies DemographicItem[],
  gender: [
    {
      label: { ID: "Perempuan", JP: "女性" },
      percent: 64,
    },
    {
      label: { ID: "Laki-laki", JP: "男性" },
      percent: 36,
    },
  ] satisfies DemographicItem[],
};

export const pressKitContent = {
  shortBio: {
    ID: "Nanako Shibasaki (柴崎七虹) adalah kreator, model, dan aktris asal Jepang yang menjembatani budaya Jepang dan Indonesia melalui penceritaan visual, fesyen, serta kehangatan keseharian. Berlatar belakang seni peran di Jepang dan fasih berbahasa Indonesia—termasuk logat Jawa, Sunda, dan Bali—ia terhubung dengan lebih dari 1,7 juta pengikut di TikTok, Instagram, dan YouTube.",
    JP: "柴崎七虹（Nanako Shibasaki）は、日本での演技経験を基盤に、ファッションや日常の温かなストーリーテリングを通じて日本とインドネシアを繋ぐクリエイター・モデル。流暢なインドネシア語に加え、ジャワ語・スンダ語・バリ語も交えた親密な発信で、TikTok・Instagram・YouTubeの総フォロワー数は170万人を超える。",
  } satisfies Record<Language, string>,
  photos: [
    {
      id: "portrait-official",
      src: "/assets/about me.jpg",
      filename: "nanako-shibasaki-press-portrait-01.jpg",
      label: {
        ID: "Potret Resmi",
        JP: "公式ポートレート",
      },
      orientation: "portrait",
    },
    {
      id: "editorial-spring",
      src: "/assets/hero image 2.jpg",
      filename: "nanako-shibasaki-editorial-02.jpg",
      label: {
        ID: "Potret Editorial",
        JP: "エディトリアルカット",
      },
      orientation: "editorial",
    },
    {
      id: "lifestyle-outdoor",
      src: "/assets/hero image 1.jpg",
      filename: "nanako-shibasaki-lifestyle-03.jpg",
      label: {
        ID: "Gaya Hidup Luar Ruang",
        JP: "ライフスタイルカット",
      },
      orientation: "portrait",
    },
    {
      id: "editorial-winter",
      src: "/assets/hero image 3.jpg",
      filename: "nanako-shibasaki-winter-04.jpg",
      label: {
        ID: "Potret Musiman",
        JP: "シーズナルカット",
      },
      orientation: "editorial",
    },
  ] satisfies PressPhoto[],
};
