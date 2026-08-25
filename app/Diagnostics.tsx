"use client";

import { useMemo, useState } from "react";

type Mode = "ideal" | "blocker";
type ResultKey =
  | "digital"
  | "template"
  | "lesson"
  | "consult"
  | "community"
  | "creation"
  | "product"
  | "audience"
  | "route"
  | "growth";

type Option = {
  label: string;
  scores: Partial<Record<ResultKey, number>>;
};

type Question = {
  title: string;
  hint: string;
  options: Option[];
};

const idealQuestions: Question[] = [
  {
    title: "どんな形なら、無理なく続けられそうですか？",
    hint: "今できるかではなく、やってみたい感覚で選んでください。",
    options: [
      { label: "一度作ったものを、繰り返し届けたい", scores: { digital: 2, template: 2 } },
      { label: "少人数に教えながら、一緒に進みたい", scores: { lesson: 2, community: 1 } },
      { label: "一人ひとりの話を聞いて整理したい", scores: { consult: 2 } },
      { label: "人が集まる場所を、ゆっくり育てたい", scores: { community: 2, lesson: 1 } },
    ],
  },
  {
    title: "普段、人から頼まれやすいことは？",
    hint: "小さなことでも、あなたの商品になる種です。",
    options: [
      { label: "情報を分かりやすくまとめること", scores: { digital: 2, lesson: 1 } },
      { label: "画像・文章・資料などを作ること", scores: { template: 2, digital: 1 } },
      { label: "相談を聞き、考えを整理すること", scores: { consult: 2 } },
      { label: "人をつないだり、場を整えること", scores: { community: 2 } },
    ],
  },
  {
    title: "人との関わり方は、どれが心地よいですか？",
    hint: "顔出しやライブ配信を前提にしなくても大丈夫です。",
    options: [
      { label: "自分のペースで作り、必要な人に届けたい", scores: { digital: 2, template: 2 } },
      { label: "決まった時間に、少人数と関わりたい", scores: { lesson: 2, consult: 1 } },
      { label: "一対一で、深く関わりたい", scores: { consult: 2 } },
      { label: "継続的なつながりを育てたい", scores: { community: 2 } },
    ],
  },
  {
    title: "最初の商品に使える時間は？",
    hint: "完成度より、生活に無理のないサイズを選びます。",
    options: [
      { label: "週に1〜3時間くらい", scores: { template: 2, digital: 1 } },
      { label: "週に4〜7時間くらい", scores: { digital: 2, lesson: 1 } },
      { label: "人と話す時間なら作れそう", scores: { consult: 2 } },
      { label: "少しずつでも長く続けたい", scores: { community: 2 } },
    ],
  },
  {
    title: "最初に得たい手応えは？",
    hint: "売上だけでなく、続けたいと思える感覚も大切です。",
    options: [
      { label: "自分の知識が、初めて売れること", scores: { digital: 2 } },
      { label: "作ったものが、誰かの時間を助けること", scores: { template: 2 } },
      { label: "目の前の人の変化に立ち会うこと", scores: { consult: 2, lesson: 1 } },
      { label: "同じ関心を持つ人が集まること", scores: { community: 2 } },
    ],
  },
];

const blockerQuestions: Question[] = [
  {
    title: "今、いちばん近い状態は？",
    hint: "できていないことではなく、今あるものから選びます。",
    options: [
      { label: "AIで画像や文章を作れる", scores: { creation: 2 } },
      { label: "経験や知識はあるが、商品になっていない", scores: { product: 2 } },
      { label: "SNSで発信を続けている", scores: { audience: 2 } },
      { label: "商品や販売ページはすでにある", scores: { route: 2 } },
      { label: "一度は売れたことがある", scores: { growth: 2 } },
    ],
  },
  {
    title: "いちばん困っているのは？",
    hint: "今すぐ解消したい詰まりを選んでください。",
    options: [
      { label: "何を作れば買ってもらえるか分からない", scores: { creation: 3 } },
      { label: "内容・価格・提供方法を決められない", scores: { product: 3 } },
      { label: "投稿から商品へ、どうつなぐか分からない", scores: { audience: 3 } },
      { label: "見てもらえても、購入まで進まない", scores: { route: 3 } },
      { label: "単発で終わり、継続的に売れない", scores: { growth: 3 } },
    ],
  },
  {
    title: "すでに決まっているものは？",
    hint: "複数あっても、いちばん形になっているものを選びます。",
    options: [
      { label: "作れるものだけ決まっている", scores: { creation: 2 } },
      { label: "届けたい相手やテーマは決まっている", scores: { product: 2 } },
      { label: "発信テーマと読者が見えている", scores: { audience: 2 } },
      { label: "商品・価格・販売場所が決まっている", scores: { route: 2 } },
      { label: "購入者の声や販売データがある", scores: { growth: 2 } },
    ],
  },
  {
    title: "次にできたらうれしいことは？",
    hint: "一番近いゴールを選ぶと、必要な出口が見えてきます。",
    options: [
      { label: "最初の商品テーマをひとつ決めたい", scores: { creation: 2 } },
      { label: "販売できる商品を完成させたい", scores: { product: 2 } },
      { label: "発信から相談や購入を生みたい", scores: { audience: 2 } },
      { label: "販売ページから最初の一件を作りたい", scores: { route: 2 } },
      { label: "売れた商品を、安定して育てたい", scores: { growth: 2 } },
    ],
  },
];

