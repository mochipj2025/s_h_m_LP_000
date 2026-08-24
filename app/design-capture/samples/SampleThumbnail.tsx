import type { CSSProperties } from "react";
import Image from "next/image";
import type { SampleReference } from "./sample-data";
import styles from "./sample-thumbnail.module.css";

export function SampleThumbnail({ sample, compact=false }: { sample: SampleReference; compact?: boolean }) {
  const palette = { "--sample-ink":sample.colors[0], "--sample-paper":sample.colors[1], "--sample-accent":sample.colors[2] } as CSSProperties;
  return <div className={`${styles.preview} ${styles[sample.visual]} ${compact?styles.compact:""}`} style={palette} aria-hidden="true">
    <div className={styles.nav}><b>{sample.name}</b><span>{sample.nav.slice(0,3).join("　")}</span></div>
    <div className={styles.hero}><small>{sample.eyebrow}</small><strong>{sample.headline.split("\n").map((line)=><span key={line}>{line}</span>)}</strong><i>{sample.cta} →</i></div>
    <div className={styles.art}><Image src={sample.image} alt="" fill sizes={compact?"220px":"38vw"}/><span/><span/><span/></div>
    <div className={styles.index}><span>01</span><span>02</span><span>03</span></div>
  </div>;
}
