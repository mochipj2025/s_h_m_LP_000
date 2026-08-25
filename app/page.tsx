import Diagnostics from "./Diagnostics";

const capabilities = [
  {
    number: "01",
    title: "事業を整理する",
    lead: "目的と課題から、進められる設計図をつくる。",
    items: ["現状・経営課題の棚卸し", "顧客・商品・価格の設計", "必要売上と収益構造の整理"],
  },
  {
    number: "02",
    title: "商品をつくる",
    lead: "経験や専門性を選ばれる形に。",
    items: ["デジタル商品・講座の企画", "診断・コンテンツの設計", "小さく試すプロトタイプ制作"],
  },
  {
    number: "03",
    title: "届け方を設計する",
    lead: "数字の前に、関係が生まれる導線を。",
    items: ["Substack・note・SNSの設計", "コミュニティと販売導線", "営業資料・パートナー販売支援"],
  },
  {
    number: "04",
    title: "仕組みにする",
    lead: "繰り返す仕事を事業の資産に。",
    items: ["AIを使った企画・制作支援", "LP・業務ツールの要件整理", "SaaS・自動化の企画検証"],
  },
];

const process = [
  ["整える", "何のためにやるのか、いくら必要なのか。目的と判断軸を言葉にします。"],
  ["試す", "完成を待たず、商品・LP・AIツールを小さく形にして反応を見ます。"],
  ["届ける", "発信、コミュニティ、営業をつなぎ、必要な人へ届く流れをつくります。"],
  ["育てる", "結果から学び、継続できる商品・仕組み・事業へ育てます。"],
];

const experiments = [
  {
    status: "PROTOTYPE",
    title: "LPmaker",
    body: "言葉になりきっていない事業の価値を整理し、LPの構造へ変えるAIプロトタイプ。",
  },
  {
    status: "METHOD",
    title: "Founder OS",
    body: "答えを配るのではなく、自分で選べる判断軸を育てる経営の思想と方法論。",
  },
  {
    status: "FIELDWORK",
    title: "Community commerce",
    body: "フォロワー数ではなく、目の前の一人との関係から商品と売上を育てる実践。",
  },
];