const results: Record<ResultKey, { label: string; title: string; body: string; next: string; tags: string[] }> = {
  digital: {
    label: "理想の事業タイプ",
    title: "デジタル商品型",
    body: "知識や経験を一度整理し、自分のペースで繰り返し届ける形が向いています。",
    next: "まずは、ひとつの悩みを解決する小さなガイドやワークブックから試しましょう。",
    tags: ["PDF・ガイド", "ミニ教材", "音声・動画コンテンツ"],
  },
  template: {
    label: "理想の事業タイプ",
    title: "素材・テンプレート型",
    body: "あなたの制作力を、誰かの時間を短くする商品へ変える形が向いています。",
    next: "よく作る画像・文章・資料から、繰り返し使える型をひとつ選びましょう。",
    tags: ["Canva素材", "AIプロンプト", "業務テンプレート"],
  },
  lesson: {
    label: "理想の事業タイプ",
    title: "小さな講座型",
    body: "一方的に教えるより、少人数の変化を見ながら進める商品が向いています。",
    next: "60〜90分でひとつの変化を作る、単発のミニ講座から始めましょう。",
    tags: ["少人数講座", "ワークショップ", "短期プログラム"],
  },
  consult: {
    label: "理想の事業タイプ",
    title: "診断・相談サービス型",
    body: "話を聞き、考えを整理する力そのものを価値として届ける形が向いています。",
    next: "相談前と相談後で何が決まるのかを、ひとつのメニューとして言葉にしましょう。",
    tags: ["個別相談", "診断サービス", "伴走サポート"],
  },
  community: {
    label: "理想の事業タイプ",
    title: "コミュニティ型",
    body: "共通の関心を持つ人が、安心して続けられる場を育てる形が向いています。",
    next: "まずは3〜5人で、テーマをひとつに絞った小さな実験を始めましょう。",
    tags: ["継続コミュニティ", "実践会", "会員コンテンツ"],
  },
  creation: {
    label: "現在地",
    title: "生成物迷子タイプ",
    body: "作る力は十分あります。今必要なのは、誰が何のために買うのかを先に決めることです。",
    next: "制作を増やす前に、買う人・困りごと・使う場面をひとつずつ決めましょう。",
    tags: ["顧客を決める", "困りごとを選ぶ", "商品テーマを絞る"],
  },
  product: {
    label: "現在地",
    title: "商品未設計タイプ",
    body: "経験や知識には価値がありますが、まだ買いやすい形に整理されていません。",
    next: "内容・価格・提供方法を小さく決め、最初の試作品にしましょう。",
    tags: ["内容を整理", "価格を決める", "提供形式を選ぶ"],
  },
  audience: {
    label: "現在地",
    title: "発信出口迷子タイプ",
    body: "発信する力はすでにあります。投稿の先に、自然に選べる商品への入口が必要です。",
    next: "反応の多いテーマをひとつ選び、相談または小さな商品につなげましょう。",
    tags: ["反応を棚卸し", "入口商品を作る", "CTAをつなぐ"],
  },
  route: {
    label: "現在地",
    title: "販売導線未接続タイプ",
    body: "商品はあります。知る・興味を持つ・購入する流れのどこかが分断されています。",
    next: "SNS、説明ページ、販売ページをひとつの順番として見直しましょう。",
    tags: ["導線を可視化", "説明を整える", "購入まで短くする"],
  },
  growth: {
    label: "現在地",
    title: "改善停滞タイプ",
    body: "最初の販売はできています。お客様の反応を、次に売れる仕組みへ変える段階です。",
    next: "購入理由とつまずきを集め、商品・価格・案内方法をひとつずつ改善しましょう。",
    tags: ["購入理由を知る", "改善点を選ぶ", "継続導線を作る"],
  },
};

