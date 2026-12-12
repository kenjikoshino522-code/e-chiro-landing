import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaButton from "@/components/CtaButton";
import FadeIn from "@/components/FadeIn";
import BusinessContactForm from "@/components/business/BusinessContactForm";
import AfterInquirySteps from "@/components/business/AfterInquirySteps";
import SectionNav from "@/components/business/SectionNav";
import { SITE_URL } from "@/lib/constants";

const TITLE = "法人向け出張カイロプラクティック｜e-CHIRO";
const DESCRIPTION =
  "オフィスに出張するカイロプラクティック。米国D.C.（Doctor of Chiropractic）のDr.KENが、会議室の一角で社員の首・肩・腰のコンディションをケアします。初回1回無料トライアルあり。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/business` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/business`,
    siteName: "e-CHIRO",
    locale: "ja_JP",
    type: "website",
  },
};

const BADGES = ["ベッド持参・会議室の一角でOK", "複数企業と継続契約中"];

const CHECKLIST = [
  "夕方になると首や肩が重いという声がある",
  "腰が気になって、座る姿勢を何度も変えている",
  "忙しくて、身体のケアは後回しになりがち",
  "福利厚生で、社員に喜ばれる新しい施策を探している",
];

const BENEFITS = [
  {
    title: "出社するきっかけに",
    body: "「出社した日は施術が受けられる」ことを、オフィスに来る楽しみのひとつとして用意できます。",
  },
  {
    title: "採用・入社時の福利厚生として",
    body: "求人票や入社時のご案内で、会社の福利厚生のひとつとして紹介できます。",
  },
  {
    title: "社員が通う手間なく受けられる",
    body: "平日に整体やクリニックへ通う時間を取らなくても、オフィスの中で受けられます。",
  },
];

const PLAN_EXAMPLES = [
  "回転型で、希望者が順番に受ける",
  "じっくり型で、予約制にする",
  "社員向けセミナーと回転型を同じ日に組み合わせる",
  "社内イベント・大会の日だけスポットで呼ぶ",
];

const REASONS = [
  {
    title: "米国D.C.のDr.KENが担当",
    body: "米国で4年制・4200時間以上の教育を受け、D.C.（Doctor of Chiropractic）を取得したDr.KENが担当します。",
  },
  {
    title: "危険な兆候を見逃さない",
    body: "施術前に状態を伺い、危険な兆候（レッドフラッグ）が疑われる場合は施術を行わず、医療機関の受診をおすすめします。",
  },
  {
    title: "なぜその施術をするのかを説明",
    body: "感覚だけに頼らず、人体生物学（Human Biology）の知識をもとに、身体の状態と施術の理由を言葉でお伝えします。",
  },
  {
    title: "セルフケアを持ち帰れる",
    body: "施術だけで終わらせず、デスクでできるストレッチや姿勢、水分補給など、日常で続けられるケアを必ずお伝えします。",
  },
  {
    title: "ゲーム・IT業界の働き方を知っている",
    body: "元プロゲーマーとして、長時間座り続ける身体の負担を自ら経験しています。",
  },
  {
    title: "英語にも対応",
    body: "英語での施術・説明にも対応しています。海外出身の社員がいるチームでもご利用いただけます。",
  },
];

const FLOW = [
  { title: "お問い合わせ", body: "下のフォームから、会社名・人数・ご相談内容をお送りください。" },
  { title: "ヒアリング", body: "人数・頻度・時間・場所・スペースを伺います。" },
  { title: "初回トライアル（1回無料）", body: "実際にオフィスへ伺い、施術を体験していただきます。" },
  { title: "定期契約", body: "内容とお見積りにご納得いただけたら、定期プランを開始します。" },
];

