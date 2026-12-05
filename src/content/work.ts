import type { Language } from "@/content/about";

export type WorkItem = {
  label: Record<Language, string>;
  caption: Record<Language, string>;
  type: "image" | "video";
  src: string;
};

export const workItems: WorkItem[] = [
  {
    label: {
      EN: "Content Creation & Storytelling",
      JP: "コンテンツ制作・ストーリーテリング",
      ID: "Kreasi Konten & Penceritaan",
    },
    caption: {
      EN: "Creative direction, fashion modeling & digital visual storytelling.",
      JP: "クリエイティブディレクション、ファッションモデル、ビジュアル表現。",
      ID: "Arahan kreatif, modeling fesyen & penceritaan visual digital.",
    },
    type: "video",
    src: "/assets/video hero 1.mp4",
  },
  {
    label: {
      EN: "Event",
      JP: "イベント",
      ID: "Acara & Event",
    },
    caption: {
      EN: "Live appearances, community gatherings & cultural showcases.",
      JP: "イベント出演、コミュニティ交流、カルチャーショーケース。",
      ID: "Penampilan langsung, pertemuan komunitas & pagelaran budaya.",
    },
    type: "image",
    src: "/assets/hero image 1.jpg",
  },
  {
    label: {
      EN: "Brand Collaborations & Campaigns",
      JP: "ブランドコラボレーション・キャンペーン",
      ID: "Kolaborasi Merek & Kampanye",
    },
    caption: {
      EN: "Brand partnerships, commercial campaigns & editorial projects.",
      JP: "ブランドタイアップ、広告キャンペーン、エディトリアル企画。",
      ID: "Kemitraan merek, kampanye komersial & proyek editorial.",
    },
    type: "video",
    src: "/assets/video hero 2.mp4",
  },
  {
    label: {
      EN: "About Nanako",
      JP: "ナナコについて",
      ID: "Tentang Nanako",
    },
    caption: {
      EN: "A creative bridge between Japan and Indonesia.",
      JP: "日本とインドネシアを繋ぐ、クリエイティブな架け橋。",
      ID: "Jembatan kreatif antara Jepang dan Indonesia.",
    },
    type: "image",
    src: "/assets/about me.jpg",
  },
  {
    label: {
      EN: "Media & Entertainment Appearances",
      JP: "メディア・エンターテインメント出演",
      ID: "Penampilan Media & Hiburan",
    },
    caption: {
      EN: "Runway appearances, media features & curated moments.",
      JP: "ランウェイ出演、メディア掲載、選りすぐりの瞬間。",
      ID: "Penampilan runway, liputan media & momen pilihan.",
    },
    type: "video",
    src: "/assets/video hero 3.mp4",
  },
];
