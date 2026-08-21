import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./collection.module.css";

export const metadata: Metadata = {
  title: "Design Collection｜Design Capture",
  description: "Design Captureで集めたWebデザインのプレビューと、配色・書体・構成のメモ。",
};

const captures = [
  {
    number: "01",
    title: "Meoto",
    category: "Brand / E-commerce",
    url: "https://meoto.jp/",
    image: "/design-collection/meoto.png",
    alt: "Meotoのトップページ。和室でお茶を楽しむ二人を中心にしたファーストビュー",
    colors: ["#443d3e", "#f0eeed", "#ffffff"],
    fonts: "Noto Sans JP · Shippori Mincho · Inter",
    note: "写真を画面いっぱいに使い、縦組みの日本語と余白で静かなブランド感をつくる。明朝体と赤いロゴが情緒の軸。",
    signal: "PHOTO × VERTICAL TYPE",
  },
  {
    number: "02",
    title: "Indigo Laboratory",
    category: "Editorial / Fashion",
    url: "https://indigo-laboratory.it/",
    image: "/design-collection/indigo-laboratory.png",
    alt: "Indigo Laboratoryの黒い背景と手の映像を使ったファーストビュー",
    colors: ["#030303", "#ffffff", "#a54e37"],
    fonts: "Hanken Grotesk · IBM Plex Mono",
    note: "黒地の映像に、巨大なロゴと5つの物語を重ねた構成。情報量を絞り、タイポグラフィをナビゲーションとして使う。",
    signal: "VIDEO × STORY INDEX",
  },
  {
    number: "03",
    title: "HAOQI©2026",
    category: "Portfolio / Digital",
    url: "https://www.wenhaoqi.com/",
    image: "/design-collection/haoqi.jpg",
    alt: "HAOQIの水色と透明感のある立体文字を使ったポートフォリオ画面",
    colors: ["#050505", "#b9e9f7", "#23ec67"],
    fonts: "Monospace · Geometric Sans",
    note: "12カラムの厳密なグリッドを、大胆な3D文字と強い見出しで崩す。技術的な骨格と遊びのある質感の対比が効いている。",
    signal: "GRID × 3D TYPOGRAPHY",
  },
  {
    number: "04",
    title: "Spectral Field",
    category: "Generative / Experimental",
    url: "https://www.robfwa.com/",
    image: "/design-collection/spectral-field.png",
    alt: "黒い背景に青い幾何学模様が浮かぶSpectral Fieldの生成アート",
    colors: ["#000000", "#0867bf", "#55e5ff"],
    fonts: "System Monospace",
    note: "生成アートのキャンバスに、計測器のような固定HUDを重ねる設計。作品と操作UIを別レイヤーとして扱う発想が参考になる。",
    signal: "CANVAS × INSTRUMENT HUD",
  },
  {
    number: "05",
    title: "House of Yellow",
    category: "Agency / Culture",
    url: "https://houseofyellow.nl/",
    image: "/design-collection/house-of-yellow.jpg",
    alt: "黄色い余白とコラージュ映像を組み合わせたHouse of Yellowのトップページ",
    colors: ["#1d1d1b", "#f2efa3", "#547b83"],
    fonts: "Poppins",
    note: "淡い黄色をフレームにして、中央へ映像コラージュを集中。回転ロゴや手描き線が、制作会社らしい速度と熱量を生む。",
    signal: "COLLAGE × MOTION BRAND",
  },
];

export default function DesignCollectionPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/design-capture" className={styles.brand}>
          <span>DC</span>
          <strong>DESIGN CAPTURE</strong>
        </Link>
        <nav className={styles.headerNav} aria-label="Design Collection">
          <Link href="/design-capture/presets">PRESETS</Link>
          <Link href="/design-capture/dictionary">DICTIONARY</Link>
          <p>COLLECTION / 2026.08.22</p>
        </nav>
      </header>

      <section className={styles.intro}>
        <p className={styles.eyebrow}>CAPTURED REFERENCES — 05</p>
        <h1>
          見つけたデザインを、
          <span>見える資料に。</span>
        </h1>
        <div className={styles.introMeta}>
          <p>ファーストビュー、配色、書体、構成のヒントをひとつの場所に記録しています。</p>
          <Link href="/design-capture/workshop">工房でプロンプトを作る <span>↗</span></Link>
        </div>
      </section>

      <section className={styles.grid} aria-label="収集したWebデザイン">
        {captures.map((capture, index) => (
          <article className={styles.card} key={capture.title}>
            <a
              className={styles.imageLink}
              href={capture.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${capture.title}の実サイトを開く`}
            >
              <Image
                src={capture.image}
                alt={capture.alt}
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.image}
                priority={index < 2}
              />
              <span className={styles.number}>{capture.number}</span>
              <span className={styles.visit}>VISIT SITE ↗</span>
              <span className={styles.signal}>{capture.signal}</span>
            </a>

            <div className={styles.cardBody}>
              <div className={styles.titleRow}>
                <div>
                  <p>{capture.category}</p>
                  <h2>{capture.title}</h2>
                </div>
                <a href={capture.url} target="_blank" rel="noreferrer" aria-label={`${capture.title}を開く`}>↗</a>
              </div>

              <p className={styles.note}>{capture.note}</p>

              <dl className={styles.specs}>
                <div>
                  <dt>PALETTE</dt>
                  <dd className={styles.swatches}>
                    {capture.colors.map((color) => (
                      <span key={color} title={color} style={{ backgroundColor: color }} />
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>TYPE</dt>
                  <dd>{capture.fonts}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.nextCapture}>
        <span>＋</span>
        <div>
          <p>NEXT CAPTURE</p>
          <h2>気になるサイトを見つけたら、<br />またここへ足していく。</h2>
        </div>
        <Link href="/design-capture/workshop">プロンプト工房を開く ↗</Link>
      </section>

      <footer className={styles.footer}>
        <span>DESIGN CAPTURE / COLLECTION 001</span>
        <span>PREVIEW IMAGES BELONG TO THEIR RESPECTIVE OWNERS</span>
      </footer>
    </main>
  );
}
