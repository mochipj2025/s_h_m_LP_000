"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./studio.module.css";

type Tab = "prompt" | "library" | "manga";
type Model = { id: string; name: string; family: string; note: string; color: string };
type Lora = { id: string; name: string; trigger: string; weight: number; enabled: boolean };
type Preset = { id: string; name: string; positive: string; negative: string; modelId: string; loraIds: string[] };
type Panel = { id: string; shot: string; action: string; dialogue: string; note: string };
type MangaPage = { id: string; title: string; panels: Panel[] };

const WORDS: Record<string, string[]> = {
  人物: ["1girl", "solo", "adult", "black hair", "long hair", "detailed eyes", "natural skin", "looking at viewer"],
  表情: ["gentle smile", "serious", "surprised", "confident", "blushing", "closed mouth", "tears", "determined eyes"],
  服装: ["casual clothes", "white shirt", "long coat", "school uniform", "business suit", "street fashion", "detailed fabric", "accessories"],
  構図: ["upper body", "full body", "close-up", "wide shot", "low angle", "dynamic pose", "rule of thirds", "cinematic composition"],
  光: ["soft lighting", "rim light", "golden hour", "dramatic shadows", "neon light", "window light", "volumetric lighting", "backlighting"],
  仕上げ: ["masterpiece", "best quality", "highly detailed", "clean lineart", "sharp focus", "vibrant colors", "film grain", "depth of field"],
};

const DEFAULT_MODELS: Model[] = [
  { id: "m1", name: "Aster Anime XL", family: "SDXL / ANIME", note: "線と色が安定した漫画・人物向け", color: "#d9ff43" },
  { id: "m2", name: "Cinema Real XL", family: "SDXL / PHOTO", note: "映画的な光と自然な質感", color: "#ff785a" },
  { id: "m3", name: "Sketch Story 1.5", family: "SD 1.5 / COMIC", note: "ラフ、ネーム、モノクロ線画向け", color: "#78b8ff" },
];

const DEFAULT_LORAS: Lora[] = [
  { id: "l1", name: "Clean Manga Line", trigger: "clean_manga_line", weight: 0.8, enabled: true },
  { id: "l2", name: "Expressive Eyes", trigger: "expressive_eyes", weight: 0.65, enabled: false },
];

const DEFAULT_PRESETS: Preset[] = [
  { id: "p1", name: "やわらかい人物画", positive: "1girl, solo, gentle smile, soft lighting, upper body, detailed eyes", negative: "low quality, blurry, bad anatomy", modelId: "m1", loraIds: ["l1"] },
  { id: "p2", name: "漫画の決めゴマ", positive: "1girl, determined eyes, dynamic pose, low angle, clean lineart, dramatic shadows", negative: "low quality, flat composition, blurry", modelId: "m3", loraIds: ["l1", "l2"] },
];

const makePanel = (index: number): Panel => ({ id: `panel-${Date.now()}-${index}`, shot: index === 0 ? "wide shot" : "medium shot", action: "", dialogue: "", note: "" });
const DEFAULT_PAGES: MangaPage[] = [{ id: "page-1", title: "Page 01", panels: [makePanel(0), makePanel(1), makePanel(2)] }];

