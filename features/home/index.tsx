import { Suspense } from "react";
import CampaignSlider from "./sections/CampaignSlider";
import HeroSection from "./sections/HeroSection";
import PartnerLogos from "./sections/PartnerLogos";
import HowItWorks from "./sections/HowItWorks";
import WhySubscribe from "./sections/WhySubscribe";
import GymsSection from "./sections/GymsSection";
import SubscriptionSectionServer from "./sections/SubscriptionSectionServer";
import PaymentBanner from "./sections/PaymentBanner";
import AppSection from "./sections/AppSection";
import EcosystemSection from "./sections/EcosystemSection";
import FitStoreSection from "./sections/FitStoreSection";
import BmiPreviewSection from "./sections/BmiPreviewSection";
import Reveal from "./components/Reveal";

// Checked on the server for each render, so the slide disappears when the campaign ends.
const isHemreylikActive = () =>
  Date.now() <= Date.parse("2026-12-31T23:59:59+04:00");

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 bg-page pb-12 text-ink md:gap-16 md:pb-20 overflow-x-clip">
      <div>
        {/* The header floats over the hero, so the hero must stay first. */}
        <HeroSection />
        <CampaignSlider showHemreylik={isHemreylikActive()} />
        <Suspense fallback={null}>
          <PartnerLogos />
        </Suspense>
        <HowItWorks />
      </div>
      <WhySubscribe />
      <Reveal variant="tilt">
        <GymsSection />
      </Reveal>
      <Reveal variant="tilt">
        <Suspense fallback={null}>
          <SubscriptionSectionServer />
        </Suspense>
      </Reveal>
      <Reveal variant="blur">
        <PaymentBanner />
      </Reveal>
      <Reveal variant="right">
        <AppSection />
      </Reveal>
      <Reveal variant="left">
        <EcosystemSection />
      </Reveal>
      <Reveal variant="scale">
        <FitStoreSection />
      </Reveal>
      <Reveal variant="blur">
        <BmiPreviewSection />
      </Reveal>
    </div>
  );
}
