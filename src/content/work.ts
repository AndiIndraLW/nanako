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
      EN: "Mimosa",
      JP: "ミモザ",
      ID: "Mimosa",
    },
    caption: {
      EN: "Portrait series, early spring.",
      JP: "早春のポートレートシリーズ。",
      ID: "Seri potret, awal musim semi.",
    },
    type: "image",
    src: "/assets/hero image 2.jpg",
  },
  {
    label: {
      EN: "What I Do",
      JP: "活動内容",
      ID: "Karya & Peran",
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
      EN: "Blue Sky",
      JP: "青空",
      ID: "Langit Biru",
    },
    caption: {
      EN: "Everyday moments, shared with the community.",
      JP: "コミュニティと分かち合う、何気ない日常のひとコマ。",
      ID: "Momen keseharian yang dibagikan bersama komunitas.",
    },
    type: "image",
    src: "/assets/hero image 1.jpg",
  },
  {
    label: {
      EN: "Collaboration",
      JP: "コラボレーション",
      ID: "Kolaborasi",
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
      EN: "Highlights",
      JP: "ハイライト",
      ID: "Sorotan",
    },
    caption: {
      EN: "Runway appearances, media features & curated moments.",
      JP: "ランウェイ出演、メディア掲載、選りすぐりの瞬間。",
      ID: "Penampilan runway, liputan media & momen pilihan.",
    },
    type: "video",
    src: "/assets/video hero 3.mp4",
  },
  {
    label: {
      EN: "First Snow",
      JP: "初雪",
      ID: "Salju Pertama",
    },
    caption: {
      EN: "Winter diary.",
      JP: "冬のダイアリー。",
      ID: "Catatan musim dingin.",
    },
    type: "image",
    src: "/assets/hero image 3.jpg",
  },
];
