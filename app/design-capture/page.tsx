import type { Metadata } from "next";
import Link from "next/link";
import { BookmarkletInstaller } from "./BookmarkletInstaller";
import styles from "./design-capture.module.css";

export const metadata: Metadata = {
  title: "Design Capture｜WebデザインをHTMLとCSSで記録",
  description: "Webページ上の要素を選び、HTML・計算済みCSS・色・フォント情報を抽出するブックマークレット。",
};

const outputs = [
  ["HTML", "画面に表示されている要素と子要素"],
  ["CSS", "各要素に実際に適用されたスタイル"],
  ["TOKENS", "使用色・フォント・画像URL"],
  ["FILE", "ブラウザで開ける単体HTML"],
];

export default function DesignCapturePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="/" className={styles.logo} aria-label="トップページへ">
          <span aria-hidden="true">DC</span>
          <strong>DESIGN CAPTURE</strong>
        </a>
        <nav className={styles.headerNav} aria-label="Design Capture">
          <Link href="/design-capture/presets">PRESETS</Link>
          <Link href="/design-capture/dictionary">DICTIONARY</Link>
          <Link href="/design-capture/workshop">FOUNDRY</Link>
          <Link href="/design-capture/collection">COLLECTION / 05</Link>
          <span className={styles.headerNote}>BOOKMARKLET · LOCAL FIRST</span>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>WEB DESIGN → REUSABLE CODE</p>
          <h1>
            気になるデザインを、
            <span>コードとして持ち帰る。</span>
          </h1>
          <p className={styles.lead}>
            ページ上の要素をクリックするだけ。HTML、実際に適用されたCSS、色やフォントを、その場で抽出します。
          </p>

          <div id="install" className={styles.installer}>
            <div className={styles.installLabel}>
              <span>01</span>
              下のボタンをブックマークバーへドラッグ
            </div>
            <BookmarkletInstaller />
            <p>ドラッグできない場合は「リンクをコピー」し、新しいブックマークのURL欄へ貼り付けてください。</p>
          </div>
        </div>

        <div className={styles.preview} aria-label="Design Captureの操作イメージ">
          <div className={styles.browserBar}>
            <i /><i /><i />
            <span>example.com/inspiration</span>
          </div>
          <div className={styles.previewCanvas}>
            <div className={styles.demoNav}><b>STUDIO</b><span>Work&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div>
            <div className={styles.demoKicker}>SELECTED ELEMENT</div>
            <div className={styles.selectedCard}>
              <span className={styles.sizeLabel}>section.feature · 528 × 238</span>
              <p>Build less.<br />Mean more.</p>
              <small>Strategy, identity and digital products.</small>
            </div>
            <div className={styles.capturePanel}>
              <div><b>コードを抽出しました</b><span>12 elements · 5 colors · 2 fonts</span></div>
              <button type="button" tabIndex={-1}>コードをコピー</button>
              <pre><code>{`.feature {\n  display: grid;\n  padding: 48px;\n  background: #e8ff62;\n}`}</code></pre>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.outputSection}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>WHAT YOU GET</p>
          <h2>見た目だけでなく、<br />つくり方の手がかりまで。</h2>
        </div>
        <div className={styles.outputGrid}>
          {outputs.map(([name, description], index) => (
            <article key={name}>
              <span>0{index + 1}</span>
              <strong>{name}</strong>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.steps}>
        <p className={styles.eyebrow}>HOW TO USE</p>
        <ol>
          <li><span>1</span><div><strong>対象ページを開く</strong><p>保存したブックマークレットをクリックします。</p></div></li>
          <li><span>2</span><div><strong>要素を選ぶ</strong><p>マウスを重ね、オレンジの枠が出た部分をクリックします。</p></div></li>
          <li><span>3</span><div><strong>コピーか保存</strong><p>HTML＋CSSをコピー、または単体HTMLとしてダウンロードします。</p></div></li>
        </ol>
      </section>

      <aside className={styles.notice}>
        <strong>知っておきたいこと</strong>
        <p>
          取得するのはブラウザに描画されたHTMLと計算済みCSSです。元のReact・Vueコンポーネントやサーバーコードは復元しません。
          ログイン中のページや個人情報を含む部分の取り扱い、取得したデザインの利用範囲にはご注意ください。
        </p>
      </aside>

      <footer className={styles.footer}>
        <span>DESIGN CAPTURE</span>
        <span>Runs in your browser · No upload</span>
      </footer>
    </main>
  );
}
