"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DESIGN_TERMS } from "../dictionary/terms";
import { DESIGN_PRESETS, PENDING_PRESET_KEY, type DesignPreset } from "./preset-data";
import styles from "./presets.module.css";

const mockCopy: Record<DesignPreset["visual"], { label:string; headline:string; nav:string }> = {
  quiet:{label:"CRAFTED IN JAPAN",headline:"静けさを、\n手渡す。",nav:"物語　品々　つくり手"},
  editorial:{label:"INDEPENDENT STUDIO",headline:"MAKE\nNOISE.",nav:"WORK　INDEX　CONTACT"},
  luminous:{label:"DESIGN + ENGINEERING",headline:"hello,\nfuture.",nav:"WORK　LAB　ABOUT"},
  collage:{label:"CREATIVE CULTURE",headline:"MOVE\nTOGETHER",nav:"CULTURE　WORK　TEAM"},
  service:{label:"FOR YOUR BUSINESS",headline:"前へ進む、\n確かな伴走。",nav:"特徴　実績　ご相談"},
  bento:{label:"ONE PLACE. EVERY FLOW.",headline:"Work,\nbetter.",nav:"FEATURES　PRICE　LOGIN"},
  magazine:{label:"SELECTED WORKS",headline:"Stories\nin form.",nav:"INDEX　PROFILE　JOURNAL"},
  immersive:{label:"AN IMMERSIVE STORY",headline:"ENTER\nTHE FIELD",nav:"CHAPTERS　ABOUT　SOUND"},
};

export function PresetVisual({preset,large=false}:{preset:DesignPreset;large?:boolean}){
  const copy=mockCopy[preset.visual];
  return <div className={`${styles.visual} ${styles[preset.visual]} ${large?styles.visualLarge:""}`}>
    <div className={styles.browser}><i/><i/><i/><span/></div>
    <div className={styles.mockNav}><b>{preset.name.split(" ")[0].toUpperCase()}</b><span>{copy.nav}</span></div>
    <div className={styles.mockHero}><small>{copy.label}</small><strong>{copy.headline.split("\n").map((line,index)=><span key={line}>{line}{index===0&&<br/>}</span>)}</strong><span className={styles.mockButton}>{preset.cta.toUpperCase()} →</span></div>
    <div className={styles.mockBlocks}><i/><i/><i/></div>
    {large&&<div className={styles.mockFooter}><span>01 — CONCEPT</span><span>02 — EXPERIENCE</span><span>03 — ACTION</span></div>}
  </div>;
}

export function Presets(){
  const router=useRouter();
  const [filter,setFilter]=useState<"ALL"|DesignPreset["siteType"]>("ALL");
  const [preview,setPreview]=useState<DesignPreset|null>(null);

  useEffect(()=>{
    function close(event:KeyboardEvent){if(event.key==="Escape")setPreview(null);}
    window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);
  },[]);

  const visible=filter==="ALL"?DESIGN_PRESETS:DESIGN_PRESETS.filter((preset)=>preset.siteType===filter);
  function start(preset:DesignPreset){localStorage.setItem(PENDING_PRESET_KEY,preset.id);router.push("/design-capture/workshop");}

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/design-capture" className={styles.brand}><span>DP</span><strong>DESIGN PRESETS</strong></Link>
      <nav className={styles.headerNav} aria-label="Design Presets"><Link href="/design-capture/dictionary">DICTIONARY</Link><Link href="/design-capture/workshop">FOUNDRY ↗</Link></nav>
      <p>08 STARTING POINTS</p>
    </header>

    <section className={styles.hero}>
      <p>CHOOSE A LOOK. START THE WORK.</p><h1>見本から選んで、<br/><span>すぐ制作へ。</span></h1>
      <div><b>8</b><p>デザイン、用語、構成、画像生成計画を<br/>ひとつのレシピにまとめました。</p></div>
    </section>

    <nav className={styles.filters} aria-label="制作物で絞り込み">{(["ALL","LP","SITE","PORTFOLIO"] as const).map((item)=><button className={filter===item?styles.filterActive:undefined} type="button" key={item} onClick={()=>setFilter(item)}>{item}<span>{item==="ALL"?8:DESIGN_PRESETS.filter((preset)=>preset.siteType===item).length}</span></button>)}</nav>

    <section className={styles.grid} aria-label="デザインプリセット一覧">{visible.map((preset)=>{
      const index=DESIGN_PRESETS.findIndex((item)=>item.id===preset.id)+1;
      return <article key={preset.id}>
        <button className={styles.visualButton} type="button" onClick={()=>setPreview(preset)} aria-label={`${preset.japanese}の見本を開く`}><PresetVisual preset={preset}/><span>画像生成 {preset.imageAssets.length}点</span></button>
        <div className={styles.cardBody}><span>{String(index).padStart(2,"0")} / {preset.category}</span><h2>{preset.name}</h2><h3>{preset.japanese}</h3><p>{preset.description}</p>
          <div className={styles.meta}><span>{preset.siteType}</span><span>{preset.termIds.length} design tags</span><span>{preset.imageAssets.length} image prompts</span></div>
          <div className={styles.actions}><Link href={`/design-capture/samples/${preset.sampleId}`}>見本ページを見る</Link><button type="button" onClick={()=>start(preset)}>これで始める →</button></div>
        </div>
      </article>;
    })}</section>

    {preview&&<div className={styles.modalBackdrop} role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setPreview(null);}}>
      <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="preset-title">
        <header><div><span>PRESET / {preview.siteType}</span><h2 id="preset-title">{preview.japanese}</h2><p>{preview.name}</p></div><button type="button" onClick={()=>setPreview(null)} aria-label="見本を閉じる">×</button></header>
        <div className={styles.modalBody}>
          <div className={styles.previewPane}><PresetVisual preset={preview} large/><div className={styles.palette}>{preview.palette.map((color)=><span key={color} style={{backgroundColor:color}} title={color}/>)}</div></div>
          <aside className={styles.recipePane}>
            <section><span>CONCEPT</span><p>{preview.description}</p></section>
            <section><span>PAGE FLOW</span><p>{preview.sections}</p></section>
            <section><span>DESIGN TAGS</span><div className={styles.tagList}>{preview.termIds.map((id)=><em key={id}>{DESIGN_TERMS.find((term)=>term.id===id)?.name}</em>)}</div></section>
            <section><span>IMAGE GENERATION</span><p>{preview.imageDirection}</p><ul>{preview.imageAssets.map((asset)=><li key={asset.role}><strong>{asset.role}</strong><small>{asset.ratio}</small></li>)}</ul></section>
            <button type="button" onClick={()=>start(preview)}>このプリセットで制作を始める <b>→</b></button>
          </aside>
        </div>
      </section>
    </div>}
  </main>;
}