const FAQ = [
  {
    q: "準備するものはありますか？",
    a: "会議室の一角など、施術ベッド1台を置けるスペースをご用意ください。ベッドと備品はこちらで持参します。",
  },
  {
    q: "何人から、どのくらいの頻度で頼めますか？",
    a: "人数・頻度・時間はヒアリングでご相談のうえ決めます。まずはお気軽にお問い合わせください。",
  },
  {
    q: "料金はいくらですか？",
    a: "人数・頻度・時間に合わせてお見積りします。初回1回は無料でお試しいただけます。",
  },
  { q: "どこまで来てもらえますか？", a: "オフィスの場所を伺ったうえで、ヒアリングでご相談します。" },
  {
    q: "体調に不安がある社員も受けられますか？",
    a: "施術前に状態を伺います。危険な兆候が疑われる場合は施術を行わず、医療機関の受診をおすすめします。",
  },
  { q: "英語で対応してもらえますか？", a: "はい、英語での施術・説明にも対応しています。" },
];

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center justify-center gap-2 font-heading text-sm font-bold tracking-widest ${
        light ? "text-brand-yellow" : "text-brand-blue"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-5 ${light ? "bg-white/40" : "bg-brand-blue"}`} />
      {children}
    </p>
  );
}

function SectionTitle({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`mt-2 text-center font-heading text-3xl font-extrabold tracking-tight [text-wrap:pretty] sm:text-4xl ${
        light ? "text-white" : "text-neutral-900"
      }`}
    >
      {children}
    </h2>
  );
}

export default function BusinessPage() {
  return (
    <>
      <Header />
      <main>
        {/* 1. ファーストビュー */}
        <section id="top" className="scroll-mt-24 bg-brand-blue px-4 pb-20 pt-32 text-white sm:px-6 sm:pb-28 sm:pt-40">
          <div className="mx-auto max-w-4xl text-center">
            <FadeIn variant="scale">
              <SectionLabel light>FOR TEAMS &amp; COMPANIES</SectionLabel>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-tight [text-wrap:balance] sm:text-6xl">
                長時間座るチームの、
                <br />
                首・肩・腰に。
              </h1>
              <p className="mt-6 inline-block rounded-full bg-brand-yellow px-6 py-2 font-heading text-lg font-extrabold text-brand-blue sm:text-xl">
                初回1回無料でお試しいただけます
              </p>
            </FadeIn>
            <FadeIn variant="fade" delay={150}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                オフィスに出張するカイロプラクティック。米国D.C.（Doctor of Chiropractic）のDr.KENが、会議室の一角で社員一人ひとりの身体をケアします。
              </p>
              <ul className="mt-8 flex flex-wrap justify-center gap-2">
                {BADGES.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/40 px-4 py-1.5 text-xs font-bold text-white sm:text-sm"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex justify-center">
                <CtaButton
                  href="#contact"
                  variant="yellow"
                  external={false}
                  className="rounded-full px-10 py-4 text-base font-extrabold shadow-lg"
                >
                  無料で相談する
                </CtaButton>
              </div>
              <AfterInquirySteps light className="mx-auto mt-6 max-w-2xl" />
            </FadeIn>
          </div>
        </section>

        {/* 2. 課題提起 */}
        <section id="issue" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <FadeIn variant="scale">
              <SectionLabel>ISSUE</SectionLabel>
              <SectionTitle>その肩こり、「いつものこと」になっていませんか。</SectionTitle>
            </FadeIn>
            <FadeIn variant="fade" delay={150}>
              <p className="mt-8 text-base leading-relaxed text-neutral-700">
                長時間のPC作業、続くミーティング、締め切り前の集中。座りっぱなしの働き方は、首・肩・腰に負担をためやすいと言われています。
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                身体の負担は、本人も周りも気づきにくいもの。気になっていても、平日に整体やクリニックへ通う時間はなかなか取れません。
              </p>
              <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
                <p className="text-sm font-bold text-neutral-900">社内でこんな声はありませんか？</p>
                <ul className="mt-4 space-y-3">
                  {CHECKLIST.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-800">
                      <span aria-hidden="true" className="font-bold text-brand-blue">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-8 text-base font-bold leading-relaxed text-neutral-900">
                e-CHIROは、オフィスに出向いて一人ひとりの身体の状態を確認し、日常で続けられるセルフケアまでお伝えします。
              </p>
            </FadeIn>
          </div>
        </section>

        {/* 3. サービス内容 */}
        <section id="service" className="scroll-mt-24 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <FadeIn variant="scale">
              <SectionLabel>SERVICE</SectionLabel>
              <SectionTitle>オフィスで受けられる、3つのサービス</SectionTitle>
            </FadeIn>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <FadeIn variant="fade" className="h-full">
                <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                  <p className="font-heading text-sm font-bold text-brand-blue">01</p>
                  <h3 className="mt-2 text-xl font-extrabold text-neutral-900">オフィス出張施術</h3>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                    会議室の一角に施術ベッドを持ち込み、社員一人ひとりに施術します。身体の動きやバランス、デスクワーク中の姿勢を確認したうえで、状態に合わせた施術と、日常で取り入れられるセルフケアをお伝えします。
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-800">
                    <li>
                      <span className="font-bold">回転型</span>：希望者が順番に受けられる、短めの枠
                    </li>
                    <li>
                      <span className="font-bold">じっくり型</span>：一人ずつ時間をかけて受けられる、予約制の枠
                    </li>
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-neutral-500">
                    時間・人数はヒアリングでご相談のうえ決めます。ベッド・備品は持参します。会議室の一角など、ベッド1台を置けるスペースがあれば対応できます。
                  </p>
                </article>
              </FadeIn>
              <FadeIn variant="fade" delay={100} className="h-full">
                <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                  <p className="font-heading text-sm font-bold text-brand-blue">02</p>
                  <h3 className="mt-2 text-xl font-extrabold text-neutral-900">社員向けセミナー</h3>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                    長時間のデスクワークと身体の負担について、デスクで取り入れられるセルフケア（首・背中のストレッチ、姿勢、こまめに立つ習慣など）を一緒に体験しながらお伝えします。人数・時間・内容はご相談ください。
                  </p>
                </article>
              </FadeIn>
              <FadeIn variant="fade" delay={200} className="h-full">
                <article className="h-full rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                  <p className="font-heading text-sm font-bold text-brand-blue">03</p>
                  <h3 className="mt-2 text-xl font-extrabold text-neutral-900">イベント・大会への出張</h3>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                    社内イベントやゲーム大会などに出張し、参加者・スタッフのケアを行います。
                  </p>
                </article>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 3.5 導入のメリット */}
        <section id="benefit" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <FadeIn variant="scale">
              <SectionLabel>BENEFIT</SectionLabel>
              <SectionTitle>会社にとっての導入メリット</SectionTitle>
            </FadeIn>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {BENEFITS.map((benefit, i) => (
                <li key={benefit.title}>
                  <FadeIn variant="fade" delay={i * 100} className="h-full">
                    <div className="h-full rounded-2xl border border-neutral-200 p-6 sm:p-8">
                      <h3 className="text-lg font-extrabold text-neutral-900">{benefit.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-700">{benefit.body}</p>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. 料金 */}
        <section id="price" className="scroll-mt-24 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <FadeIn variant="scale">
              <SectionLabel>PRICE</SectionLabel>
              <SectionTitle>料金</SectionTitle>
            </FadeIn>
            <FadeIn variant="fade" delay={150}>
              <p className="mt-8 text-center text-base leading-relaxed text-neutral-700">
                人数・頻度・時間に合わせてプランを組むため、料金はお見積りとなります。まずはお気軽にご相談ください。
              </p>
              <div className="mt-8 rounded-2xl border-2 border-brand-blue bg-brand-blue/5 p-6 text-center sm:p-8">
                <p className="text-2xl font-extrabold text-brand-blue sm:text-3xl">初回1回無料トライアル</p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  人数・時間・場所は、ヒアリングでご相談のうえ決めます。
                </p>
              </div>
              <div className="mt-10">
                <p className="text-sm font-bold text-neutral-900">導入プランの組み方（例）</p>
                <ul className="mt-4 space-y-3">
                  {PLAN_EXAMPLES.map((example, i) => (
                    <li key={example} className="flex gap-3 text-sm leading-relaxed text-neutral-800">
                      <span className="font-heading font-bold text-brand-blue">例{i + 1}</span>
                      {example}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-neutral-500">
                  ※上記はプランの組み方の例で、実際の導入事例ではありません。頻度は、ヒアリングでご相談のうえ決めます。
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 5. 実績 */}
        <section id="clients" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn variant="scale">
              <SectionLabel>CLIENTS</SectionLabel>
              <SectionTitle>継続してご利用いただいている企業</SectionTitle>
            </FadeIn>
            <FadeIn variant="fade" delay={150}>
              <p className="mt-8 text-lg font-bold leading-relaxed text-neutral-900">複数の企業と継続契約中です。</p>
            </FadeIn>
          </div>
        </section>

        {/* 6. 選ばれる理由 */}
        <section id="reason" className="scroll-mt-24 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <FadeIn variant="scale">
              <SectionLabel>WHY e-CHIRO</SectionLabel>
              <SectionTitle>e-CHIROが選ばれる理由</SectionTitle>
            </FadeIn>
            <ol className="mt-12 grid gap-6 md:grid-cols-2">
              {REASONS.map((reason, i) => (
                <li key={reason.title}>
                  <FadeIn variant="fade" delay={(i % 2) * 100} className="h-full">
                  <div className="flex h-full gap-4 rounded-2xl border border-neutral-200 bg-white p-6">
                    <span className="font-heading text-2xl font-extrabold text-brand-blue">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-neutral-900">{reason.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-700">{reason.body}</p>
                    </div>
                  </div>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. 導入の流れ */}
        <section id="flow" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <FadeIn variant="scale">
              <SectionLabel>FLOW</SectionLabel>
              <SectionTitle>導入までの流れ</SectionTitle>
            </FadeIn>
            <ol className="mt-12 space-y-4">
              {FLOW.map((step, i) => (
                <li key={step.title}>
                  <FadeIn variant="fade" delay={i * 80}>
                  <div className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-6">
                    <span className="font-heading text-2xl font-extrabold text-brand-blue">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-neutral-900">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-700">{step.body}</p>
                    </div>
                  </div>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="scroll-mt-24 bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <FadeIn variant="scale">
              <SectionLabel>FAQ</SectionLabel>
              <SectionTitle>よくある質問</SectionTitle>
            </FadeIn>
            <div className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold text-neutral-900">
                    <span>Q. {item.q}</span>
                    <span aria-hidden="true" className="text-brand-blue transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">A. {item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CTA・問い合わせフォーム */}
        <BusinessContactForm />
      </main>
      <SectionNav />
      <Footer />
    </>
  );
}
