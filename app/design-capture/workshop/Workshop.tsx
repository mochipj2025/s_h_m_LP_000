"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { DESIGN_TERMS, DESIGN_TERMS_KEY } from "../dictionary/terms";
import { DESIGN_PRESETS, PENDING_PRESET_KEY } from "../presets/preset-data";
import styles from "./workshop.module.css";

type SiteType = "LP" | "SITE" | "PORTFOLIO";
type Tone = "静かで上質" | "大胆で先鋭的" | "親しみやすい" | "信頼感が高い";
type Draft = { projectName: string; siteType: SiteType; purpose: string; audience: string; cta: string; tone: Tone; sections: string; notes: string; selectedReferences: string[]; selectedTerms: string[]; presetId: string };
type CustomReference = { id: string; name: string; url: string; note: string };
type SavedRecipe = { id: string; name: string; createdAt: string; draft: Draft; prompt: string };
type FoundryBackup = { version: 1; exportedAt: string; draft: Draft; prompt: string; recipes: SavedRecipe[]; customReferences: CustomReference[] };

const DRAFT_KEY = "design-foundry:draft:v1";
const RECIPES_KEY = "design-foundry:recipes:v1";
const CUSTOM_REFERENCES_KEY = "design-foundry:references:v1";

const defaultDraft: Draft = {
  projectName: "", siteType: "LP", purpose: "", audience: "", cta: "", tone: "静かで上質",
  sections: "ファーストビュー、課題提起、価値・特徴、実績、お客様の声、FAQ、CTA", notes: "", selectedReferences: ["meoto"], selectedTerms: [], presetId: "",
};

const siteTypes: { id: SiteType; label: string; description: string }[] = [
  { id: "LP", label: "LP", description: "販売・集客ページ" },
  { id: "SITE", label: "SITE", description: "複数ページのサイト" },
  { id: "PORTFOLIO", label: "PORTFOLIO", description: "作品・実績紹介" },
];
const tones: Tone[] = ["静かで上質", "大胆で先鋭的", "親しみやすい", "信頼感が高い"];

const references = [
  { id: "meoto", name: "Meoto", image: "/design-collection/meoto.png", tag: "静謐 / 和 / 写真", direction: "画面いっぱいの写真、縦組み、明朝体、たっぷりした余白による静かな情緒" },
  { id: "indigo", name: "Indigo", image: "/design-collection/indigo-laboratory.png", tag: "映像 / 黒 / 大胆", direction: "黒い背景、全画面映像、巨大なロゴ、物語を選ばせるタイポグラフィ中心の導線" },
  { id: "haoqi", name: "HAOQI", image: "/design-collection/haoqi.jpg", tag: "グリッド / 3D / 遊び", direction: "厳密な12カラムグリッド、透明感のある3D文字、技術的な骨格と遊びの対比" },
  { id: "spectral", name: "Spectral Field", image: "/design-collection/spectral-field.png", tag: "生成 / HUD / 実験", direction: "生成アートを主役にしたキャンバスと、計測器のような固定UIのレイヤー構造" },
  { id: "yellow", name: "House of Yellow", image: "/design-collection/house-of-yellow.jpg", tag: "コラージュ / 動き / 熱量", direction: "淡い黄色のフレーム、映像コラージュ、回転ロゴと手描き要素による制作現場の熱量" },
];

