import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Mono,
  Pinyon_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import RouteLoadingScreen from "@/components/RouteLoadingScreen";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

const signature = Pinyon_Script({
  variable: "--font-sig",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "柴崎七虹 · Nanako Shibasaki",
  description:
    "柴崎七虹（Nanako Shibasaki）— 日本とインドネシアを繋ぐクリエイティブディレクション・モデル・ビジュアル表現。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${plusJakarta.variable} ${cormorant.variable} ${dmMono.variable} ${signature.variable} h-full antialiased`}
    >
      <body className="h-full">
        <LanguageProvider>
          {children}
          <RouteLoadingScreen />
        </LanguageProvider>
      </body>
    </html>
  );
}
