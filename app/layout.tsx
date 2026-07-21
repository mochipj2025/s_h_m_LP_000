import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROJECT（仮）｜まだ言葉になっていない課題を事業にする。",
  description: "経営の判断軸、AIによる試作、発信と販売をつなぎ、アイデアを動く事業に変えるチームです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
