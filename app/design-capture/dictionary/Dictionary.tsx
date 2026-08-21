"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DESIGN_CATEGORIES, DESIGN_TERMS, DESIGN_TERMS_KEY, type DesignCategory } from "./terms";
import styles from "./dictionary.module.css";

type Filter = "すべて" | "選択中" | DesignCategory;

function loadSelection() {
  try { return JSON.parse(localStorage.getItem(DESIGN_TERMS_KEY) || "[]") as string[]; }
  catch { return []; }
}

export function Dictionary() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("すべて");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState("タグはこの端末だけに保存されます");

  useEffect(() => { setSelectedIds(loadSelection()); setHydrated(true); }, []);
  useEffect(() => { if (hydrated) localStorage.setItem(DESIGN_TERMS_KEY, JSON.stringify(selectedIds)); }, [selectedIds, hydrated]);

  const filteredTerms = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return DESIGN_TERMS.filter((term) => {
      const matchesFilter = filter === "すべて" || (filter === "選択中" ? selectedIds.includes(term.id) : term.category === filter);
      const haystack = `${term.name} ${term.japanese} ${term.category} ${term.definition} ${term.prompt}`.toLowerCase();
      return matchesFilter && (!normalized || haystack.includes(normalized));
    });
  }, [filter, query, selectedIds]);

  function toggleTerm(id: string) {
    const selected = selectedIds.includes(id);
    setSelectedIds((current) => selected ? current.filter((item) => item !== id) : [...current, id]);
    const term = DESIGN_TERMS.find((item) => item.id === id);
    setStatus(selected ? `${term?.name}を工房から外しました` : `${term?.name}を工房へ追加しました`);
  }

  async function copyPhrase(id: string) {
    const term = DESIGN_TERMS.find((item) => item.id === id);
    if (!term) return;
    await navigator.clipboard.writeText(term.prompt);
    setStatus(`${term.name}のプロンプト表現をコピーしました`);
  }

  const filters: Filter[] = ["すべて", ...DESIGN_CATEGORIES, "選択中"];

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/design-capture" className={styles.brand}><span>DD</span><strong>DESIGN DICTIONARY</strong></Link>
      <nav className={styles.headerNav} aria-label="Design Dictionary"><Link href="/design-capture/presets">PRESETS</Link><Link href="/design-capture/collection">COLLECTION</Link><Link href="/design-capture/workshop">FOUNDRY ↗</Link></nav>
      <p>50 TERMS / LOCAL TAGS</p>
    </header>

    <section className={styles.hero}>
      <p>WORDS FOR BETTER DESIGN</p>
      <h1>見た目の感覚を、<br /><span>使える言葉に。</span></h1>
      <div className={styles.heroTools}>
        <div className={styles.search}><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="用語を検索" placeholder="用語・効果・表現を検索" /></div>
        <p aria-live="polite"><i /> {status}</p>
      </div>
    </section>

    <nav className={styles.filters} aria-label="カテゴリ">
      {filters.map((item) => {
        const count = item === "すべて" ? DESIGN_TERMS.length : item === "選択中" ? selectedIds.length : DESIGN_TERMS.filter((term) => term.category === item).length;
        return <button className={filter === item ? styles.active : undefined} type="button" key={item} onClick={() => setFilter(item)}>{item} <span>{count}</span></button>;
      })}
    </nav>

    <div className={styles.resultsHead}><p>{filteredTerms.length} TERMS</p>{query && <button type="button" onClick={() => setQuery("")}>検索をクリア ×</button>}</div>

    <section className={styles.grid} aria-label="デザイン用語一覧">
      {filteredTerms.map((term) => {
        const selected = selectedIds.includes(term.id);
        const index = DESIGN_TERMS.findIndex((item) => item.id === term.id) + 1;
        return <article key={term.id} className={selected ? styles.selectedCard : undefined}>
          <div className={styles.cardTop}><span>{String(index).padStart(2,"0")}</span><button className={selected ? styles.useSelected : undefined} type="button" onClick={() => toggleTerm(term.id)} aria-pressed={selected}>{selected ? "✓ 工房で使用中" : "＋ 工房で使う"}</button></div>
          <p className={styles.category}>{term.category}</p>
          <h2>{term.name}</h2><h3>{term.japanese}</h3>
          <p className={styles.definition}>{term.definition}</p>
          <div className={styles.phrase}><span>PROMPT PHRASE</span><p>{term.prompt}</p><button type="button" onClick={() => copyPhrase(term.id)}>コピー</button></div>
        </article>;
      })}
    </section>

    {filteredTerms.length === 0 && <section className={styles.empty}><strong>該当する用語がありません</strong><p>別の言葉で検索するか、カテゴリを変更してください。</p><button type="button" onClick={() => { setQuery(""); setFilter("すべて"); }}>すべて表示</button></section>}

    {selectedIds.length > 0 && <aside className={styles.selectionTray}>
      <div><span>{selectedIds.length}</span><p><strong>DESIGN TAGS SELECTED</strong>工房のプロンプトへ反映できます</p></div>
      <div className={styles.selectedNames}>{selectedIds.slice(0,3).map((id) => <span key={id}>{DESIGN_TERMS.find((term) => term.id === id)?.name}</span>)}{selectedIds.length > 3 && <span>＋{selectedIds.length - 3}</span>}</div>
      <Link href="/design-capture/workshop">工房で使う →</Link>
    </aside>}
  </main>;
}
