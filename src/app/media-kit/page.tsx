import type { Metadata } from "next";
import MediaKitSheet from "@/components/MediaKitSheet";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "公式メディアキット・プレス — 柴崎七虹",
  description:
    "柴崎七虹（Nanako Shibasaki）のオーディエンス実績、視聴者属性、公式プロフィール、宣材写真一覧。",
};

export default function MediaKitPage() {
  return (
    <PageTransition>
      <MediaKitSheet />
    </PageTransition>
  );
}
