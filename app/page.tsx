import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TickerBanner from "@/components/TickerBanner";
import WhatIsEChiro from "@/components/WhatIsEChiro";
import ChiroVsSeitai from "@/components/ChiroVsSeitai";
import DrKenIntro from "@/components/DrKenIntro";
import TrustedBy from "@/components/TrustedBy";
import ServiceMenu from "@/components/ServiceMenu";
import ReservationFlow from "@/components/ReservationFlow";
import BookingCta from "@/components/BookingCta";
import ReservationForm from "@/components/ReservationForm";
import PaymentMethod from "@/components/PaymentMethod";
import BuiltForGamers from "@/components/BuiltForGamers";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Voice from "@/components/Voice";
import CorporatePlan from "@/components/CorporatePlan";
import LogoConcept from "@/components/LogoConcept";
import PageLinkBanner from "@/components/PageLinkBanner";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TickerBanner />
        <WhatIsEChiro />
        <ChiroVsSeitai />
        <DrKenIntro />
        <TrustedBy />
        <ServiceMenu />
        <ReservationFlow />
        <BookingCta />
        <ReservationForm />
        <PaymentMethod />
        <BuiltForGamers />
        <About />
        <WhyUs />
        <Voice />
        <CorporatePlan />
        <LogoConcept />
        <PageLinkBanner
          eyebrow="COMIC"
          title="漫画でもっと知るe-CHIRO"
          description="e-CHIROのサービスやDr.KENのことを、漫画でわかりやすく紹介しています。"
          href="/manga"
          buttonLabel="漫画を見る →"
          imageSrc="/images/manga/banner-character.png"
          imageAlt="Dr.KENの漫画イラスト"
        />
        <PageLinkBanner
          eyebrow="MERCHANDISE"
          title="e-CHIROオリジナルグッズ"
          description="刺繍ロゴ入りのオリジナルTシャツも販売中です。"
          href="/tshirts"
          buttonLabel="グッズを見る →"
          imageSrc="/images/tshirts/banner-thumbnail.jpg"
          imageAlt="e-CHIRO オリジナルTシャツ"
        />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