function createPrompt(draft: Draft, customReferences: CustomReference[]) {
  const preset = DESIGN_PRESETS.find((item) => item.id === draft.presetId);
  const selected = references.filter((reference) => draft.selectedReferences.includes(reference.id)).map((reference) => `- ${reference.name}: ${reference.direction}`);
  const custom = customReferences.filter((reference) => draft.selectedReferences.includes(reference.id)).map((reference) => `- ${reference.name} (${reference.url}): ${reference.note || "画面構成とトーンを参考にする"}`);
  const referenceLines = [...selected, ...custom];
  const vocabularyLines = DESIGN_TERMS.filter((term) => draft.selectedTerms.includes(term.id)).map((term) => `- ${term.name}（${term.japanese}）: ${term.prompt}`);
  const typeLabel = draft.siteType === "LP" ? "1ページ完結のランディングページ" : draft.siteType === "SITE" ? "複数ページのWebサイト" : "ポートフォリオサイト";
  return `# Webサイト制作プロンプト

## ROLE
あなたは、ブランド設計・情報設計・UI/UX・フロントエンド実装を一貫して担当できるシニアWebデザイナーです。見た目を模倣するのではなく、参考サイトから設計原則を抽出し、目的に合う独自のデザインへ翻訳してください。

## PROJECT
- プロジェクト名: ${draft.projectName || "未定"}
- 制作物: ${typeLabel}
- 目的: ${draft.purpose || "目的を整理し、最適な成果地点を提案する"}
- ターゲット: ${draft.audience || "想定ユーザーを仮説として定義する"}
- 最重要CTA: ${draft.cta || "目的に合う主要CTAを提案する"}
- 目指す印象: ${draft.tone}

## STARTING PRESET
${preset ? `- プリセット: ${preset.name}（${preset.japanese}）\n- コンセプト: ${preset.description}\n- 基本パレット: ${preset.palette.join(" / ")}` : "- プリセット指定なし。入力条件から独自のコンセプトを設計する。"}

## DESIGN REFERENCES
以下はコピー元ではなく、設計思想を抽出するための参考です。
${referenceLines.length ? referenceLines.join("\n") : "- 特定の参考なし。目的に合う独自のビジュアルシステムを提案する。"}

複数の参考を混ぜる場合は、各要素をそのまま足し合わせず、共通するリズム・余白・視線誘導・情報密度を整理し、ひとつの一貫したデザインルールに統合してください。

## DESIGN VOCABULARY
採用するデザイン用語と、今回の実装での意味:
${vocabularyLines.length ? vocabularyLines.join("\n") : "- 指定なし。目的に合うデザイン原則を選び、採用理由を説明する。"}

用語を表面的な装飾名として扱わず、情報設計、視線誘導、可読性、操作性にどう役立つかを示してください。流行表現を使う場合もアクセシビリティと性能を優先します。

## INFORMATION ARCHITECTURE
必要な構成:
${draft.sections || "目的達成に必要なセクション構成を提案する"}

各セクションについて、役割・伝える内容・次の行動へのつながりを設計してください。ファーストビューでは「誰の、どんな課題を、どう変えるか」とCTAが短時間で理解できるようにします。

## VISUAL SYSTEM
- 色: ベース、テキスト、アクセント、境界線を役割ごとに定義し、カラーコードを提示する
- 書体: 日本語と英数字の組み合わせ、ウェイト、見出し階層を定義する
- レイアウト: グリッド、最大幅、余白スケール、角丸、罫線のルールを定義する
- 写真・図版: 必要な素材の内容、構図、トーン、アスペクト比を具体化する
- 動き: 意味のある箇所だけに使い、prefers-reduced-motionにも対応する
- 独自性: 参考サイト固有のロゴ、コピー、画像、装飾を複製しない

## INTERACTION & RESPONSIVE
- モバイルファーストで、360px / 768px / 1280px以上を想定する
- 主要CTAはタッチしやすく、キーボード操作と明確なフォーカス表示に対応する
- hoverだけに依存せず、読み順と操作順を一致させる
- 画像によるレイアウトシフトを防ぎ、重要情報を初期表示する

## IMPLEMENTATION QUALITY
- セマンティックHTML、再利用可能なコンポーネント、保守しやすいCSSで実装する
- WCAGを意識したコントラスト、代替テキスト、ラベル、見出し構造を用意する
- 不要なライブラリを増やさず、画像最適化と読み込み速度を考慮する
- ダミーの英語ではなく、このプロジェクトに合う具体的な日本語コピーを作成する
- デスクトップとモバイルの両方で、余白・改行・画像トリミングを目視確認する

## IMAGE GENERATION WORKFLOW
サイト実装と並行して、利用可能な画像生成ツールで必要素材を制作してください。デザイン方針が固まった時点で画像生成を開始し、レイアウト実装を待たせないように進めます。

アートディレクション:
${preset?.imageDirection || "サイトの目的、ターゲット、配色に合う一貫した写真・図版スタイルを定義する。過度に汎用的なストックフォト表現を避ける。"}

生成する素材:
${preset ? preset.imageAssets.map((asset, index) => `${index + 1}. ${asset.role} / ${asset.ratio}\n   Prompt: ${asset.prompt}`).join("\n") : "1. hero / 16:9\n   Prompt: プロジェクトの価値を象徴するメインビジュアル。サイトのトーンと配色に合わせ、文字やロゴを画像へ含めない。\n2. supporting image / 4:3\n   Prompt: サービスの利用場面またはブランドの背景を伝える補助ビジュアル。メイン画像と同じ光、色、質感で統一する。"}

画像生成時のルール:
- 画像内に文字、ロゴ、UI、ウォーターマークを生成しない
- 同じシリーズでは光、色温度、レンズ感、質感を統一する
- 生成後に破綻、不要な文字、手指、顔、商品形状を目視確認し、問題があれば再生成する
- 完成画像を意味のわかるファイル名でpublic配下へ保存し、適切なaltとサイズを設定する
- 画像生成ツールが使えない場合は、必要なプロンプト一覧と配置先を残し、比率を保つプレースホルダーで実装を継続する

## ADDITIONAL NOTES
${draft.notes || "特になし。目的から必要な判断を補い、仮定した点を明示する。"}

## DELIVERABLES
1. デザインコンセプトを3〜5文で説明
2. ページ構成と各セクションのコピー
3. カラー・書体・余白・画像方針のデザイントークン
4. 実装可能な完成コード
5. レスポンシブ、アクセシビリティ、表示速度の確認結果

まず全体を一貫した方針で設計し、そのまま実装まで進めてください。判断に必要な情報が不足する場合は、結果を大きく左右する質問だけを最大3つ確認してください。`;
}

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

