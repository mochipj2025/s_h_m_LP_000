"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { DESIGN_TERMS } from "../dictionary/terms";
import { SAMPLE_REFERENCES } from "../samples/sample-data";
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
  const sample=SAMPLE_REFERENCES.find((item)=>item.presetId===preset.id);
  return <div className={`${styles.visual} ${styles[preset.visual]} ${large?styles.visualLarge:""}`}>
    {sample&&<Image className={styles.artImage} src={sample.image} alt="" fill sizes={large?"(max-width: 860px) 100vw, 70vw":"(max-width: 680px) 100vw, 50vw"}/>}<div className={styles.artVeil}/>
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
  const closeButtonRef=useRef<HTMLButtonElement>(null);
  const previousFocusRef=useRef<HTMLElement|null>(null);

  useEffect(()=>{
    function close(event:KeyboardEvent){if(event.key==="Escape")setPreview(null);}
    window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);
  },[]);

  useEffect(()=>{
    if(!preview)return;
    previousFocusRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    requestAnimationFrame(()=>closeButtonRef.current?.focus());
    return()=>{document.body.style.overflow=previousOverflow;previousFocusRef.current?.focus();};
  },[preview]);

  const visible=filter==="ALL"?DESIGN_PRESETS:DESIGN_PRESETS.filter((preset)=>preset.siteType===filter);
  function start(preset:DesignPreset){localStorage.setItem(PENDING_PRESET_KEY,preset.id);router.push("/design-capture/workshop");}
  function keepFocusInside(event:ReactKeyboardEvent<HTMLElement>){
    if(event.key!=="Tab")return;
    const focusable=[...event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')];
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link prefetch={false} href="/design-capture/presets" className={styles.brand}><span>DF</span><strong>DESIGN FOUNDRY <em>/ PRESETS</em></strong></Link>
      <nav className={styles.headerNav} aria-label="Design Foundry"><Link prefetch={false} href="/design-capture/dictionary">DICTIONARY</Link><Link prefetch={false} href="/design-capture/workshop">WORKSHOP ↗</Link></nav>
      <p>08 ORIGINAL DIRECTIONS</p>
    </header>

    <section className={styles.hero}>
      <p>CHOOSE A LOOK. START THE WORK.</p><h1>見本から選んで、<br/><span>すぐ制作へ。</span></h1>
      <div className={styles.heroSide}><div className={styles.heroGallery}>{SAMPLE_REFERENCES.slice(0,3).map((sample)=><span key={sample.id}><Image src={sample.image} alt="" fill sizes="96px"/></span>)}</div><div><b>8</b><p>デザイン、用語、構成、画像生成計画を<br/>ひとつのレシピにまとめました。</p></div></div>
    </section>

    <nav className={styles.filters} aria-label="制作物で絞り込み">{(["ALL","LP","SITE","PORTFOLIO"] as const).map((item)=><button className={filter===item?styles.filterActive:undefined} type="button" key={item} onClick={()=>setFilter(item)}>{item}<span>{item==="ALL"?8:DESIGN_PRESETS.filter((preset)=>preset.siteType===item).length}</span></button>)}</nav>

    <section className={styles.grid} aria-label="デザインプリセット一覧">{visible.map((preset)=>{
      const index=DESIGN_PRESETS.findIndex((item)=>item.id===preset.id)+1;
      return <article key={preset.id}>
        <Link prefetch={false} className={styles.visualButton} href={`/design-capture/samples/${preset.sampleId}`} aria-label={`${preset.japanese}の完成見本を見る`}><PresetVisual preset={preset}/><span>完成見本を見る ↗</span></Link>
        <div className={styles.cardBody}><span>{String(index).padStart(2,"0")} / {preset.category}</span><h2>{preset.japanese}</h2><h3>{preset.name}</h3><p>{preset.description}</p>
          <div className={styles.meta}><span>{preset.siteType}</span><span>{preset.termIds.length} design tags</span><span>{preset.imageAssets.length} image prompts</span></div>
          <div className={styles.actions}><button type="button" onClick={()=>setPreview(preset)}>設計レシピを見る</button><button type="button" onClick={()=>start(preset)}>この方向で作る →</button></div>
        </div>
      </article>;
    })}</section>

    {preview&&<div className={styles.modalBackdrop} role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setPreview(null);}}>
      <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="preset-title" onKeyDown={keepFocusInside}>
        <header><div><span>DESIGN RECIPE / {preview.siteType}</span><h2 id="preset-title">{preview.japanese}</h2><p>{preview.name}</p></div><button ref={closeButtonRef} type="button" onClick={()=>setPreview(null)} aria-label="設計レシピを閉じる">×</button></header>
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
