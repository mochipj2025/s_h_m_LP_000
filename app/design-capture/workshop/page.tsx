import type { Metadata } from "next";
import { Workshop } from "./Workshop";

export const metadata: Metadata = {
  title: "Design Foundry｜サイト制作プロンプト工房",
  description: "参考デザインと制作条件を組み合わせ、LP・Webサイト制作のプロンプトをつくるローカル保存ツール。",
};

export default function WorkshopPage() {
  return <Workshop />;
}
