import CardCTA from "@/components/ci/CardCTA";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { JourneyStepsAnimation } from "@/components/ci/hero-animation/JourneyStepsAnimation";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { ClosingCtaSection } from "@/components/ci/sections/ClosingCtaSection";
import { CostBarsSection } from "@/components/ci/sections/CostBarsSection";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { LeakRadialSection } from "@/components/ci/sections/LeakRadialSection";
import { SplitNoteSection } from "@/components/ci/sections/SplitNoteSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { SafetyRulesVisual } from "@/components/ci/visuals/SafetyRulesVisual";
import { howItWorksFaq } from "@/content/site/v2/faq";
import { howItWorksContent as c } from "@/content/site/v2/howItWorks";

/** Paused frames of the home hero journey, one per step (same six beats as the home steps). */
const STEP_FRAMES = [4, 12, 20, 28, 44, 52];

/** /how-it-works, built from the Calls Insight "Where revenue leaks" page (dark header and hero). */
const HowItWorks = () => (
  <CiSiteLayout seoKey="how-it-works" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection content={c.hero} visual={<JourneyStepsAnimation />} />
      <CostBarsSection content={c.costBars} />
      <StepsSection
        id="loop"
        content={c.steps}
        stepVisuals={STEP_FRAMES.map((t) => <RightHandHeroAnimation key={t} seek={t} />)}
      />
      <LeakRadialSection id="handles" content={c.handles} />
      <CardCTA content={c.why} visual={<OneTapConfirmVisual />} />
      <SplitNoteSection content={c.phone} visual={<SafetyRulesVisual />} />
      <FaqSection content={howItWorksFaq} />
      <ClosingCtaSection content={c.closing} />
    </div>
  </CiSiteLayout>
);

export default HowItWorks;
