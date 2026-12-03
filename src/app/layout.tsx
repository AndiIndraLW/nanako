import type { Metadata } from "next";
import { Geist, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const signature = Mrs_Saint_Delafield({
  variable: "--font-sig",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nanako Shibasaki",
  description:
    "Nanako Shibasaki — creative direction, modeling & visual storytelling between Japan and Indonesia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${signature.variable} h-full antialiased`}
    >
      <body className="h-full">{children}</body>
    </html>
  );
}
