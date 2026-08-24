import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSample } from "./sample-data";
import styles from "./[sampleId]/sample.module.css";

export function sampleMetadata(sampleId:string): Metadata {
  const sample=getSample(sampleId);
  return sample?{title:`${sample.name}｜Original Design Sample`,description:`${sample.japanese}のオリジナル見本ページ。${sample.direction}`}:{};
}

export function SamplePageView({sampleId}:{sampleId:string}) {
  const sample=getSample(sampleId);
  if(!sample)notFound();
  const palette={"--ink":sample.colors[0],"--paper":sample.colors[1],"--accent":sample.colors[2]} as CSSProperties;
  return <main className={`${styles.page} ${styles[sample.visual]}`} style={palette}>
    <div className={styles.notice}><span>ORIGINAL DESIGN SAMPLE</span><p>架空ブランド・架空コピーで制作した見本です。実在サイトの画像・ロゴ・文章は使用していません。</p><Link href="/design-capture/presets">見本一覧へ戻る</Link></div>
    <header className={styles.header}><Link href="/design-capture/presets" className={styles.logo}>{sample.name}</Link><nav>{sample.nav.map((item)=><a href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</nav><span>MENU</span></header>
    <section className={styles.hero}><div><p>{sample.eyebrow}</p><h1>{sample.headline.split("\n").map((line)=><span key={line}>{line}</span>)}</h1><p className={styles.lead}>{sample.description}</p><a className={styles.cta} href="#sample-content">{sample.cta}<b>↗</b></a></div><div className={styles.heroArt} aria-hidden="true"><Image src={sample.image} alt="" fill sizes="(max-width: 760px) 72vw, 44vw" priority/><i/><i/><i/><span>AI ORIGINAL / 01</span></div></section>
    <section className={styles.marquee} aria-label="デザイン方針"><span>{sample.signal}</span><span>{sample.tag}</span><span>{sample.signal}</span></section>
    <section id="sample-content" className={styles.intro}><p>CONCEPT / 001</p><h2>{sample.note}</h2><div><span>PALETTE</span>{sample.colors.map((color)=><i key={color} style={{backgroundColor:color}} title={color}/>)}</div></section>
    <section className={styles.features}>{sample.sections.map((section)=><article key={section.number}><span>{section.number}</span><div className={styles.featureArt} aria-hidden="true"><i/><i/></div><h3>{section.title}</h3><p>{section.body}</p></article>)}</section>
    <section className={styles.closing}><p>START FROM A PRINCIPLE,<br/>NOT FROM A COPY.</p><h2>見た目ではなく、<br/>設計の理由からつくる。</h2><Link href={`/design-capture/presets?sample=${sample.id}`}>この方向性をプリセットで使う <span>→</span></Link></section>
    <footer><span>{sample.name} / FICTIONAL PROJECT</span><span>DESIGN FOUNDRY ORIGINAL SAMPLE</span></footer>
  </main>;
}
