export type PresetVisual = "quiet" | "editorial" | "luminous" | "collage" | "service" | "bento" | "magazine" | "immersive";
export type PresetTone = "静かで上質" | "大胆で先鋭的" | "親しみやすい" | "信頼感が高い";
export type PresetSiteType = "LP" | "SITE" | "PORTFOLIO";

export type DesignPreset = {
  id: string;
  name: string;
  japanese: string;
  category: string;
  description: string;
  visual: PresetVisual;
  sampleId: string;
  siteType: PresetSiteType;
  tone: PresetTone;
  referenceIds: string[];
  termIds: string[];
  purpose: string;
  cta: string;
  sections: string;
  palette: string[];
  imageDirection: string;
  imageAssets: { role: string; ratio: string; prompt: string }[];
};

export const PENDING_PRESET_KEY = "design-foundry:pending-preset:v1";

export const DESIGN_PRESETS: DesignPreset[] = [
  {
    id:"quiet-japanese-brand", name:"Quiet Japanese Brand", japanese:"静謐な和ブランド", category:"BRAND / SHOP", visual:"quiet", sampleId:"kasane", siteType:"LP", tone:"静かで上質",
    description:"大きな写真、縦組み、明朝体と深い余白で、手仕事や文化の時間を伝える。",
    referenceIds:["kasane"], termIds:["full-bleed","vertical-type","serif-sans-pairing","editorial-photo","accent-color","scroll-animation"],
    purpose:"ブランドの背景と商品の価値を丁寧に伝え、購入または来店につなげる", cta:"商品を見る",
    sections:"全画面ヒーロー、ブランドの物語、素材・製法、商品紹介、つくり手、利用風景、購入CTA",
    palette:["#2f332c","#eee9df","#b3261e"], imageDirection:"自然光、落ち着いた低彩度、手触りが伝わる近接写真。静かな映画のワンシーンのように統一する。",
    imageAssets:[
      {role:"hero",ratio:"16:9",prompt:"Cinematic editorial photograph of a Japanese artisan workshop, warm natural window light, muted earth tones, tactile wood and paper textures, quiet human presence, premium brand campaign, no text, no logo"},
      {role:"story",ratio:"4:5",prompt:"Close-up editorial photograph of hands crafting a traditional object, soft daylight, shallow depth of field, authentic materials, restrained Japanese aesthetic, no text"},
      {role:"product",ratio:"1:1",prompt:"Minimal product still life on handmade washi paper, soft side light, subtle shadows, muted neutral palette, premium Japanese craft photography, no text"},
    ],
  },
  {
    id:"bold-editorial-studio", name:"Bold Editorial Studio", japanese:"大胆な編集スタジオ", category:"AGENCY / STUDIO", visual:"editorial", sampleId:"noon", siteType:"SITE", tone:"大胆で先鋭的",
    description:"黒い画面、巨大な文字、映像とインデックスで作品を雑誌のように見せる。",
    referenceIds:["noon"], termIds:["oversized-type","monochrome","fullscreen-video","type-hierarchy","page-transition","reduced-motion"],
    purpose:"スタジオの思想と代表作品を強く印象づけ、仕事の相談につなげる", cta:"プロジェクトを相談する",
    sections:"映像ヒーロー、ステートメント、代表プロジェクト、サービス、メンバー、受賞・掲載、問い合わせ",
    palette:["#050505","#f5f5f1","#dd5b42"], imageDirection:"ハイコントラスト、暗い背景、身体や素材の一部を大胆に切り取ったファッションエディトリアル。",
    imageAssets:[
      {role:"hero",ratio:"16:9",prompt:"Avant-garde editorial film still, expressive hands and reflective materials emerging from deep black, hard directional light, high contrast, contemporary fashion art direction, no text, no logo"},
      {role:"projects",ratio:"3:2",prompt:"Experimental design studio campaign image, sculptural object, black seamless background, dramatic flash, saturated red accent, editorial photography, no typography"},
    ],
  },
  {
    id:"luminous-tech-portfolio", name:"Luminous Tech Portfolio", japanese:"発光するテックポートフォリオ", category:"PORTFOLIO / TECH", visual:"luminous", sampleId:"polaris", siteType:"PORTFOLIO", tone:"大胆で先鋭的",
    description:"厳密なグリッドに透明な3Dと光を重ね、技術と遊びを両立する。",
    referenceIds:["polaris"], termIds:["twelve-column-grid","three-d-render","gradient-mesh","display-type","microinteraction","fluid-type"],
    purpose:"デザインとエンジニアリングの両方の能力を見せ、採用や案件相談につなげる", cta:"プロジェクトを見る",
    sections:"3Dヒーロー、自己紹介、スキル、選定プロジェクト、制作プロセス、実験、連絡先",
    palette:["#bdebf7","#101214","#27ec70"], imageDirection:"透明なガラス、屈折、青緑の光、未来的だが清潔な3D世界。UI文字は画像に含めない。",
    imageAssets:[
      {role:"hero",ratio:"16:9",prompt:"Translucent glass typography-inspired abstract sculpture, cyan and mint refraction, soft luminous studio environment, playful digital engineering aesthetic, ultra clean 3D render, no letters, no text"},
      {role:"project",ratio:"4:3",prompt:"Futuristic interface object floating in a pale blue gradient space, glossy transparent materials, neon green detail, premium 3D product visualization, no text"},
    ],
  },
  {
    id:"culture-collage-agency", name:"Culture Collage Agency", japanese:"カルチャーコラージュ", category:"AGENCY / CULTURE", visual:"collage", sampleId:"side-b", siteType:"SITE", tone:"親しみやすい",
    description:"写真、手描き線、動く文字を重ね、制作現場の速度と人間味を見せる。",
    referenceIds:["side-b"], termIds:["collage","accent-color","kinetic-type","marquee","asymmetric-grid","grain-texture"],
    purpose:"カルチャーに強い制作会社の個性と実績を伝え、共感する顧客を集める", cta:"一緒につくる",
    sections:"コラージュヒーロー、宣言、制作領域、ケーススタディ、カルチャー、チーム、問い合わせ",
    palette:["#f1eba0","#1c1d1b","#f45b47"], imageDirection:"ライブ会場、制作チーム、街の断片をフラッシュ撮影。切り抜き素材として使える明確な輪郭。",
    imageAssets:[
      {role:"hero",ratio:"16:9",prompt:"Energetic culture collage source photography, concert crowd, creative team and urban textures, direct flash, candid motion, saturated colors, cutout-friendly subjects, no text, no logos"},
      {role:"team",ratio:"4:5",prompt:"Candid portrait of a diverse creative team in a colorful studio, direct flash, playful gestures, documentary energy, grainy editorial photography, no text"},
    ],
  },
  {
    id:"trusted-service-lp", name:"Trusted Service LP", japanese:"信頼型サービスLP", category:"SERVICE / LEAD", visual:"service", sampleId:"senro", siteType:"LP", tone:"信頼感が高い",
    description:"読みやすい情報階層、実績カード、固定CTAで相談まで迷わせない王道LP。",
    referenceIds:["senro"], termIds:["hero-section","sticky-cta","card-layout","high-contrast","accordion","type-hierarchy"],
    purpose:"サービス内容と信頼性を明快に伝え、問い合わせや無料相談を増やす", cta:"無料相談を予約する",
    sections:"価値が伝わるヒーロー、悩み、解決方法、3つの特徴、実績、導入の流れ、お客様の声、FAQ、相談CTA",
    palette:["#123b34","#f4f2e9","#e36b36"], imageDirection:"信頼できる専門家と顧客の自然な対話。明るい室内、誠実で現実的、過度なストックフォト感を避ける。",
    imageAssets:[
      {role:"hero",ratio:"3:2",prompt:"Authentic consultation between a small business owner and a trusted advisor in a bright natural office, warm daylight, candid interaction, calm professional editorial photography, no text"},
      {role:"testimonial",ratio:"1:1",prompt:"Natural portrait of a confident Japanese small business owner, simple workplace background, soft daylight, credible documentary style, no text"},
    ],
  },
  {
    id:"bento-product-launch", name:"Bento Product Launch", japanese:"Bento型プロダクト紹介", category:"SAAS / PRODUCT", visual:"bento", sampleId:"pico", siteType:"LP", tone:"親しみやすい",
    description:"機能を大小のカードへ整理し、複雑なプロダクトを楽しく短時間で理解させる。",
    referenceIds:["pico"], termIds:["bento-grid","gradient-mesh","microinteraction","progressive-disclosure","sticky-cta","glassmorphism"],
    purpose:"新しいデジタルプロダクトの価値と機能をわかりやすく伝え、登録を増やす", cta:"無料で試す",
    sections:"プロダクトヒーロー、利用結果、Bento機能一覧、利用シーン、連携、料金、FAQ、登録CTA",
    palette:["#f6f5ef","#161918","#7c5cff"], imageDirection:"製品UIは実装で表現し、背景用に柔らかい3D形状とグラデーション素材を生成する。",
    imageAssets:[
      {role:"hero-background",ratio:"16:9",prompt:"Soft abstract 3D shapes floating in a warm off-white space, lavender and coral translucent materials, friendly SaaS brand aesthetic, subtle shadows, no interface, no text"},
      {role:"feature-accent",ratio:"1:1",prompt:"Single playful translucent 3D icon-like object, lavender glass and soft coral detail, centered on transparent-looking neutral background, no symbol, no text"},
    ],
  },
  {
    id:"editorial-portfolio", name:"Editorial Portfolio", japanese:"編集的ポートフォリオ", category:"CREATOR / PORTFOLIO", visual:"magazine", sampleId:"form-archive", siteType:"PORTFOLIO", tone:"静かで上質",
    description:"非対称グリッド、作品写真、番号とキャプションで読み物のように実績を見せる。",
    referenceIds:["form-archive"], termIds:["asymmetric-grid","serif-sans-pairing","masonry","editorial-photo","monospace-accent","full-bleed"],
    purpose:"作品の背景と制作意図まで伝え、指名の仕事や展示の相談につなげる", cta:"作品について問い合わせる",
    sections:"短い宣言、作品インデックス、選定作品、各作品の背景、プロフィール、掲載・展示、連絡先",
    palette:["#e9e6dc","#20211f","#a14632"], imageDirection:"作品と制作空間を自然光で撮影。余白を取りやすい構図と、細部の接写を組み合わせる。",
    imageAssets:[
      {role:"featured-work",ratio:"4:5",prompt:"Editorial photograph of a contemporary art object in a quiet gallery, soft natural side light, warm neutral walls, generous negative space, museum catalog aesthetic, no text"},
      {role:"process",ratio:"3:2",prompt:"Artist workspace with material studies and tools, overhead natural light, understated documentary photography, warm muted palette, no readable notes or text"},
    ],
  },
  {
    id:"immersive-story", name:"Immersive Story", japanese:"没入型ストーリー", category:"EXPERIENCE / STORY", visual:"immersive", sampleId:"tide", siteType:"SITE", tone:"大胆で先鋭的",
    description:"スクロールで場面が進み、映像・生成表現・固定テキストが一つの物語をつくる。",
    referenceIds:["tide"], termIds:["scrollytelling","fullscreen-video","parallax","sticky-section","generative-art","reduced-motion"],
    purpose:"一つのテーマやプロジェクトを没入体験として伝え、記憶に残す", cta:"物語を体験する",
    sections:"導入シーン、背景、3つの章、データまたは証言、クライマックス、余韻、関連情報",
    palette:["#05080d","#0d78bb","#efb65b"], imageDirection:"暗い空間に青い光、粒子、流体の抽象表現。各章で形が進化し、同じ世界観を維持する。",
    imageAssets:[
      {role:"chapter-1",ratio:"16:9",prompt:"Abstract spectral field emerging from darkness, deep blue luminous ribbons, subtle particles, cinematic black background, scientific yet poetic, no text"},
      {role:"chapter-2",ratio:"16:9",prompt:"Evolving luminous fluid structure in deep space, cyan to amber transition, cinematic generative art still, high detail, coherent with a spectral field series, no text"},
      {role:"chapter-3",ratio:"16:9",prompt:"Calm final state of an abstract spectral landscape, soft amber horizon and deep navy atmosphere, poetic cinematic generative art, no text"},
    ],
  },
];
