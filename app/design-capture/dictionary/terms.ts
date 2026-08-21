export type DesignCategory = "レイアウト" | "タイポグラフィ" | "色・質感" | "画像・メディア" | "モーション" | "UI・操作";

export type DesignTerm = {
  id: string;
  name: string;
  japanese: string;
  category: DesignCategory;
  definition: string;
  prompt: string;
};

export const DESIGN_TERMS_KEY = "design-foundry:terms:v1";

export const DESIGN_TERMS: DesignTerm[] = [
  { id:"hero-section",name:"Hero Section",japanese:"ヒーローセクション",category:"レイアウト",definition:"ページ冒頭で価値と第一印象を伝える大きな導入領域。",prompt:"ファーストビューで価値、対象者、主要CTAが数秒で理解できるヒーローを設計する" },
  { id:"split-layout",name:"Split Layout",japanese:"分割レイアウト",category:"レイアウト",definition:"画面を左右または上下に分け、情報と画像などを対比させる構成。",prompt:"画面を二分し、コピーとビジュアルを対比させるスプリットレイアウトを使う" },
  { id:"asymmetric-grid",name:"Asymmetric Grid",japanese:"非対称グリッド",category:"レイアウト",definition:"左右均等ではない配置で、動きと視線誘導を生むグリッド。",prompt:"非対称グリッドと意図的な余白で、動きのある視線誘導をつくる" },
  { id:"twelve-column-grid",name:"12-column Grid",japanese:"12カラムグリッド",category:"レイアウト",definition:"柔軟な幅配分ができる、Webで標準的な12列の設計基盤。",prompt:"12カラムグリッドを基準に、要素の開始位置と幅へ一貫性を持たせる" },
  { id:"bento-grid",name:"Bento Grid",japanese:"弁当箱グリッド",category:"レイアウト",definition:"大小のカードを隙間なく整理し、複数機能を俯瞰させる構成。",prompt:"大小のカードを組み合わせたBento Gridで、情報の優先度を視覚化する" },
  { id:"full-bleed",name:"Full-bleed",japanese:"全面配置",category:"レイアウト",definition:"画像や色面をコンテナの端まで広げ、没入感を出す手法。",prompt:"要所に画面端まで広がるフルブリード画像を使い、没入感をつくる" },
  { id:"card-layout",name:"Card Layout",japanese:"カードレイアウト",category:"レイアウト",definition:"独立した情報単位をカードとして反復し、比較しやすくする構成。",prompt:"情報を再利用可能なカード単位に整理し、階層と比較しやすさを保つ" },
  { id:"masonry",name:"Masonry",japanese:"メイソンリーレイアウト",category:"レイアウト",definition:"高さの異なる要素を石積みのように詰める一覧レイアウト。",prompt:"高さの違う作品をメイソンリー状に配置し、一覧に自然なリズムをつくる" },
  { id:"sticky-section",name:"Sticky Section",japanese:"固定セクション",category:"レイアウト",definition:"スクロール中に見出しや画像を一定位置へ留める構成。",prompt:"説明の進行中は重要なビジュアルや見出しをstickyで保持する" },
  { id:"scrollytelling",name:"Scrollytelling",japanese:"スクロール物語表現",category:"レイアウト",definition:"スクロール進行に合わせて物語やデータを段階的に見せる設計。",prompt:"スクロールに沿って内容が段階的に展開するScrollytellingを設計する" },

  { id:"display-type",name:"Display Type",japanese:"ディスプレイ書体",category:"タイポグラフィ",definition:"見出しや短いコピーで個性を強く示すための書体。",prompt:"見出しにはブランドの個性を伝えるディスプレイ書体を限定的に使う" },
  { id:"oversized-type",name:"Oversized Typography",japanese:"巨大タイポグラフィ",category:"タイポグラフィ",definition:"文字を画面要素として大きく扱い、強い第一印象をつくる手法。",prompt:"短いキーメッセージを巨大なタイポグラフィで見せ、主役として扱う" },
  { id:"variable-font",name:"Variable Font",japanese:"可変フォント",category:"タイポグラフィ",definition:"太さや幅など複数の軸を一つのファイルで滑らかに変えられる書体。",prompt:"Variable Fontのウェイト軸を使い、階層を少ないフォントファイルで表現する" },
  { id:"serif-sans-pairing",name:"Serif / Sans Pairing",japanese:"明朝・ゴシックの対比",category:"タイポグラフィ",definition:"明朝体とゴシック体を役割分担させ、情緒と可読性を両立する手法。",prompt:"見出しのセリフ体と本文のサンセリフ体を対比させ、情緒と可読性を両立する" },
  { id:"monospace-accent",name:"Monospace Accent",japanese:"等幅書体アクセント",category:"タイポグラフィ",definition:"ラベルや数値に等幅書体を使い、技術的・編集的な印象を加える。",prompt:"ラベル、番号、メタ情報に等幅書体を使い、編集的なアクセントを加える" },
  { id:"vertical-type",name:"Vertical Type",japanese:"縦組み",category:"タイポグラフィ",definition:"日本語を縦方向に組み、伝統性や静かな時間感覚を生む表現。",prompt:"短い日本語コピーに縦組みを用い、静けさと文化的な奥行きを加える" },
  { id:"fluid-type",name:"Fluid Typography",japanese:"流動的文字サイズ",category:"タイポグラフィ",definition:"画面幅に応じて文字サイズを連続的に変化させる設計。",prompt:"clamp()を使ったFluid Typographyで、端末間の文字スケールを滑らかにつなぐ" },
  { id:"type-hierarchy",name:"Typographic Hierarchy",japanese:"文字の情報階層",category:"タイポグラフィ",definition:"サイズ、太さ、行間、色で見出しと本文の優先順位を示す設計。",prompt:"サイズ、ウェイト、行間、色のルールで明確なタイポグラフィ階層をつくる" },

  { id:"monochrome",name:"Monochrome",japanese:"単色設計",category:"色・質感",definition:"一つの色相と明度差を中心にまとめ、統一感を高める配色。",prompt:"単一色相と明度差を中心にしたモノクローム配色で統一感をつくる" },
  { id:"accent-color",name:"Accent Color",japanese:"アクセントカラー",category:"色・質感",definition:"CTAや重要情報だけに限定して使う、視線を集める色。",prompt:"アクセントカラーは主要CTAと重要状態だけに限定し、視線誘導に使う" },
  { id:"duotone",name:"Duotone",japanese:"二色調",category:"色・質感",definition:"画像を二つの色調で表現し、ブランドらしい統一感を与える加工。",prompt:"写真をブランドカラーのDuotoneで処理し、素材全体の印象を統一する" },
  { id:"gradient-mesh",name:"Gradient Mesh",japanese:"メッシュグラデーション",category:"色・質感",definition:"複数の色点が柔らかく溶け合う、奥行きのあるグラデーション。",prompt:"背景に低コントラストのGradient Meshを使い、柔らかな奥行きを加える" },
  { id:"glassmorphism",name:"Glassmorphism",japanese:"ガラス表現",category:"色・質感",definition:"半透明、ぼかし、細い境界線でガラスのような層を表すスタイル。",prompt:"重要な浮遊パネルだけに半透明とbackdrop blurを使い、可読性を維持する" },
  { id:"neumorphism",name:"Neumorphism",japanese:"押し出し立体表現",category:"色・質感",definition:"背景と近い色の光と影で、要素が押し出されたように見せる表現。",prompt:"装飾的な操作部に控えめなNeumorphismを使い、コントラスト不足を避ける" },
  { id:"grain-texture",name:"Grain Texture",japanese:"粒子テクスチャ",category:"色・質感",definition:"微細なノイズを加え、デジタル画面へ印刷物のような手触りを与える。",prompt:"背景にごく薄いGrain Textureを重ね、平坦さを抑えて触感を加える" },
  { id:"high-contrast",name:"High Contrast",japanese:"高コントラスト",category:"色・質感",definition:"明暗や色差を強くし、情報の輪郭と視認性を高める設計。",prompt:"背景と文字の高いコントラストを保ち、強い輪郭とアクセシビリティを両立する" },

  { id:"art-direction",name:"Art Direction",japanese:"アートディレクション",category:"画像・メディア",definition:"写真、図版、色、書体を一つの世界観へ統合する方針。",prompt:"写真、図版、色、書体に一貫したアートディレクションを定義する" },
  { id:"editorial-photo",name:"Editorial Photography",japanese:"編集的写真",category:"画像・メディア",definition:"物語や文脈を感じさせ、読み物のように見せる写真表現。",prompt:"被写体の背景まで物語を感じるEditorial Photographyを中心に構成する" },
  { id:"fullscreen-video",name:"Fullscreen Video",japanese:"全画面動画",category:"画像・メディア",definition:"画面全体へ映像を敷き、ブランド体験を短時間で伝える手法。",prompt:"冒頭に短い全画面動画を置き、文字の可読性と読み込み負荷に配慮する" },
  { id:"image-masking",name:"Image Masking",japanese:"画像マスク",category:"画像・メディア",definition:"円や文字などの形で画像を切り抜き、レイアウトへ個性を出す手法。",prompt:"画像をブランドに合う幾何学形状でマスクし、装飾ではなく視線誘導に使う" },
  { id:"collage",name:"Collage",japanese:"コラージュ",category:"画像・メディア",definition:"写真、文字、図形、質感を重ね、密度と文化的な熱量をつくる表現。",prompt:"写真、文字、手描き要素をコラージュし、明確な主役を保ちながら熱量を出す" },
  { id:"three-d-render",name:"3D Render",japanese:"3Dレンダー",category:"画像・メディア",definition:"立体物や空間のCGを使い、製品や概念を象徴的に見せる表現。",prompt:"抽象的な価値を象徴する3Dレンダーを主役にし、光と材質を統一する" },
  { id:"generative-art",name:"Generative Art",japanese:"生成アート",category:"画像・メディア",definition:"アルゴリズムによって変化する図形や模様を体験の中心にする表現。",prompt:"軽量なGenerative Artを背景に使い、操作UIと描画レイヤーを分離する" },
  { id:"parallax",name:"Parallax",japanese:"視差表現",category:"画像・メディア",definition:"前景と背景を異なる速度で動かし、奥行きを感じさせる表現。",prompt:"前景と背景に控えめな速度差をつけ、酔いにくいParallaxを実装する" },

  { id:"microinteraction",name:"Microinteraction",japanese:"細かな反応",category:"モーション",definition:"ボタンや入力など、小さな操作に対して状態を伝える短い反応。",prompt:"クリック、保存、選択の結果を短いMicrointeractionで即座にフィードバックする" },
  { id:"scroll-animation",name:"Scroll-triggered Animation",japanese:"スクロール連動アニメ",category:"モーション",definition:"要素が画面へ入るタイミングで動きを開始する演出。",prompt:"要素の登場をスクロールに合わせ、短く一度だけ再生するアニメーションにする" },
  { id:"kinetic-type",name:"Kinetic Typography",japanese:"動くタイポグラフィ",category:"モーション",definition:"文字自体の移動や変形によって、意味や感情を強める表現。",prompt:"重要な短いコピーだけにKinetic Typographyを使い、意味と動きを一致させる" },
  { id:"marquee",name:"Marquee",japanese:"流れる文字列",category:"モーション",definition:"文字やロゴを横方向へ連続して流し、リズムをつくる演出。",prompt:"補助情報を低速のMarqueeで流し、停止操作とReduced Motionに対応する" },
  { id:"cursor-interaction",name:"Cursor Interaction",japanese:"カーソル連動",category:"モーション",definition:"カーソル位置に応じて画像やラベルが反応するデスクトップ演出。",prompt:"デスクトップではカーソルに補助ラベルを追従させ、タッチ端末では無効化する" },
  { id:"page-transition",name:"Page Transition",japanese:"ページ遷移演出",category:"モーション",definition:"ページ切り替え時の連続性を保つ短いアニメーション。",prompt:"ページ遷移には短いフェードを使い、待ち時間を増やさず連続性を保つ" },
  { id:"reduced-motion",name:"Reduced Motion",japanese:"動きを減らす設定",category:"モーション",definition:"動きに敏感な利用者向けにアニメーションを削減する対応。",prompt:"prefers-reduced-motionでは装飾アニメーションを停止し、情報を失わない" },

  { id:"progressive-disclosure",name:"Progressive Disclosure",japanese:"段階的開示",category:"UI・操作",definition:"必要になるまで詳細を隠し、最初の認知負荷を下げる設計。",prompt:"詳細情報は必要なタイミングで段階的に開示し、初期画面を簡潔にする" },
  { id:"sticky-cta",name:"Sticky CTA",japanese:"固定CTA",category:"UI・操作",definition:"主要な行動ボタンを画面の一定位置へ保ち、機会損失を減らす設計。",prompt:"長いページでは主要CTAを控えめに固定し、本文や操作を遮らない" },
  { id:"mega-menu",name:"Mega Menu",japanese:"大型メニュー",category:"UI・操作",definition:"多数のページをカテゴリ別に一覧できる大きなナビゲーション。",prompt:"情報量の多いサイトでは、カテゴリと代表リンクを整理したMega Menuを設計する" },
  { id:"command-palette",name:"Command Palette",japanese:"コマンドパレット",category:"UI・操作",definition:"検索と操作を一つの入力欄から素早く実行できるUI。",prompt:"頻繁な移動や操作を検索できるキーボード対応Command Paletteを用意する" },
  { id:"accordion",name:"Accordion",japanese:"アコーディオン",category:"UI・操作",definition:"見出しを押して内容を開閉し、長い説明を整理するUI。",prompt:"FAQは一度に一項目ずつ開けるAccordionにし、ボタン状態を支援技術へ伝える" },
  { id:"tabs",name:"Tabs",japanese:"タブ切り替え",category:"UI・操作",definition:"関連する複数内容を同じ領域で切り替えて比較するUI。",prompt:"同階層の内容はキーボード操作可能なTabsで切り替え、選択状態を明示する" },
  { id:"tooltip",name:"Tooltip",japanese:"補足ツールチップ",category:"UI・操作",definition:"用語やアイコンの短い補足を、フォーカスやホバー時に示すUI。",prompt:"意味が自明でないアイコンにはフォーカスでも表示されるTooltipを付ける" },
  { id:"skeleton-screen",name:"Skeleton Screen",japanese:"読み込み骨格",category:"UI・操作",definition:"読み込み中に最終レイアウトの骨格を見せ、待ち時間を予測しやすくする。",prompt:"データ読み込み中は最終配置に近いSkeleton Screenでレイアウトシフトを防ぐ" },
  { id:"infinite-scroll",name:"Infinite Scroll",japanese:"無限スクロール",category:"UI・操作",definition:"下端へ近づくと次の内容を読み込み、一覧を連続表示するUI。",prompt:"探索型一覧にはInfinite Scrollを使い、現在位置と代替のページ送りも用意する" },
];

export const DESIGN_CATEGORIES: DesignCategory[] = ["レイアウト", "タイポグラフィ", "色・質感", "画像・メディア", "モーション", "UI・操作"];
