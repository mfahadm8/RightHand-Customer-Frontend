import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { SetupSection } from "@/components/ci/sections/SetupSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { FeatureTilesVisual } from "@/components/ci/visuals/FeatureTilesVisual";
import { OnboardingPhoneVisual } from "@/components/ci/visuals/OnboardingPhoneVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { SafetyRulesVisual } from "@/components/ci/visuals/SafetyRulesVisual";
import { onboardingFaq } from "@/content/site/v2/faq";
import type { PricingContent } from "@/content/site/v2/types";
import { homeContent } from "@/content/site/v2/home";
import { onboardingContent as c } from "@/content/site/v2/onboarding";

/**
 * Step panel visuals, index-aligned with onboarding.ts steps: what RightHand does (shown on the short call, 1), the
 * connect loop (2-3), the one-tap ask for confirming stock and the registered phones (4-5), the hot list (6).
 */
const STEP_VISUALS = [
  <FeatureTilesVisual key="s1" />,
  <OnboardingPhoneVisual key="s2" />,
  <OnboardingPhoneVisual key="s3" />,
  <OneTapConfirmVisual key="s4" />,
  <OneTapConfirmVisual key="s5" />,
  <DemandBarsVisual key="s6" />,
];

/** Home pricing, with the band CTA attributed to this page (prefill and analytics context "onboarding"). */
const pricing: PricingContent = {
  ...homeContent.pricing,
  band: { ...homeContent.pricing.band, cta: { label: homeContent.hero.cta.label, context: "onboarding" } },
};

/**
 * /onboarding, built from the Calls Insight inner page shell (dark hero, as on /how-it-works), CtaTrial bullets,
 * step list and CTAActivate. The hero detail line is the plain-text risk reducer under the one CTA.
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
    <SetupSection id="you-need" content={c.setup} />
    <StepsSection id="steps" content={c.steps} stepVisuals={STEP_VISUALS} />
    <PricingSection content={pricing} bandVisual={<PricingValueVisual />} />
    <SplitNoteSection content={c.same} visual={<SafetyRulesVisual />} />
    <FaqSection content={onboardingFaq} />
    <ClosingCtaSection content={c.closing} />
  </CiSiteLayout>
);

export default Onboarding;
