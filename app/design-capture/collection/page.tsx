import type { Metadata } from "next";
import Link from "next/link";
import { SAMPLE_REFERENCES } from "../samples/sample-data";
import { SampleThumbnail } from "../samples/SampleThumbnail";
import styles from "./collection.module.css";

export const metadata: Metadata = {
  title: "Original Samples｜Design Foundry",
  description: "デザイン原則から制作した、架空ブランドのオリジナル見本ページ集。",
};

export default function DesignCollectionPage() {
  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/design-capture" className={styles.brand}><span>DF</span><strong>DESIGN FOUNDRY</strong></Link>
      <nav className={styles.headerNav} aria-label="Original Samples"><Link href="/design-capture/presets">PRESETS</Link><Link href="/design-capture/dictionary">DICTIONARY</Link><p>SAMPLES / ORIGINAL</p></nav>
    </header>

    <section className={styles.intro}>
      <p className={styles.eyebrow}>ORIGINAL DESIGN SAMPLES — 08</p>
      <h1>参考をそのまま載せず、<span>設計原則から見本をつくる。</span></h1>
      <div className={styles.introMeta}><p>余白、文字の強弱、配色、情報密度だけを抽出し、架空ブランドと独自コピーで再構成しました。</p><Link href="/design-capture/workshop">工房でプロンプトを作る <span>↗</span></Link></div>
    </section>

    <section className={styles.grid} aria-label="オリジナル見本ページ">
      {SAMPLE_REFERENCES.map((sample,index)=><article className={styles.card} key={sample.id}>
        <Link className={styles.imageLink} href={`/design-capture/samples/${sample.id}`} aria-label={`${sample.japanese}の見本ページを開く`}>
          <SampleThumbnail sample={sample}/><span className={styles.number}>{String(index+1).padStart(2,"0")}</span><span className={styles.visit}>VIEW SAMPLE ↗</span><span className={styles.signal}>{sample.signal}</span>
        </Link>
        <div className={styles.cardBody}>
          <div className={styles.titleRow}><div><p>{sample.category}</p><h2>{sample.name}</h2></div><Link href={`/design-capture/samples/${sample.id}`} aria-label={`${sample.name}を開く`}>↗</Link></div>
          <p className={styles.note}>{sample.note}</p>
          <dl className={styles.specs}><div><dt>PALETTE</dt><dd className={styles.swatches}>{sample.colors.map((color)=><span key={color} title={color} style={{backgroundColor:color}}/>)}</dd></div><div><dt>TYPE</dt><dd>{sample.fonts}</dd></div></dl>
        </div>
      </article>)}
    </section>

    <section className={styles.nextCapture}><span>＋</span><div><p>FROM PRINCIPLE TO SAMPLE</p><h2>見本を選んだら、<br/>自分の目的に合わせてつくり直す。</h2></div><Link href="/design-capture/presets">プリセットを選ぶ ↗</Link></section>
    <footer className={styles.footer}><span>DESIGN FOUNDRY / ORIGINAL SAMPLES 001</span><span>ALL BRANDS, COPY AND VISUALS ON THIS PAGE ARE FICTIONAL</span></footer>
  </main>;
}