const keysByMode: Record<Mode, ResultKey[]> = {
  ideal: ["digital", "template", "lesson", "consult", "community"],
  blocker: ["creation", "product", "audience", "route", "growth"],
};

export default function Diagnostics() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Partial<Record<ResultKey, number>>>({});
  const [resultKey, setResultKey] = useState<ResultKey | null>(null);

  const questions = mode === "ideal" ? idealQuestions : blockerQuestions;
  const question = mode ? questions[step] : null;
  const progress = mode ? Math.round(((step + 1) / questions.length) * 100) : 0;
  const result = resultKey ? results[resultKey] : null;

  const modeTitle = useMemo(() => mode === "ideal" ? "小さな事業タイプ診断" : "事業の出口チェッカー", [mode]);

  function start(nextMode: Mode) {
    setMode(nextMode);
    setStep(0);
    setScores({});
    setResultKey(null);
  }

  function choose(option: Option) {
    if (!mode) return;
    const nextScores = { ...scores };
    Object.entries(option.scores).forEach(([key, value]) => {
      const result = key as ResultKey;
      nextScores[result] = (nextScores[result] ?? 0) + (value ?? 0);
    });
    if (step < questions.length - 1) {
      setScores(nextScores);
      setStep(step + 1);
      return;
    }
    const winner = keysByMode[mode].reduce((best, key) =>
      (nextScores[key] ?? 0) > (nextScores[best] ?? 0) ? key : best,
    );
    setScores(nextScores);
    setResultKey(winner);
  }

  function reset() {
    setMode(null);
    setStep(0);
    setScores({});
    setResultKey(null);
  }

  return (
    <section className="diagnostics section" id="diagnostics">
      <div className="shell">
        <div className="section-heading diagnostic-heading">
          <p className="eyebrow">FIND YOUR NEXT STEP</p>
          <h2>あなたは、どちらから考えたいですか？</h2>
          <p>正解を当てる診断ではありません。今あるものから、次に進むための出口を一緒に見つけます。</p>
        </div>

        {!mode && (
          <div className="diagnostic-entrances">
            <button type="button" className="diagnostic-entrance diagnostic-entrance-ideal" onClick={() => start("ideal")}>
              <span className="diagnostic-index">01 / IDEAL</span>
              <span className="diagnostic-orb" aria-hidden="true">理</span>
              <strong>理想から探す</strong>
              <span>自分に合う商品と、無理なく続けられる働き方を知りたい。</span>
              <i aria-hidden="true">↗</i>
            </button>
            <button type="button" className="diagnostic-entrance diagnostic-entrance-blocker" onClick={() => start("blocker")}>
              <span className="diagnostic-index">02 / BLOCKER</span>
              <span className="diagnostic-orb" aria-hidden="true">今</span>
              <strong>困りごとから探す</strong>
              <span>今どこで止まっているのか、何を整えればよいか知りたい。</span>
              <i aria-hidden="true">↗</i>
            </button>
          </div>
        )}

        {mode && question && !result && (
          <div className="diagnostic-panel" aria-live="polite">
            <div className="diagnostic-panel-top">
              <button type="button" className="diagnostic-back" onClick={reset}>← 入口を選び直す</button>
              <span>{modeTitle}</span>
              <span>{String(step + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}</span>
            </div>
            <div className="diagnostic-progress" role="progressbar" aria-label="診断の進捗" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="diagnostic-question">
              <p>{question.hint}</p>
              <h3>{question.title}</h3>
              <div className="diagnostic-options">
                {question.options.map((option, index) => (
                  <button type="button" key={option.label} onClick={() => choose(option)}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{option.label}</strong>
                    <i aria-hidden="true">→</i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {result && (
          <div className="diagnostic-result" aria-live="polite">
            <div className="result-glow" aria-hidden="true" />
            <p className="result-label">YOUR RESULT — {result.label}</p>
            <h3>{result.title}</h3>
            <p className="result-body">{result.body}</p>
            <div className="result-next">
              <span>NEXT STEP</span>
              <strong>{result.next}</strong>
            </div>
            <ul>
              {result.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <div className="result-actions">
              <a className="button button-primary" href="#contact">この結果について相談する <span aria-hidden="true">↗</span></a>
              <button type="button" className="button button-secondary" onClick={reset}>もう一度診断する</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
