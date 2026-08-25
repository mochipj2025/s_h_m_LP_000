import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mochipj2025.github.io/shm-brand/"),
  title: "PROJECT（仮）｜まだ言葉になっていない課題を事業にする。",
  description: "AIで作れる。SNSでも発信できる。その次へ。経験と得意を、売れる商品と届ける仕組みに変える事業チームです。",
  openGraph: {
    title: "まだ、言葉になっていない課題を事業にする。",
    description: "作れる。発信できる。その次へ。",
    images: [{ url: "/og.png", width: 1733, height: 909, alt: "PROJECT — まだ、言葉になっていない課題を事業にする。" }],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "まだ、言葉になっていない課題を事業にする。",
    description: "作れる。発信できる。その次へ。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
