import CardCTA from "@/components/ci/CardCTA";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { JourneyStepsAnimation } from "@/components/ci/hero-animation/JourneyStepsAnimation";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { CostBarsSection } from "@/components/ci/sections/CostBarsSection";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { AmountCheckVisual } from "@/components/ci/visuals/AmountCheckVisual";
import { BuyerMatchVisual } from "@/components/ci/visuals/BuyerMatchVisual";
import { OnboardingPhoneVisual } from "@/components/ci/visuals/OnboardingPhoneVisual";
import { SafetyRulesVisual } from "@/components/ci/visuals/SafetyRulesVisual";
import { howItWorksFaq } from "@/content/site/v2/faq";
import { howItWorksContent as c } from "@/content/site/v2/howItWorks";

/**
 * Step panel visuals, index-aligned with howItWorks.ts steps. Each step is a paused frame of the one journey
 * (RightHandHeroAnimation seeks 12, 20, 28, 44, 52: reply, one-tap ask, confirmed quote, handoff, hot list), then
 * buyer matching. The one-tap and handoff card visuals live on /features, so this page does not repeat them.
 */
const STEP_VISUALS = [
  <RightHandHeroAnimation key="s1" seek={12} />,
  <RightHandHeroAnimation key="s2" seek={20} />,
  <RightHandHeroAnimation key="s3" seek={28} />,
  <RightHandHeroAnimation key="s4" seek={44} />,
  <RightHandHeroAnimation key="s5" seek={52} />,
  <BuyerMatchVisual key="s6" />,
];

/**
 * /how-it-works, built from the Calls Insight "Where revenue leaks" page (dark header and hero).
 * The closing card shows connecting on the dealer's own phone instead of the Calls Insight stock photo.
 */
const HowItWorks = () => (
  <CiSiteLayout seoKey="how-it-works" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection content={c.hero} visual={<JourneyStepsAnimation />} />
      <CostBarsSection content={c.costBars} />
      <StepsSection id="loop" content={c.steps} stepVisuals={STEP_VISUALS} />
      <CardCTA content={c.why} visual={<AmountCheckVisual />} />
      <SplitNoteSection content={c.phone} visual={<SafetyRulesVisual />} />
      <FaqSection content={howItWorksFaq} />
      <ClosingCtaSection
        content={c.closing}
        visual={
          <div className="mr-auto w-[min(440px,100%)]">
            <OnboardingPhoneVisual />
          </div>
        }
      />
    </div>
  </CiSiteLayout>
);

export default HowItWorks;
