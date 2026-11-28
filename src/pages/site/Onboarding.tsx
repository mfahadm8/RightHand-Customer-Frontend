import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { PageHeroSection } from "@/components/ci/sections/PageHeroSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { SetupSection } from "@/components/ci/sections/SetupSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { OnboardingPhoneVisual } from "@/components/ci/visuals/OnboardingPhoneVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { onboardingFaq } from "@/content/site/v2/faq";
import { homeContent } from "@/content/site/v2/home";
import { onboardingContent as c } from "@/content/site/v2/onboarding";

/** /onboarding, built from the Calls Insight light hero, CtaTrial bullets, step list and CTAActivate. */
const Onboarding = () => (
  <CiSiteLayout seoKey="onboarding" footerCta={false}>
    <PageHeroSection content={c.hero} visual={<OnboardingPhoneVisual />} />
    <SetupSection id="you-need" content={c.setup} />
    <StepsSection id="steps" content={c.steps} />
    <PricingSection content={homeContent.pricing} bandVisual={<PricingValueVisual />} />
    <SplitNoteSection content={c.same} />
    <FaqSection content={onboardingFaq} />
    <ClosingCtaSection content={c.closing} />
  </CiSiteLayout>
);

export default Onboarding;