export default function Home() {
  return (
    <main>
      <div className="future-stage">
        <div className="future-aurora future-aurora-one" aria-hidden="true" />
        <div className="future-aurora future-aurora-two" aria-hidden="true" />
        <header className="site-header shell">
        <a className="brand" href="#top" aria-label="ページ上部へ">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>PROJECT</strong>
            <small>事業名（仮）</small>
          </span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#diagnostics">診断する</a>
          <a href="#approach">進め方</a>
          <a href="#services">できること</a>
          <a className="nav-cta" href="#contact">相談する</a>
        </nav>
        </header>

        <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">STRATEGY × PROTOTYPE × GROWTH</p>
          <p className="hero-kicker">作れる。発信できる。その次へ。</p>
          <h1>
            <span className="hero-line hero-line-first">まだ、</span>
            <span className="hero-line hero-line-context">言葉になっていない課題を</span>
            <span className="hero-line hero-line-impact">事業にする。</span>
          </h1>
          <p className="hero-description">
            AIで画像や文章は作れる。SNSでも発信できる。
            <br />
            あなたの経験と得意を、売れる商品と届ける仕組みに変えます。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#diagnostics">
              売れるものを一緒に見つける <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#diagnostics">
              今どこで止まってる？
            </a>
          </div>
          <dl className="hero-notes">
            <div>
              <dt>対象</dt>
              <dd>副業前から小規模経営まで</dd>
            </div>
            <div>
              <dt>支援</dt>
              <dd>設計・試作・販売・改善</dd>
            </div>
          </dl>
        </div>

        <div className="hero-system" aria-label="考える、創る、届けるを一つの事業につなぐ">
          <p className="system-caption">YOUR SKILLS,<br />ONE BUSINESS.</p>
          <div className="system-orbit">
            <span className="orbit-ring orbit-ring-one" aria-hidden="true" />
            <span className="orbit-ring orbit-ring-two" aria-hidden="true" />
            <div className="orbit orbit-think"><span>考</span><small>経営設計</small></div>
            <div className="orbit orbit-create"><span>創</span><small>試作・AI</small></div>
            <div className="orbit orbit-deliver"><span>届</span><small>販売・関係</small></div>
            <div className="orbit-core"><small>ONE</small><strong>事業</strong><span>動く形へ</span></div>
          </div>
          <p className="system-foot">3人の個性ではなく、<br />3つの機能でひとつの事業を動かす。</p>
        </div>
        </section>
      </div>

      <section className="stuck section shell" aria-labelledby="stuck-title">
        <div className="stuck-intro">
          <p className="eyebrow">WHERE ARE YOU NOW?</p>
          <h2 id="stuck-title">「作れる」の先で、<br />止まっていませんか？</h2>
          <p>足りないのは、才能でも生成スキルでもありません。<br />「誰に、何を、どう届けるか」という出口の設計です。</p>
        </div>
        <div className="stuck-paths">
          <article>
            <span>CREATE</span>
            <h3>作れるけれど、<br />売るものがない。</h3>
            <p>AIやCanvaで制作できる。セラー登録もできる。でも、何を商品として並べればよいか決まらない。</p>
          </article>
          <div className="path-merge" aria-hidden="true"><i /><strong>出口</strong><i /></div>
          <article>
            <span>SHARE</span>
            <h3>発信できるけれど、<br />出口がない。</h3>
            <p>SNSで知識や経験を発信している。でも、商品や売上へどうつなげればよいか分からない。</p>
          </article>
        </div>
        <p className="stuck-answer">違う悩みに見えて、必要なのは同じ。<strong>あなたの「できる」を、買われる形にすること。</strong></p>
      </section>

      <Diagnostics />

      <section className="services section shell" id="services">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>事業が動き出すまでをひとつにつなぐ。</h2>
          <p>相談、設計、実装、販売、改善まで。必要な部分だけでも、全体でも支援します。</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability" key={capability.number}>
              <span className="capability-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.lead}</p>
              <ul>
                {capability.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="belief section" id="approach">
        <div className="shell belief-grid">
          <div className="belief-statement">
            <p className="eyebrow">OUR BELIEF</p>
            <h2>売上の前に、<br />目的を決める。</h2>
            <p>
              大きい事業が、豊かな事業とは限りません。どんな時間を生きたいかを先に決め、
              そのために必要な商品、売上、仕組みを選びます。
            </p>
            <blockquote>思想は守る。実務は動かす。</blockquote>
          </div>
          <ol className="process-list">
            {process.map(([title, body], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="experiments section shell" id="experiments">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">IN PROGRESS</p>
            <h2>現在、動かしていること。</h2>
          </div>
          <p>仮説を小さく形にし、現場の反応から事業を育てています。</p>
        </div>
        <div className="experiment-grid">
          {experiments.map((experiment, index) => (
            <article className="experiment" key={experiment.title}>
              <div className="experiment-meta">
                <span>{experiment.status}</span>
                <span>0{index + 1}</span>
              </div>
              <h3>{experiment.title}</h3>
              <p>{experiment.body}</p>
              <span className="experiment-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="sources section shell" aria-labelledby="sources-title">
        <div>
          <p className="eyebrow">FROM THE FIELD</p>
          <h2 id="sources-title" className="source-title">
            <span className="source-title-lead">考え方の</span>
            <span className="source-title-impact">源流を読む。</span>
          </h2>
        </div>
        <div className="source-links">
          <a href="https://shiganaicpo.substack.com/" target="_blank" rel="noreferrer">
            <span>経営・お金・人生設計</span><strong>しがない</strong><i>↗</i>
          </a>
          <a href="https://humstar1993.substack.com/" target="_blank" rel="noreferrer">
            <span>発信・販売・コミュニティ</span><strong>はむ</strong><i>↗</i>
          </a>
          <a href="https://mochitherapy.substack.com/" target="_blank" rel="noreferrer">
            <span>AI・試作・人とのつながり</span><strong>もちスラ</strong><i>↗</i>
          </a>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-inner">
          <p className="eyebrow">START A CONVERSATION</p>
          <h2>まだ商品が決まっていなくても、<br />大丈夫です。</h2>
          <p>今ある経験、制作物、発信の中から、最初の商品になる種を一緒に見つけます。</p>
          <span className="button button-disabled" aria-disabled="true">整理できていない話を相談する — COMING SOON</span>
        </div>
      </section>

      <footer className="footer shell">
        <div className="brand brand-footer">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span><strong>PROJECT</strong><small>事業名（仮）</small></span>
        </div>
        <p>考える。つくる。売る。事業を3人で前に進める。</p>
        <small>© 2026 PROJECT</small>
      </footer>
    </main>
  );
}
