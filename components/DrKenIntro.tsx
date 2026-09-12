import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function DrKenIntro() {
  return (
    <section className="bg-neutral-50 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <FadeIn variant="scale">
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-brand-blue shadow-lg sm:h-28 sm:w-28">
            <Image
              src="/images/dr-ken-headshot.jpg"
              alt="Dr.KEN"
              width={224}
              height={224}
              className="h-full w-full object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn variant="mask" delay={120}>
          <h2 className="mt-6 font-heading text-2xl font-extrabold leading-snug tracking-tight text-neutral-900 sm:text-3xl">
            元プロゲーマー・米国D.C.
            <br />
            Dr.KENが担当します。
          </h2>
        </FadeIn>

        <FadeIn variant="fade" delay={200}>
          <p className="mt-5 text-sm leading-relaxed text-neutral-700 sm:text-base">
            長時間のプレイによる身体の悩みを、自ら経験。
            <br />
            米国でカイロプラクティックを学び、プレイヤーを支える道へ。
          </p>

          <Link
            href="/#about"
            className="mt-6 inline-flex min-h-11 items-center py-2 text-sm font-bold text-brand-blue underline underline-offset-4"
          >
            施術者の経歴・ケアへの想いを見る ↓
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