export function Workshop() {
  const [draft, setDraft] = useState<Draft>(defaultDraft);
  const [prompt, setPrompt] = useState("");
  const [recipes, setRecipes] = useState<SavedRecipe[]>([]);
  const [customReferences, setCustomReferences] = useState<CustomReference[]>([]);
  const [customInput, setCustomInput] = useState({ name: "", url: "", note: "" });
  const [hydrated, setHydrated] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [status, setStatus] = useState("入力内容を自動保存します");
  const didHydrate = useRef(false);
  const backupInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (didHydrate.current) return;
    didHydrate.current = true;
    const storedDraft = safeParse<{ draft: Draft; prompt: string } | null>(localStorage.getItem(DRAFT_KEY), null);
    const selectedTerms = safeParse<string[]>(localStorage.getItem(DESIGN_TERMS_KEY), []);
    const pendingPresetId = localStorage.getItem(PENDING_PRESET_KEY);
    const pendingPreset = DESIGN_PRESETS.find((preset) => preset.id === pendingPresetId);
    const restored = storedDraft?.draft ? { ...defaultDraft, ...storedDraft.draft, selectedTerms: selectedTerms.length ? selectedTerms : storedDraft.draft.selectedTerms || [] } : { ...defaultDraft, selectedTerms };
    if (pendingPreset) {
      setDraft({ ...restored, projectName:"", presetId:pendingPreset.id, siteType:pendingPreset.siteType, purpose:pendingPreset.purpose, cta:pendingPreset.cta, tone:pendingPreset.tone, sections:pendingPreset.sections, selectedReferences:pendingPreset.referenceIds, selectedTerms:pendingPreset.termIds });
      setPrompt("");
      localStorage.removeItem(PENDING_PRESET_KEY);
      setStatus(`${pendingPreset.japanese}を読み込みました`);
    } else {
      setDraft(restored);
      if (storedDraft?.prompt) setPrompt(storedDraft.prompt);
    }
    setRecipes(safeParse(localStorage.getItem(RECIPES_KEY), []));
    setCustomReferences(safeParse(localStorage.getItem(CUSTOM_REFERENCES_KEY), []));
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) { localStorage.setItem(DRAFT_KEY, JSON.stringify({ draft, prompt })); setStatus("この端末に保存済み"); } }, [draft, prompt, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes)); }, [recipes, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(CUSTOM_REFERENCES_KEY, JSON.stringify(customReferences)); }, [customReferences, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(DESIGN_TERMS_KEY, JSON.stringify(draft.selectedTerms)); }, [draft.selectedTerms, hydrated]);

  const allReferenceCount = useMemo(() => references.length + customReferences.length, [customReferences.length]);
  function updateDraft<K extends keyof Draft>(key: K, value: Draft[K]) { setStatus("保存中…"); setDraft((current) => ({ ...current, [key]: value })); }
  function toggleReference(id: string) { const selected = draft.selectedReferences.includes(id); updateDraft("selectedReferences", selected ? draft.selectedReferences.filter((item) => item !== id) : [...draft.selectedReferences, id]); }
  function addCustomReference() {
    if (!customInput.name.trim() || !customInput.url.trim()) { setStatus("名前とURLを入力してください"); return; }
    const id = `custom-${Date.now()}`;
    setCustomReferences((current) => [...current, { id, name: customInput.name.trim(), url: customInput.url.trim(), note: customInput.note.trim() }]);
    updateDraft("selectedReferences", [...draft.selectedReferences, id]); setCustomInput({ name: "", url: "", note: "" }); setStatus("参考サイトをこの端末に追加しました");
  }
  function removeCustomReference(id: string) { setCustomReferences((current) => current.filter((reference) => reference.id !== id)); updateDraft("selectedReferences", draft.selectedReferences.filter((item) => item !== id)); }
  function removeTerm(id: string) { updateDraft("selectedTerms", draft.selectedTerms.filter((item) => item !== id)); }
  function generatePrompt() { setPrompt(createPrompt(draft, customReferences)); setStatus("プロンプトを生成しました"); }
  async function copyPrompt() { const value = prompt || createPrompt(draft, customReferences); await navigator.clipboard.writeText(value); if (!prompt) setPrompt(value); setStatus("プロンプトをコピーしました"); }
  function downloadPrompt() {
    const value = prompt || createPrompt(draft, customReferences); if (!prompt) setPrompt(value);
    const url = URL.createObjectURL(new Blob([value], { type: "text/markdown;charset=utf-8" })); const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${draft.projectName.trim() || "design-prompt"}.md`; anchor.click(); URL.revokeObjectURL(url); setStatus("Markdownで保存しました");
  }
  function exportBackup() {
    const backup: FoundryBackup = { version: 1, exportedAt: new Date().toISOString(), draft, prompt, recipes, customReferences };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `design-foundry-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus("全データを書き出しました");
  }
  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 2_000_000) { setStatus("バックアップは2MB以下にしてください"); return; }
    try {
      const value = JSON.parse(await file.text()) as Partial<FoundryBackup>;
      if (value.version !== 1 || !value.draft || !Array.isArray(value.recipes) || !Array.isArray(value.customReferences)) throw new Error("invalid backup");
      const restoredDraft = { ...defaultDraft, ...value.draft, selectedReferences: Array.isArray(value.draft.selectedReferences) ? value.draft.selectedReferences : [], selectedTerms: Array.isArray(value.draft.selectedTerms) ? value.draft.selectedTerms : [] };
      setDraft(restoredDraft);
      setPrompt(typeof value.prompt === "string" ? value.prompt : "");
      setRecipes(value.recipes.slice(0, 30));
      setCustomReferences(value.customReferences);
      setStatus("バックアップをこの端末に読み込みました");
    } catch {
      setStatus("Design Foundryのバックアップを選んでください");
    }
  }
  function saveRecipe() {
    const value = prompt || createPrompt(draft, customReferences);
    const recipe = { id: `recipe-${Date.now()}`, name: draft.projectName.trim() || draft.purpose.trim() || "名称未設定のプロジェクト", createdAt: new Date().toISOString(), draft, prompt: value };
    setPrompt(value); setRecipes((current) => [recipe, ...current].slice(0, 30)); setStatus("レシピをこの端末に保存しました");
  }
  function loadRecipe(recipe: SavedRecipe) { setDraft(recipe.draft); setPrompt(recipe.prompt); setHistoryOpen(false); setStatus(`「${recipe.name}」を開きました`); }
  function deleteRecipe(id: string) { setRecipes((current) => current.filter((recipe) => recipe.id !== id)); setStatus("保存レシピを削除しました"); }
  function resetDraft() { setDraft({ ...defaultDraft, selectedTerms: draft.selectedTerms }); setPrompt(""); setStatus("新しいレシピを開始しました"); }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/design-capture" className={styles.brand}><span>DF</span><strong>DESIGN FOUNDRY</strong></Link>
        <nav className={styles.headerLinks} aria-label="Design Foundry"><Link href="/design-capture/presets">PRESETS</Link><Link href="/design-capture/dictionary">DICTIONARY</Link><Link href="/design-capture/collection">COLLECTION</Link><button type="button" onClick={resetDraft}>＋ NEW</button></nav>
        <div className={styles.localBadge}><i /> LOCAL STORAGE <b>この端末だけ</b></div>
      </header>

      <section className={styles.hero}>
        <p>DESIGN REFERENCE × SITE BRIEF × PROMPT</p>
        <h1>つくりたい雰囲気を、<br /><span>実装できる言葉にする。</span></h1>
        <div className={styles.heroMeta}><span>NO LOGIN</span><span>NO UPLOAD</span><span>AUTO SAVE</span></div>
      </section>

      <section className={styles.workspace}>
        <aside className={styles.steps}>
          <p>RECIPE / {draft.projectName ? "EDITING" : "NEW"}</p>
          <ol><li className={styles.active}><span>01</span>設計条件</li><li className={draft.selectedReferences.length ? styles.active : undefined}><span>02</span>参考デザイン</li><li className={draft.selectedTerms.length ? styles.active : undefined}><span>03</span>デザイン用語</li><li className={prompt ? styles.active : undefined}><span>04</span>プロンプト</li></ol>
          <small>{status}<br />サーバーには送信されません。</small>
        </aside>

        <div className={styles.formArea}>
          <div className={styles.sectionHead}><span>01</span><div><p>PROJECT BRIEF</p><h2>何をつくりますか？</h2></div></div>
          {draft.presetId && (()=>{const preset=DESIGN_PRESETS.find((item)=>item.id===draft.presetId);return preset?<div className={styles.presetBanner}><div><span>STARTING PRESET</span><strong>{preset.japanese}</strong><small>{preset.name}</small></div><Link href="/design-capture/presets">変更する →</Link></div>:null;})()}
          <label className={styles.field}>プロジェクト名<input value={draft.projectName} onChange={(event) => updateDraft("projectName", event.target.value)} placeholder="例：Mochi Labo 新サービス" /></label>
          <div className={styles.typeChoices}>{siteTypes.map((type) => <button className={draft.siteType === type.id ? styles.selected : undefined} type="button" key={type.id} onClick={() => updateDraft("siteType", type.id)}>{type.label}<span>{type.description}</span></button>)}</div>
          <label className={styles.field}>サイトの目的<input value={draft.purpose} onChange={(event) => updateDraft("purpose", event.target.value)} placeholder="例：新サービスの無料相談を増やす" /></label>
          <div className={styles.twoFields}>
            <label className={styles.field}>届けたい相手<input value={draft.audience} onChange={(event) => updateDraft("audience", event.target.value)} placeholder="例：小さな会社の経営者" /></label>
            <label className={styles.field}>一番大切な行動<input value={draft.cta} onChange={(event) => updateDraft("cta", event.target.value)} placeholder="例：相談を予約する" /></label>
          </div>
          <fieldset className={styles.toneField}><legend>目指す印象</legend><div>{tones.map((tone) => <button className={draft.tone === tone ? styles.toneSelected : undefined} type="button" key={tone} onClick={() => updateDraft("tone", tone)}>{tone}</button>)}</div></fieldset>
          <label className={styles.field}>必要なページ・セクション<textarea value={draft.sections} onChange={(event) => updateDraft("sections", event.target.value)} rows={3} /></label>
          <label className={styles.field}>追加条件・使いたい技術<textarea value={draft.notes} onChange={(event) => updateDraft("notes", event.target.value)} placeholder="例：Next.jsで実装、予約フォームを目立たせる、写真はあとで差し替え" rows={3} /></label>

          <div className={styles.sectionHead}><span>02</span><div><p>VISUAL REFERENCES / {draft.selectedReferences.length} SELECTED</p><h2>雰囲気を選ぶ</h2></div></div>
          <p className={styles.sectionLead}>選んだデザインをコピーせず、余白・情報密度・視線誘導などの設計ルールだけをプロンプトに変換します。</p>
          <div className={styles.references}>{references.map((reference) => {
            const selected = draft.selectedReferences.includes(reference.id);
            return <button type="button" key={reference.id} className={selected ? styles.referenceSelected : undefined} onClick={() => toggleReference(reference.id)} aria-pressed={selected}>
              <span className={styles.thumb}><Image src={reference.image} alt="" fill sizes="180px" /></span><strong>{reference.name}</strong><small>{reference.tag}</small><i>{selected ? "✓" : "+"}</i>
            </button>;
          })}</div>

          {customReferences.length > 0 && <div className={styles.customList}>{customReferences.map((reference) => {
            const selected = draft.selectedReferences.includes(reference.id);
            return <div className={selected ? styles.customSelected : undefined} key={reference.id}><button type="button" onClick={() => toggleReference(reference.id)} aria-pressed={selected}><span>{selected ? "✓" : "+"}</span><strong>{reference.name}</strong><small>{reference.url}</small></button><button type="button" onClick={() => removeCustomReference(reference.id)} aria-label={`${reference.name}を削除`}>×</button></div>;
          })}</div>}

          <details className={styles.addReference}><summary>＋ 自分の参考サイトを追加 <span>{allReferenceCount} references</span></summary><div className={styles.addReferenceFields}>
            <label className={styles.field}>名前<input value={customInput.name} onChange={(event) => setCustomInput({ ...customInput, name: event.target.value })} placeholder="サイト名" /></label>
            <label className={styles.field}>URL<input type="url" value={customInput.url} onChange={(event) => setCustomInput({ ...customInput, url: event.target.value })} placeholder="https://" /></label>
            <label className={styles.field}>参考にしたい点<input value={customInput.note} onChange={(event) => setCustomInput({ ...customInput, note: event.target.value })} placeholder="余白、配色、動きなど" /></label>
            <button type="button" onClick={addCustomReference}>端末に追加</button>
          </div></details>

          <div className={styles.sectionHead}><span>03</span><div><p>DESIGN VOCABULARY / {draft.selectedTerms.length} SELECTED</p><h2>使う設計言語</h2></div></div>
          <div className={styles.vocabularyBox}>
            {draft.selectedTerms.length ? <div className={styles.termTags}>{draft.selectedTerms.map((id) => {
              const term = DESIGN_TERMS.find((item) => item.id === id);
              if (!term) return null;
              return <button type="button" key={id} onClick={() => removeTerm(id)} title="工房から外す"><strong>{term.name}</strong><span>{term.japanese}</span><i>×</i></button>;
            })}</div> : <p>まだ用語が選ばれていません。辞書から使いたい設計表現を追加してください。</p>}
            <Link href="/design-capture/dictionary">デザイン辞書から選ぶ <span>→</span></Link>
          </div>
        </div>

        <aside className={styles.output}>
          <div className={styles.outputHead}><span>04 / OUTPUT</span><button type="button" onClick={() => setHistoryOpen((open) => !open)}>履歴 {recipes.length}</button></div>
          {historyOpen && <div className={styles.history}><div><strong>LOCAL RECIPES</strong><button type="button" onClick={() => setHistoryOpen(false)}>閉じる</button></div>{recipes.length === 0 ? <p>保存したレシピはまだありません。</p> : recipes.map((recipe) => <article key={recipe.id}><button type="button" onClick={() => loadRecipe(recipe)}><strong>{recipe.name}</strong><small>{new Date(recipe.createdAt).toLocaleDateString("ja-JP")}</small></button><button type="button" onClick={() => deleteRecipe(recipe.id)} aria-label={`${recipe.name}を削除`}>×</button></article>)}</div>}
          <p className={styles.outputLabel}>GENERATED PROMPT</p>
          <h2>{prompt ? "実装まで進められる、制作レシピ。" : <>条件を入力すると、<br />制作プロンプトになります。</>}</h2>
          {prompt ? <pre className={styles.promptResult}>{prompt}</pre> : <div className={styles.promptPreview}><p><b>ROLE</b><br />ブランド設計・情報設計・UI/UX・実装を担当するWebデザイナー</p><p><b>DESIGN REFERENCES</b><br />参考から設計原則を抽出し、独自のルールへ翻訳</p><p><b>DELIVERABLES</b><br />コンセプト、構成、デザイントークン、完成コード、QA</p></div>}
          <button className={styles.generate} type="button" onClick={generatePrompt}>{prompt ? "最新の条件で再生成" : "プロンプトを生成する"}<span>→</span></button>
          <div className={styles.outputActions}><button type="button" onClick={copyPrompt}>コピー</button><button type="button" onClick={downloadPrompt}>.md保存</button><button type="button" onClick={saveRecipe}>レシピ保存</button></div>
          <div className={styles.backupActions}>
            <button type="button" onClick={exportBackup}>全データを書出</button>
            <button type="button" onClick={() => backupInput.current?.click()}>バックアップ読込</button>
            <input ref={backupInput} type="file" accept="application/json,.json" onChange={importBackup} aria-label="Design Foundryのバックアップを読み込む" />
          </div>
          <p className={styles.saveStatus}><i /> {status}</p>
        </aside>
      </section>
    </main>
  );
}
