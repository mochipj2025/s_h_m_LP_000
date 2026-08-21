import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prompt Deck｜Stable Diffusion Prompt Maker",
  description: "人物プロンプト、モデル・LoRA、漫画のコマ設計をひとつにまとめる制作スタジオ。",
};

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
