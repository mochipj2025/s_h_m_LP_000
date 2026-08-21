import type { Metadata } from "next";
import { Dictionary } from "./Dictionary";

export const metadata: Metadata = {
  title: "Design Dictionary｜Webデザイン用語辞書",
  description: "Webデザインの用語を、意味とAIプロンプトへの変換例で学べるローカル保存対応の辞書。",
};

export default function DictionaryPage() { return <Dictionary />; }
