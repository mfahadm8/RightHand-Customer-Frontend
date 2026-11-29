import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { PageHeroSection } from "@/components/ci/sections/PageHeroSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { SetupSection } from "@/components/ci/sections/SetupSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { OnboardingPhoneVisual } from "@/components/ci/visuals/OnboardingPhoneVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { onboardingFaq } from "@/content/site/v2/faq";
import { homeContent } from "@/content/site/v2/home";
import { onboardingContent as c } from "@/content/site/v2/onboarding";

/**
 * Step panel visuals, index-aligned with onboarding.ts steps: the connect loop covers message, connect and past
 * chats (1-3); the one-tap ask covers confirming stock and the registered phones (4-5); the hot list is week one (6).
 */
const STEP_VISUALS = [
  <OnboardingPhoneVisual key="s1" />,
  <OnboardingPhoneVisual key="s2" />,
  <OnboardingPhoneVisual key="s3" />,
  <OneTapConfirmVisual key="s4" />,
  <OneTapConfirmVisual key="s5" />,
  <DemandBarsVisual key="s6" />,
];

/** /onboarding, built from the Calls Insight light hero, CtaTrial bullets, step list and CTAActivate. */
const Onboarding = () => (
  <CiSiteLayout seoKey="onboarding" footerCta={false}>
    <PageHeroSection content={c.hero} visual={<OnboardingPhoneVisual />} />
    <SetupSection id="you-need" content={c.setup} />
    <StepsSection id="steps" content={c.steps} stepVisuals={STEP_VISUALS} />
    <PricingSection content={homeContent.pricing} bandVisual={<PricingValueVisual />} />
    <SplitNoteSection content={c.same} />
    <FaqSection content={onboardingFaq} />
    <ClosingCtaSection content={c.closing} />
  </CiSiteLayout>
);

export default Onboarding;