export default function StudioPage() {
  const [tab, setTab] = useState<Tab>("prompt");
  const [category, setCategory] = useState("人物");
  const [positive, setPositive] = useState("1girl, solo, soft lighting");
  const [negative, setNegative] = useState("low quality, blurry, bad anatomy");
  const [customWord, setCustomWord] = useState("");
  const [models, setModels] = useState<Model[]>(DEFAULT_MODELS);
  const [loras, setLoras] = useState<Lora[]>(DEFAULT_LORAS);
  const [presets, setPresets] = useState<Preset[]>(DEFAULT_PRESETS);
  const [selectedModel, setSelectedModel] = useState("m1");
  const [pages, setPages] = useState<MangaPage[]>(DEFAULT_PAGES);
  const [selectedPage, setSelectedPage] = useState("page-1");
  const [selectedPanel, setSelectedPanel] = useState(DEFAULT_PAGES[0].panels[0].id);
  const [characterLock, setCharacterLock] = useState("same character, black long hair, amber eyes, white shirt");
  const [projectName, setProjectName] = useState("Untitled story");
  const [copyState, setCopyState] = useState("コピー");
  const [hydrated, setHydrated] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const tokens = useMemo(() => positive.split(",").map((item) => item.trim()).filter(Boolean), [positive]);
  const activePage = pages.find((page) => page.id === selectedPage) ?? pages[0];
  const activePanel = activePage?.panels.find((panel) => panel.id === selectedPanel) ?? activePage?.panels[0];
  const activeLoras = loras.filter((lora) => lora.enabled);
  const finalPrompt = [positive, ...activeLoras.map((lora) => `<lora:${lora.trigger}:${lora.weight}>`)].filter(Boolean).join(", ");
  const mangaPrompt = activePanel ? [characterLock, activePanel.shot, activePanel.action, activePanel.note, "manga panel, clean lineart, consistent character"].filter(Boolean).join(", ") : "";

  useEffect(() => {
    try {
      const raw = localStorage.getItem("prompt-deck-state");
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.positive) setPositive(saved.positive);
        if (saved.negative) setNegative(saved.negative);
        if (saved.models) setModels(saved.models);
        if (saved.loras) setLoras(saved.loras);
        if (saved.presets) setPresets(saved.presets);
        if (saved.selectedModel) setSelectedModel(saved.selectedModel);
        if (saved.pages) setPages(saved.pages);
        if (saved.projectName) setProjectName(saved.projectName);
        if (saved.characterLock) setCharacterLock(saved.characterLock);
      }
    } catch { /* use starter content */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("prompt-deck-state", JSON.stringify({ positive, negative, models, loras, presets, selectedModel, pages, projectName, characterLock }));
  }, [hydrated, positive, negative, models, loras, presets, selectedModel, pages, projectName, characterLock]);

  const addWord = (word: string) => { if (!tokens.includes(word)) setPositive([...tokens, word].join(", ")); };
  const addCustomWord = () => { const value = customWord.trim(); if (value) { addWord(value); setCustomWord(""); } };
  const copyText = async (text: string) => { await navigator.clipboard?.writeText(text); setCopyState("コピーしました"); window.setTimeout(() => setCopyState("コピー"), 1400); };
  const applyPreset = (preset: Preset) => { setPositive(preset.positive); setNegative(preset.negative); setSelectedModel(preset.modelId); setLoras((items) => items.map((item) => ({ ...item, enabled: preset.loraIds.includes(item.id) }))); setTab("prompt"); };
  const savePreset = () => setPresets((items) => [...items, { id: `preset-${Date.now()}`, name: `My preset ${items.length + 1}`, positive, negative, modelId: selectedModel, loraIds: activeLoras.map((item) => item.id) }]);
  const addLora = () => setLoras((items) => [...items, { id: `lora-${Date.now()}`, name: `New LoRA ${items.length + 1}`, trigger: "trigger_word", weight: 0.7, enabled: true }]);
  const updateLora = (id: string, patch: Partial<Lora>) => setLoras((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));

  const importLibrary = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.models)) setModels(data.models);
      if (Array.isArray(data.loras)) setLoras(data.loras);
      if (Array.isArray(data.presets)) setPresets(data.presets);
    } catch { window.alert("JSONを読み込めませんでした。形式を確認してください。"); }
  };

  const exportProject = () => {
    const data = { version: 1, projectName, positive, negative, selectedModel, models, loras, presets, pages, characterLock };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${projectName || "prompt-deck"}.json`; anchor.click(); URL.revokeObjectURL(url);
  };

  const addPage = () => {
    const page: MangaPage = { id: `page-${Date.now()}`, title: `Page ${String(pages.length + 1).padStart(2, "0")}`, panels: [makePanel(0), makePanel(1)] };
    setPages((items) => [...items, page]); setSelectedPage(page.id); setSelectedPanel(page.panels[0].id);
  };
  const addPanel = () => {
    if (!activePage) return;
    const panel = makePanel(activePage.panels.length);
    setPages((items) => items.map((page) => page.id === activePage.id ? { ...page, panels: [...page.panels, panel] } : page)); setSelectedPanel(panel.id);
  };
  const updatePanel = (patch: Partial<Panel>) => {
    if (!activePage || !activePanel) return;
    setPages((items) => items.map((page) => page.id === activePage.id ? { ...page, panels: page.panels.map((panel) => panel.id === activePanel.id ? { ...panel, ...patch } : panel) } : page));
  };

  return (
    <main className={styles.appShell}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}><span className={styles.logoMark}>P</span><span><strong>PROMPT DECK</strong><small>Stable Diffusion Studio</small></span></div>
        <nav className={styles.navigation} aria-label="スタジオメニュー">
          <button onClick={() => setTab("prompt")} className={tab === "prompt" ? styles.navActive : ""}><span>01</span> Prompt maker</button>
          <button onClick={() => setTab("library")} className={tab === "library" ? styles.navActive : ""}><span>02</span> Models &amp; LoRA</button>
          <button onClick={() => setTab("manga")} className={tab === "manga" ? styles.navActive : ""}><span>03</span> 漫画工房</button>
        </nav>
        <div className={styles.sideProject}><span>CURRENT PROJECT</span><input value={projectName} onChange={(event) => setProjectName(event.target.value)} /></div>
        <p className={styles.sidebarNote}>端末内に自動保存されます。禁止事項・人物生成ルールは次の工程で追加できます。</p>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div><span className={styles.statusDot} /> LOCAL WORKSPACE <b>/</b> {projectName}</div>
          <div className={styles.topActions}><button onClick={() => fileInput.current?.click()}>JSONを読み込む</button><button className={styles.exportButton} onClick={exportProject}>プロジェクトを書き出す</button><input ref={fileInput} type="file" accept="application/json,.json" onChange={(event) => importLibrary(event.target.files?.[0])} hidden /></div>
        </header>

        {tab === "prompt" && <div className={styles.content}>
          <div className={styles.titleRow}><div><p className={styles.eyebrow}>PROMPT MAKER / 01</p><h1>言葉を、絵の設計図へ。</h1><p className={styles.lead}>ワード・モデル・LoRAを一つのプロンプトにまとめます。</p></div><span className={styles.promptCount}>{tokens.length}<small>WORDS</small></span></div>
          <div className={styles.quickBar}><label><span>MODEL</span><select value={selectedModel} onChange={(event) => setSelectedModel(event.target.value)}>{models.map((model) => <option value={model.id} key={model.id}>{model.name}</option>)}</select></label><div><span>ACTIVE LoRA</span><strong>{activeLoras.length ? activeLoras.map((item) => item.name).join(" + ") : "なし"}</strong></div><button onClick={savePreset}>＋ 現在の設定をプリセット保存</button></div>
          <div className={styles.studioGrid}>
            <section className={styles.panel}><div className={styles.panelHeading}><span>WORD PALETTE</span><small>クリックして追加</small></div><div className={styles.categoryTabs}>{Object.keys(WORDS).map((name) => <button key={name} onClick={() => setCategory(name)} className={category === name ? styles.categoryActive : ""}>{name}</button>)}</div><div className={styles.wordGrid}>{WORDS[category].map((word) => <button key={word} onClick={() => addWord(word)} className={tokens.includes(word) ? styles.selectedWord : ""}><span>{tokens.includes(word) ? "✓" : "+"}</span>{word}</button>)}</div><div className={styles.customWord}><input value={customWord} onChange={(event) => setCustomWord(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addCustomWord()} placeholder="好きなワードを入力…" /><button onClick={addCustomWord}>追加</button></div></section>
            <section className={`${styles.panel} ${styles.editorPanel}`}><div className={styles.panelHeading}><span>YOUR PROMPT</span><small>AUTOSAVED</small></div><label className={styles.textLabel}>POSITIVE<textarea value={positive} onChange={(event) => setPositive(event.target.value)} /></label><div className={styles.tokenList}>{tokens.map((word, index) => <button key={`${word}-${index}`} onClick={() => setPositive(tokens.filter((_, itemIndex) => itemIndex !== index).join(", "))}>{word}<span>×</span></button>)}</div><label className={styles.negativeLabel}>NEGATIVE<textarea value={negative} onChange={(event) => setNegative(event.target.value)} /></label><button className={styles.copyButton} onClick={() => copyText(`${finalPrompt}\nNegative prompt: ${negative}`)}>{copyState}<span>POSITIVE + NEGATIVE</span></button></section>
          </div>
          <section className={styles.presetStrip}><div><span>QUICK PRESETS</span><small>保存済みの組み合わせ</small></div>{presets.map((preset) => <button key={preset.id} onClick={() => applyPreset(preset)}><i />{preset.name}<span>→</span></button>)}</section>
        </div>}

        {tab === "library" && <div className={styles.content}>
          <div className={styles.titleRow}><div><p className={styles.eyebrow}>LIBRARY / 02</p><h1>モデルとLoRAの棚。</h1><p className={styles.lead}>使う素材を登録し、重みとトリガーワードを管理します。</p></div><button className={styles.squareAdd} onClick={addLora}>＋<small>ADD LoRA</small></button></div>
          <section className={styles.librarySection}><div className={styles.sectionTitle}><h2>Checkpoint models</h2><span>{models.length} MODELS</span></div><div className={styles.modelGrid}>{models.map((model) => <button key={model.id} onClick={() => setSelectedModel(model.id)} className={selectedModel === model.id ? styles.modelSelected : ""}><span className={styles.modelSwatch} style={{ background: model.color }} /><small>{model.family}</small><strong>{model.name}</strong><p>{model.note}</p><i>{selectedModel === model.id ? "使用中" : "選択"}</i></button>)}</div></section>
          <section className={styles.librarySection}><div className={styles.sectionTitle}><h2>LoRA collection</h2><span>{loras.length} ITEMS</span></div><div className={styles.loraList}>{loras.map((lora) => <article key={lora.id} className={lora.enabled ? styles.loraEnabled : ""}><button className={styles.toggle} onClick={() => updateLora(lora.id, { enabled: !lora.enabled })} aria-label={`${lora.name}を${lora.enabled ? "無効" : "有効"}にする`}><i /></button><label><span>NAME</span><input value={lora.name} onChange={(event) => updateLora(lora.id, { name: event.target.value })} /></label><label><span>TRIGGER WORD</span><input value={lora.trigger} onChange={(event) => updateLora(lora.id, { trigger: event.target.value })} /></label><label className={styles.weightControl}><span>WEIGHT <b>{lora.weight.toFixed(2)}</b></span><input type="range" min="0" max="1.5" step="0.05" value={lora.weight} onChange={(event) => updateLora(lora.id, { weight: Number(event.target.value) })} /></label></article>)}</div></section>
          <div className={styles.importHint}><strong>JSONからまとめて読み込み</strong><p><code>models</code>、<code>loras</code>、<code>presets</code> の配列を含むファイルに対応しています。</p><button onClick={() => fileInput.current?.click()}>ファイルを選ぶ →</button></div>
        </div>}

        {tab === "manga" && <div className={`${styles.content} ${styles.mangaContent}`}>
          <div className={styles.titleRow}><div><p className={styles.eyebrow}>MANGA WORKSHOP / 03</p><h1>漫画工房。</h1><p className={styles.lead}>ページとコマを並べ、同じ人物設定を保ったままプロンプトを作ります。</p></div><button className={styles.squareAdd} onClick={addPage}>＋<small>ADD PAGE</small></button></div>
          <div className={styles.mangaToolbar}><label><span>CHARACTER LOCK</span><input value={characterLock} onChange={(event) => setCharacterLock(event.target.value)} /></label><div className={styles.pageTabs}>{pages.map((page) => <button key={page.id} className={page.id === activePage?.id ? styles.pageActive : ""} onClick={() => { setSelectedPage(page.id); setSelectedPanel(page.panels[0]?.id); }}>{page.title}</button>)}</div></div>
          <div className={styles.mangaGrid}><section className={styles.storyboard}><div className={styles.panelHeading}><span>{activePage?.title.toUpperCase()} / STORYBOARD</span><button onClick={addPanel}>＋ コマを追加</button></div><div className={styles.comicPage}>{activePage?.panels.map((panel, index) => <button key={panel.id} onClick={() => setSelectedPanel(panel.id)} className={`${styles.comicPanel} ${panel.id === activePanel?.id ? styles.comicPanelActive : ""}`}><span className={styles.panelNumber}>{String(index + 1).padStart(2, "0")}</span><div className={styles.panelScene}><i /><strong>{panel.shot || "shot未設定"}</strong><p>{panel.action || "アクションを入力"}</p></div>{panel.dialogue && <blockquote>{panel.dialogue}</blockquote>}</button>)}</div></section>
          <aside className={styles.panelEditor}><div className={styles.panelHeading}><span>PANEL DIRECTOR</span><small>{activePage?.title} / PANEL {(activePage?.panels.findIndex((item) => item.id === activePanel?.id) ?? 0) + 1}</small></div><label><span>SHOT / 構図</span><select value={activePanel?.shot ?? ""} onChange={(event) => updatePanel({ shot: event.target.value })}><option>wide shot</option><option>medium shot</option><option>close-up</option><option>extreme close-up</option><option>low angle</option><option>high angle</option></select></label><label><span>ACTION / 動き</span><textarea value={activePanel?.action ?? ""} onChange={(event) => updatePanel({ action: event.target.value })} placeholder="駅のホームで振り返る" /></label><label><span>DIALOGUE / 台詞</span><textarea value={activePanel?.dialogue ?? ""} onChange={(event) => updatePanel({ dialogue: event.target.value })} placeholder="……やっと会えた。" /></label><label><span>VISUAL NOTE / 演出</span><textarea value={activePanel?.note ?? ""} onChange={(event) => updatePanel({ note: event.target.value })} placeholder="夕暮れ、風で髪がなびく" /></label><div className={styles.generatedPrompt}><span>GENERATED PROMPT</span><p>{mangaPrompt}</p></div><button className={styles.copyButton} onClick={() => copyText(mangaPrompt)}>{copyState}<span>このコマのプロンプト</span></button></aside></div>
        </div>}
      </section>
    </main>
  );
}
