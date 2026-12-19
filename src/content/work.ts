import type { Language } from "@/content/about";

export type GalleryMedia = {
  type: "image" | "video";
  src: string;
  alt: Record<Language, string>;
};

export type WorkItem = {
  slug: string;
  label: Record<Language, string>;
  caption: Record<Language, string>;
  description: Record<Language, string[]>;
  type: "image" | "video";
  src: string;
  gallery: GalleryMedia[];
};

export const workItems: WorkItem[] = [
  {
    slug: "content-creation-storytelling",
    label: {
      JP: "コンテンツ制作・ストーリーテリング",
      ID: "Kreasi Konten & Penceritaan",
    },
    caption: {
      JP: "クリエイティブディレクション、ファッションモデル、ビジュアル表現。",
      ID: "Arahan kreatif, modeling fesyen & penceritaan visual digital.",
    },
    description: {
      JP: [
        "日本で培った演技の表現力とインドネシア文化への深い愛情を掛け合わせ、親しみやすくも映画のような温かみのあるコンテンツを制作しています。",
        "ショート動画のビジュアルダイアリーやファッションルックブック、TikTok・Instagramでのバイリンガル発信まで、日常の心地よさとエディトリアルの美しさを一つに紡ぎます。",
      ],
      ID: [
        "Berakar dari latar belakang seni peran di Jepang dan kecintaan mendalam pada budaya Indonesia, setiap konten dirancang agar terasa hangat, sinematik, dan dekat dengan audiens.",
        "Mulai dari visual diary berdurasi pendek, lookbook fesyen, hingga penceritaan lintas budaya di TikTok dan Instagram—setiap bingkai memadukan keseharian yang tulus dengan sentuhan editorial.",
      ],
    },
    type: "video",
    src: "/assets/video hero 1.mp4",
    gallery: [
      {
        type: "image",
        src: "/assets/hero image 2.jpg",
        alt: {
          JP: "柔らかな春の光の中のポートレート",
          ID: "Potret editorial dalam cahaya lembut",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 2.mp4",
        alt: {
          JP: "撮影のビハインド・ザ・シーン映像",
          ID: "Cuplikan gerak di balik layar",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 1.jpg",
        alt: {
          JP: "屋外ライフスタイルのワンシーン",
          ID: "Momen penceritaan gaya hidup luar ruang",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 3.mp4",
        alt: {
          JP: "ビジュアルリール・ハイライト",
          ID: "Sorotan visual reel",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 3.jpg",
        alt: {
          JP: "冬のビジュアルダイアリーの一枚",
          ID: "Potret catatan visual musim dingin",
        },
      },
    ],
  },
  {
    slug: "event",
    label: {
      JP: "イベント",
      ID: "Acara & Event",
    },
    caption: {
      JP: "イベント出演、コミュニティ交流、カルチャーショーケース。",
      ID: "Penampilan langsung, pertemuan komunitas & pagelaran budaya.",
    },
    description: {
      JP: [
        "オンラインで育まれた温かな繋がりをリアルな場へ。日本とインドネシアを結ぶカルチャーフェスティバル、ポップアップ、トークショー、ファンミーティングなどに出演しています。",
        "日本語とインドネシア語でのステージ進行から来場者との交流まで、その場の空気を大切にしたおもてなしと一体感を届けます。",
      ],
      ID: [
        "Menghadirkan kehangatan interaksi digital ke ruang nyata melalui festival budaya, pop-up showcase, gelar wicara, hingga temu komunitas antara Jepang dan Indonesia.",
        "Baik saat tampil di atas panggung dalam Bahasa Indonesia dan Jepang maupun menyapa audiens secara langsung, setiap acara selalu berpusat pada energi yang tulus dan akrab.",
      ],
    },
    type: "image",
    src: "/assets/hero image 1.jpg",
    gallery: [
      {
        type: "video",
        src: "/assets/video hero 3.mp4",
        alt: {
          JP: "イベント出演ハイライト映像",
          ID: "Sorotan video penampilan acara",
        },
      },
      {
        type: "image",
        src: "/assets/about me.jpg",
        alt: {
          JP: "出演前のバックステージ・ポートレート",
          ID: "Potret di balik panggung sebelum tampil",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 1.mp4",
        alt: {
          JP: "ショーケースの空気感を収めた映像",
          ID: "Klip suasana acara showcase",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 2.jpg",
        alt: {
          JP: "コミュニティイベントでのポートレート",
          ID: "Potret pertemuan komunitas",
        },
      },
    ],
  },
  {
    slug: "brand-collaborations",
    label: {
      JP: "ブランドコラボレーション・キャンペーン",
      ID: "Kolaborasi Merek & Kampanye",
    },
    caption: {
      JP: "ブランドタイアップ、広告キャンペーン、エディトリアル企画。",
      ID: "Kemitraan merek, kampanye komersial & proyek editorial.",
    },
    description: {
      JP: [
        "ファッション、ビューティー、ライフスタイル、グルメなど幅広いブランドと協業し、インドネシアと日本双方の感性に響くキャンペーンを企画・表現しています。",
        "明確なクリエイティブディレクションと丁寧なビジュアル制作、そして飾らないストーリーテリングで、ブランドの魅力を自然に届けます。",
      ],
      ID: [
        "Berkolaborasi dengan berbagai merek fesyen, kecantikan, gaya hidup, dan kuliner untuk merancang kampanye yang selaras secara alami bagi audiens Indonesia maupun Jepang.",
        "Setiap kerja sama memadukan arahan kreatif yang matang, produksi visual berkelas, dan penceritaan autentik agar pesan merek diterima dengan penuh kepercayaan.",
      ],
    },
    type: "video",
    src: "/assets/video hero 2.mp4",
    gallery: [
      {
        type: "image",
        src: "/assets/hero image 3.jpg",
        alt: {
          JP: "シーズナルキャンペーン・ルック",
          ID: "Tampilan kampanye musiman",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 1.mp4",
        alt: {
          JP: "コマーシャル映像クリップ",
          ID: "Klip video komersial",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 2.jpg",
        alt: {
          JP: "ビューティー＆ファッション・エディトリアル",
          ID: "Bingkai editorial kecantikan & fesyen",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 3.mp4",
        alt: {
          JP: "ランウェイ＆キャンペーン映像",
          ID: "Montase runway & kampanye",
        },
      },
    ],
  },
  {
    slug: "about-nanako",
    label: {
      JP: "ナナコについて",
      ID: "Tentang Nanako",
    },
    caption: {
      JP: "日本とインドネシアを繋ぐ、クリエイティブな架け橋。",
      ID: "Jembatan kreatif antara Jepang dan Indonesia.",
    },
    description: {
      JP: [
        "日本で演技を学び、インドネシア語を流暢に操りながらジャワ語・スンダ語・バリ語も交えて交流するナナコ。日々の発見やローカルグルメ、異文化の温もりを発信しています。",
        "二つの文化が心を開いて出会う瞬間の美しさと、等身大のやさしさを大切に活動を続けています。",
      ],
      ID: [
        "Berbekal pendidikan seni peran di Jepang dan kefasihan berbahasa Indonesia—sering menyapa dengan logat Jawa, Sunda, dan Bali—Nanako membagikan keceriaan keseharian, kuliner lokal, dan kisah lintas budaya.",
        "Karyanya merayakan rasa ingin tahu, ketulusan, dan keindahan sederhana saat dua budaya saling menyapa dengan hati terbuka.",
      ],
    },
    type: "image",
    src: "/assets/about me.jpg",
    gallery: [
      {
        type: "video",
        src: "/assets/video hero 1.mp4",
        alt: {
          JP: "パーソナル・モーションリール",
          ID: "Cuplikan personal dalam gerak",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 1.jpg",
        alt: {
          JP: "何気ない日常のひとコマ",
          ID: "Momen keseharian di luar ruang",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 3.jpg",
        alt: {
          JP: "日本の冬に撮影したポートレート",
          ID: "Potret musim dingin di Jepang",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 2.mp4",
        alt: {
          JP: "クリエイティブディレクション映像",
          ID: "Reel arahan kreatif",
        },
      },
    ],
  },
  {
    slug: "media-entertainment",
    label: {
      JP: "メディア・エンターテインメント出演",
      ID: "Penampilan Media & Hiburan",
    },
    caption: {
      JP: "ランウェイ出演、メディア掲載、選りすぐりの瞬間。",
      ID: "Penampilan runway, liputan media & momen pilihan.",
    },
    description: {
      JP: [
        "本格的な演技経験とカメラ前での表現力を活かし、ランウェイ、テレビ番組、デジタルメディアのトーク番組、雑誌の特集企画など多方面に出演しています。",
        "凛とした佇まいと親しみやすい温かさを併せ持ち、エンターテインメントの場に独自のクロスカルチャーな視点を添えます。",
      ],
      ID: [
        "Didukung pelatihan seni peran dan pembawaan yang kuat di depan kamera, Nanako tampil luwes di panggung runway, tayangan televisi, program bincang digital, hingga liputan majalah editorial.",
        "Setiap penampilannya memadukan keanggunan dan kehangatan—menghadirkan perspektif lintas budaya yang khas di dunia hiburan dan media.",
      ],
    },
    type: "video",
    src: "/assets/video hero 3.mp4",
    gallery: [
      {
        type: "image",
        src: "/assets/hero image 2.jpg",
        alt: {
          JP: "メディア掲載用ポートレート",
          ID: "Potret editorial untuk media",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 2.mp4",
        alt: {
          JP: "スタジオ収録のハイライト映像",
          ID: "Sorotan pengambilan gambar studio",
        },
      },
      {
        type: "image",
        src: "/assets/hero image 3.jpg",
        alt: {
          JP: "特集ルックブックの一枚",
          ID: "Potret fitur lookbook",
        },
      },
      {
        type: "video",
        src: "/assets/video hero 1.mp4",
        alt: {
          JP: "オンカメラ・パフォーマンス映像",
          ID: "Reel penampilan di depan kamera",
        },
      },
    ],
  },
];
