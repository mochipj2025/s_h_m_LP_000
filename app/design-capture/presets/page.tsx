import type { Metadata } from "next";
import { Presets } from "./Presets";

export const metadata: Metadata = { title:"Design Presets｜見本から始めるサイト制作", description:"架空ブランドのオリジナル見本、デザイン用語、画像生成計画をまとめて選べるサイト制作プリセット。" };
export default function PresetsPage(){ return <Presets/>; }
