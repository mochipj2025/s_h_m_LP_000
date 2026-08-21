import type { Metadata } from "next";
import { Presets } from "./Presets";

export const metadata: Metadata = { title:"Design Presets｜見本から始めるサイト制作", description:"見本ページ、デザイン用語、参考サイト、画像生成計画をまとめて選べるサイト制作プリセット。" };
export default function PresetsPage(){ return <Presets/>; }
