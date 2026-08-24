import type { PresetVisual } from "../presets/preset-data";

export type SampleReference = {
  id: string;
  presetId: string;
  name: string;
  japanese: string;
  category: string;
  visual: PresetVisual;
  image: string;
  tag: string;
  direction: string;
  colors: [string, string, string];
  fonts: string;
  note: string;
  signal: string;
  eyebrow: string;
  headline: string;
  description: string;
  cta: string;
  nav: string[];
  sections: { number: string; title: string; body: string }[];
};

export const SAMPLE_REFERENCES: SampleReference[] = [
  {
    id:"kasane", presetId:"quiet-japanese-brand", name:"KASANE", japanese:"架空の工芸茶ブランド", category:"Brand / Craft", visual:"quiet", image:"/design-samples/kasane-hero.webp", tag:"静謐 / 和 / 余白",
    direction:"低彩度の面、縦方向のリズム、明朝系見出し、深い余白で手仕事の時間を伝えるオリジナル設計",
    colors:["#31352f","#eee9de","#a53a2d"], fonts:"Editorial Serif · Japanese Sans", note:"写真そのものに頼らず、余白・細い罫線・縦方向の文字組みで静かな品質を表現する見本。", signal:"SPACE × VERTICAL RHYTHM",
    eyebrow:"TEA & CRAFT / KYOTO", headline:"重なる季節を、\n一服の中へ。", description:"山の茶葉と手仕事の器を、季節ごとの小さな便りとして届ける架空ブランドです。", cta:"季節の便りを見る", nav:["季節","茶葉","つくり手"],
    sections:[{number:"01",title:"土地の記憶",body:"産地の空気まで伝わる短い物語。"},{number:"02",title:"手で選ぶ",body:"触感と香りを中心にした商品紹介。"},{number:"03",title:"届く時間",body:"購入後の体験まで静かに案内。"}],
  },
  {
    id:"noon", presetId:"bold-editorial-studio", name:"NOON", japanese:"架空の編集デザインスタジオ", category:"Studio / Editorial", visual:"editorial", image:"/design-samples/noon-hero.webp", tag:"黒 / 巨大文字 / 編集",
    direction:"黒い面、極端な文字サイズ、番号付きインデックス、赤い一点色で作品を雑誌のように編むオリジナル設計",
    colors:["#090909","#f4f2ec","#ee5a3f"], fonts:"Heavy Grotesk · Mono", note:"作品画像やロゴを模倣せず、文字のスケール差とインデックス構造だけで強い第一印象を作る見本。", signal:"TYPE × PROJECT INDEX",
    eyebrow:"INDEPENDENT CREATIVE OFFICE", headline:"MAKE\nMEANING.", description:"ブランドのまだ言葉になっていない衝動を、編集とデザインで社会へ接続する架空スタジオ。", cta:"仕事を相談する", nav:["WORK","POINT OF VIEW","CONTACT"],
    sections:[{number:"01",title:"Identity",body:"思想を一行へ圧縮する。"},{number:"02",title:"Campaign",body:"複数媒体を一つの物語へ。"},{number:"03",title:"Experience",body:"触れた後まで残る体験設計。"}],
  },
  {
    id:"polaris", presetId:"luminous-tech-portfolio", name:"POLARIS", japanese:"架空のデザインエンジニア", category:"Portfolio / Tech", visual:"luminous", image:"/design-samples/polaris-hero.webp", tag:"グリッド / 光 / 3D感",
    direction:"12カラムの骨格、半透明レイヤー、青緑の発光、細い計測表示で技術と遊びを両立するオリジナル設計",
    colors:["#c8eff6","#101514","#29e67b"], fonts:"Geometric Sans · Mono", note:"透明素材の印象をCSSのグラデーションとぼかしで表現し、既存作品の3D造形には依存しない見本。", signal:"GRID × LUMINOUS LAYERS",
    eyebrow:"DESIGN ENGINEER / TOKYO", headline:"Interfaces for\na brighter orbit.", description:"プロトタイプから実装まで、複雑な技術を軽やかな体験へ変換する架空ポートフォリオ。", cta:"実験を見る", nav:["PROJECTS","LAB","PROFILE"],
    sections:[{number:"01",title:"Systems",body:"拡張できるUIの骨格。"},{number:"02",title:"Motion",body:"意味を補助する小さな動き。"},{number:"03",title:"Code",body:"表現と性能を両立する実装。"}],
  },
  {
    id:"side-b", presetId:"culture-collage-agency", name:"SIDE B", japanese:"架空のカルチャー制作チーム", category:"Agency / Culture", visual:"collage", image:"/design-samples/side-b-hero.webp", tag:"コラージュ / 動き / 熱量",
    direction:"黄色いフレーム、傾いたカード、切り紙のような形、走る短文で制作現場の熱量を見せるオリジナル設計",
    colors:["#f1e99a","#1b1d1a","#f05a45"], fonts:"Rounded Grotesk · Hand Accent", note:"第三者の写真を使わず、色面とCSS形状の重なりだけでカルチャー誌のような速度を表現する見本。", signal:"COLLAGE × HUMAN ENERGY",
    eyebrow:"CULTURE MOVES PEOPLE", headline:"MAKE A\nGOOD SCENE.", description:"音楽、街、食、スポーツの境界を越えて、新しい場面をつくる架空クリエイティブチーム。", cta:"一緒につくる", nav:["SCENES","PEOPLE","HELLO"],
    sections:[{number:"01",title:"Live",body:"その場の熱を残す。"},{number:"02",title:"Local",body:"街の小さな声から始める。"},{number:"03",title:"Together",body:"観客も制作側に巻き込む。"}],
  },
  {
    id:"senro", presetId:"trusted-service-lp", name:"SENRO", japanese:"架空の事業伴走サービス", category:"Service / Lead", visual:"service", image:"/design-samples/senro-hero.webp", tag:"信頼 / 情報設計 / CTA",
    direction:"高い可読性、緑の信頼色、実績数値、段階的な説明、繰り返す相談導線で迷わせないオリジナル設計",
    colors:["#153e35","#f3f0e7","#df6b3b"], fonts:"Humanist Sans · Japanese Gothic", note:"専門家の写真に頼らず、根拠・手順・CTAの情報階層そのもので信頼を作るサービスLP見本。", signal:"CLARITY × TRUST PATH",
    eyebrow:"BUSINESS DESIGN PARTNER", headline:"迷いをほどき、\n次の一手へ。", description:"小さな会社の判断、試作、発信を一つの道筋に整える架空の事業伴走サービス。", cta:"初回相談を予約", nav:["支援内容","事例","料金","相談"],
    sections:[{number:"01",title:"整理する",body:"課題と優先順位を見える化。"},{number:"02",title:"試してみる",body:"小さな実験で確かめる。"},{number:"03",title:"続けられる",body:"社内に判断の型を残す。"}],
  },
  {
    id:"pico", presetId:"bento-product-launch", name:"PICO", japanese:"架空のチームワークアプリ", category:"SaaS / Product", visual:"bento", image:"/design-samples/pico-hero.webp", tag:"Bento / SaaS / 親しみ",
    direction:"大小の機能カード、柔らかな紫、短い成果コピー、段階開示で複雑な機能を楽しく見せるオリジナル設計",
    colors:["#f6f3ec","#171a18","#7a5cff"], fonts:"Friendly Sans · Mono Accent", note:"実在プロダクトのUIを載せず、抽象的なカードと指標でBento型の商品説明を再現した見本。", signal:"BENTO × QUICK UNDERSTANDING",
    eyebrow:"ONE PLACE FOR SMALL TEAMS", headline:"Work feels\nlighter.", description:"相談、決定、タスクを散らさず、小さなチームの一日を軽くする架空ワークスペース。", cta:"無料で試す", nav:["FEATURES","STORIES","PRICE"],
    sections:[{number:"01",title:"Focus",body:"今日やることだけが見える。"},{number:"02",title:"Share",body:"決定の背景まで残せる。"},{number:"03",title:"Flow",body:"道具を切り替えず完了する。"}],
  },
  {
    id:"form-archive", presetId:"editorial-portfolio", name:"FORM ARCHIVE", japanese:"架空の造形作家ポートフォリオ", category:"Creator / Portfolio", visual:"magazine", image:"/design-samples/form-archive-hero.webp", tag:"非対称 / 編集 / 作品",
    direction:"非対称グリッド、作品番号、短いキャプション、余白のある紙面設計で読み物として実績を見せるオリジナル設計",
    colors:["#e8e4d9","#20211f","#a24b36"], fonts:"Book Serif · Neutral Sans", note:"実在作家の作品画像を使わず、素材を想起させる色面と紙面構成で編集的ポートフォリオを示す見本。", signal:"ASYMMETRY × CAPTION",
    eyebrow:"OBJECTS / SPACE / MEMORY", headline:"Things hold\nquiet stories.", description:"素材の痕跡と人の記憶を、小さな立体と空間へ翻訳する架空の造形作家アーカイブ。", cta:"作品一覧を見る", nav:["WORKS","NOTES","PROFILE"],
    sections:[{number:"01",title:"Fold",body:"紙と影の連続作品。"},{number:"02",title:"Trace",body:"使われた素材の記憶。"},{number:"03",title:"Field",body:"空間へ広がる小さな形。"}],
  },
  {
    id:"tide", presetId:"immersive-story", name:"TIDE", japanese:"架空の海洋ストーリー", category:"Experience / Story", visual:"immersive", image:"/design-samples/tide-hero.webp", tag:"没入 / スクロール / 生成感",
    direction:"暗い背景、青から琥珀へ変わる光、固定する章タイトル、粒子状のCSS表現で場面を進めるオリジナル設計",
    colors:["#05080d","#0878b8","#efb45b"], fonts:"Condensed Sans · Instrument Mono", note:"特定の生成アート作品を転載せず、色・光・章立てという体験原則だけで構成した見本。", signal:"SCROLL × CHAPTERED LIGHT",
    eyebrow:"A STORY BENEATH THE SURFACE", headline:"Listen to\nthe changing sea.", description:"海辺の観測記録と人の声を、三つの光の章でたどる架空のデジタルストーリー。", cta:"物語へ入る", nav:["CHAPTERS","VOICES","ABOUT"],
    sections:[{number:"01",title:"Drift",body:"流れの変化を感じる。"},{number:"02",title:"Signal",body:"小さな異変を聴き取る。"},{number:"03",title:"Return",body:"日常へ持ち帰る行動。"}],
  },
];

export function getSample(id: string) {
  return SAMPLE_REFERENCES.find((sample) => sample.id === id);
}
