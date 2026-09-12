import CtaButton from "@/components/CtaButton";
import FadeIn from "@/components/FadeIn";
import { LINE_URL } from "@/lib/constants";

export default function BookingCta() {
  return (
    <section className="bg-brand-blue px-4 py-16 text-center text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-xl">
        <FadeIn variant="scale">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            相談からでも、予約からでも。
          </h2>
        </FadeIn>
        <FadeIn variant="fade" delay={150}>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            メニュー選びや出張先のご相談はLINEへ。
            <br />
            希望が決まっている方は、現行サイトのフォームをご利用ください。
          </p>
        </FadeIn>
        <FadeIn variant="fade" delay={250}>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaButton
              href={LINE_URL}
              variant="yellow"
              className="w-full max-w-xs rounded-full px-8 py-4 text-center text-sm font-extrabold shadow-lg sm:text-base"
            >
              LINEで相談・予約する ↗
            </CtaButton>
            <CtaButton
              href="/#reserve"
              variant="white-outline"
              external={false}
              className="w-full max-w-xs rounded-full px-8 py-4 text-center text-sm font-bold sm:text-base"
            >
              予約フォームへ ↗
            </CtaButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
