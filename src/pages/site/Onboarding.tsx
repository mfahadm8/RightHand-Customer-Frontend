import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { FeaturesHeroAnimation } from "@/components/ci/hero-animation/FeaturesHeroAnimation";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { SetupSection } from "@/components/ci/sections/SetupSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { BuyerMatchVisual } from "@/components/ci/visuals/BuyerMatchVisual";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { FeatureTilesVisual } from "@/components/ci/visuals/FeatureTilesVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { OnboardingPhoneVisual } from "@/components/ci/visuals/OnboardingPhoneVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { onboardingFaq } from "@/content/site/v2/faq";
import type { PricingContent } from "@/content/site/v2/types";
import { homeContent } from "@/content/site/v2/home";
import { onboardingContent as c } from "@/content/site/v2/onboarding";

/**
 * Step panel visuals, index-aligned with onboarding.ts steps, one per step and none repeating the hero phone:
 * what RightHand does (1), your same WhatsApp Business inbox once connected (2, inbox frame at 1.5s), replies in
 * your tone after it learns your chats (3, journey reply frame), confirming stock from the hot list (4), your reply delay (5, inbox
 * frame "Waiting 6 minutes for you first"), the first handoff of your first week (6).
 */
const STEP_VISUALS = [
  <FeatureTilesVisual key="s1" />,
  <FeaturesHeroAnimation key="s2" seek={1.5} />,
  <RightHandHeroAnimation key="s3" seek={12} />,
  <DemandBarsVisual key="s4" />,
  <FeaturesHeroAnimation key="s5" seek={2.5} />,
  <HandoffCardVisual key="s6" />,
];

/** Home pricing, with the band CTA attributed to this page (prefill and analytics context "onboarding"). */
const pricing: PricingContent = {
  ...homeContent.pricing,
  band: { ...homeContent.pricing.band, cta: { label: homeContent.hero.cta.label, context: "onboarding" } },
};

/**
 * /onboarding, built from the Calls Insight inner page shell (dark hero, as on /how-it-works), CtaTrial bullets,
 * step list and CTAActivate. The hero detail line is the plain-text risk reducer under the one CTA.
 * Calls Insight stock photos are replaced by RightHand visuals: the setup block shows the one-tap stock check,
 * "What stays the same" shows your inbox with the saved contact left alone (resolved frame), and the closing card
 * shows buyers to tell about new stock.
 */
const Onboarding = () => (
  <CiSiteLayout seoKey="onboarding" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection
        content={c.hero}
        visual={
          <div className="mx-auto w-[min(560px,calc(100vw-40px))]">
            <OnboardingPhoneVisual />
          </div>
        }
      >
        {c.hero.details && <p className="sec-hero-description text-[15px]">{c.hero.details}</p>}
      </DarkHeroSection>
    </div>
    <SetupSection
      id="you-need"
      content={c.setup}
      visual={
        <div className="mx-auto w-[min(400px,100%)]">
          <OneTapConfirmVisual />
        </div>
      }
    />
    <StepsSection id="steps" content={c.steps} stepVisuals={STEP_VISUALS} />
    <PricingSection content={pricing} bandVisual={<PricingValueVisual />} />
    <SplitNoteSection
      content={c.same}
      visual={
        <div className="mx-auto w-[min(400px,100%)]">
          <FeaturesHeroAnimation seek={21} />
        </div>
      }
    />
    <FaqSection content={onboardingFaq} />
    <ClosingCtaSection
      content={c.closing}
      visual={
        <div className="mr-auto w-[min(400px,100%)]">
          <BuyerMatchVisual />
        </div>
      }
    />
  </CiSiteLayout>
);

export default Onboarding;
