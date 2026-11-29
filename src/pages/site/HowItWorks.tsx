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
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { SafetyRulesVisual } from "@/components/ci/visuals/SafetyRulesVisual";
import { howItWorksFaq } from "@/content/site/v2/faq";
import { howItWorksContent as c } from "@/content/site/v2/howItWorks";

/**
 * Step panel visuals, index-aligned with howItWorks.ts steps. The hero already plays the whole journey, so each step
 * gets its own close-up instead of another copy of it: buyer ask and reply (paused home-hero frames), the one-tap ask
 * and the confirmed quote (OneTapConfirmVisual ends on the buyer hearing the demand), the handoff card, the hot list.
 */
const STEP_VISUALS = [
  <RightHandHeroAnimation key="s1" seek={4} />,
  <RightHandHeroAnimation key="s2" seek={12} />,
  <OneTapConfirmVisual key="s3" />,
  <OneTapConfirmVisual key="s4" />,
  <HandoffCardVisual key="s5" />,
  <DemandBarsVisual key="s6" />,
];

/**
 * /how-it-works, built from the Calls Insight "Where revenue leaks" page (dark header and hero).
 * The eight-jobs radial (c.handles) is no longer rendered: it repeated the home leaks block with bare labels.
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
      <ClosingCtaSection content={c.closing} />
    </div>
  </CiSiteLayout>
);

export default HowItWorks;
