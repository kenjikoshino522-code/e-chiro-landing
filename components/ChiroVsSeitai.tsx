import CtaButton from "@/components/CtaButton";
import FadeIn from "@/components/FadeIn";
import { LINE_URL } from "@/lib/constants";

const CARD_VARIANTS = ["slide-left", "slide-up", "slide-right"] as const;

const POINTS = [
  {
    title: "何を確認する？",
    body: "e-CHIROでは、気になる部位に加え、身体の動きやバランス、プレイ・PC作業中の姿勢を確認します。",
  },
  {
    title: "誰が担当する？",
    body: "米国でカイロプラクティックを学んだDr.KENが担当。元プロゲーマーとしての経験も踏まえ、身体の悩みを伺います。",
  },
  {
    title: "どんなケアを受けられる？",
    body: "状態に合わせた施術に加え、日常で取り入れられるストレッチや姿勢などのセルフケアをご案内します。",
  },
];

export default function ChiroVsSeitai() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn variant="scale">
          <p className="flex items-center justify-center gap-2 font-heading text-sm font-bold tracking-widest text-brand-blue">
            <span aria-hidden="true" className="h-px w-5 bg-brand-blue" />
            CHIROPRACTIC vs SEITAI
          </p>
          <FadeIn variant="mask" delay={100}>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              整体やマッサージと、何が違うの？
            </h2>
          </FadeIn>
        </FadeIn>
        <FadeIn variant="fade" delay={150}>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-600">
            名前だけでは、施術の内容や担当者の学び方までは分かりません。
            選ぶときは「何を確認するか」「誰が担当するか」「どんなケアを受けられるか」がポイントです。
          </p>
        </FadeIn>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-3">
        {POINTS.map((point, i) => (
          <FadeIn key={point.title} variant={CARD_VARIANTS[i]} delay={i * 120}>
            <div className="h-full rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="font-heading text-2xl font-black text-brand-blue">{`0${i + 1}`}</span>
              <h3 className="mt-3 font-heading text-base font-bold leading-snug text-neutral-900">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{point.body}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn variant="fade" delay={200}>
        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-neutral-400">
          ※施術内容は施設や担当者によって異なります。気になることは、予約前にご相談ください。
        </p>
        <div className="mt-6 flex justify-center">
          <CtaButton
            href={LINE_URL}
            variant="outline"
            className="rounded-full px-6 py-3 text-sm font-bold"
          >
            自分に合うケアか、LINEで相談する ↗
          </CtaButton>
        </div>
      </FadeIn>
    </section>
  );
}
