import Link from "next/link";
import CtaButton from "@/components/CtaButton";
import FadeIn from "@/components/FadeIn";
import { NOTE_URL } from "@/lib/constants";

export default function CorporatePlan() {
  return (
    <section id="corporate" className="bg-brand-blue px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <FadeIn variant="scale">
          <p className="flex items-center justify-center gap-2 font-heading text-sm font-bold tracking-widest text-brand-yellow">
            <span aria-hidden="true" className="h-px w-5 bg-white/40" />
            FOR COMPANIES
          </p>
          <FadeIn variant="mask" delay={100}>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight [text-wrap:pretty] sm:text-4xl">
              長時間座って働く社員のための、
              <span className="whitespace-nowrap">出張カイロプラクティック</span>
            </h2>
          </FadeIn>
        </FadeIn>

        <FadeIn variant="fade" delay={150}>
          <div className="mx-auto mt-8 max-w-2xl space-y-4 text-left text-base leading-relaxed text-white/90">
            <p>
              e-CHIROが向き合ってきたのは、長時間座り続けるゲーマーの体です。
              Dr.KEN自身も、プロゲーマーとして1日10時間以上座り続けていた時期に、首や腰の痛みで集中できない辛さを経験しました。
            </p>
            <p>
              デスクワーク中心の社員の方にも、同じ「座りっぱなし」の負担があります。
              オフィスに出張し、長時間の座り姿勢に合わせた施術で社員の皆さんのコンディションをサポートします。
              複数の企業様と継続契約中です。
            </p>
          </div>
          <ul className="mx-auto mt-6 max-w-2xl space-y-2 text-left text-sm leading-relaxed text-white/90">
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-brand-yellow">✓</span>
              オフィスでの社員向け定期コンディショニング
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-brand-yellow">✓</span>
              座り姿勢とセルフケアの社員向けセミナー
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-brand-yellow">✓</span>
              社内イベント・大会への出張対応
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-brand-yellow">✓</span>
              人数・頻度・ご要望に合わせてプランをご相談（初回1回は無料でお試しいただけます）
            </li>
          </ul>
        </FadeIn>

        <div className="mt-10 flex justify-center">
          <CtaButton
            href="/business"
            variant="yellow"
            external={false}
            className="rounded-full px-8 py-4 text-base font-extrabold shadow-lg"
          >
            法人向けプランの詳細を見る
          </CtaButton>
        </div>

        <Link
          href={NOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-14 flex flex-col gap-3 rounded-2xl bg-white p-6 text-left shadow-lg transition hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-xs font-bold tracking-widest text-brand-blue">COLUMN</p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-neutral-900">
              福利厚生としてのマッサージ導入、何がどう変わる？生産性・エンゲージメント向上の実例を解説
            </p>
          </div>
          <span className="whitespace-nowrap text-sm font-bold text-brand-blue">note記事を読む →</span>
        </Link>
      </div>
    </section>
  );
}
