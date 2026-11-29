import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { AfterReplySection } from "@/components/ci/sections/AfterReplySection";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { FinalCtaSection } from "@/components/ci/sections/FinalCtaSection";
import { HomeHeroSection } from "@/components/ci/sections/HomeHeroSection";
import { LeakRadialSection } from "@/components/ci/sections/LeakRadialSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { ProofSection } from "@/components/ci/sections/ProofSection";
import { SetupSection } from "@/components/ci/sections/SetupSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { WhatItDoesSection } from "@/components/ci/sections/WhatItDoesSection";
import { AmountCheckVisual } from "@/components/ci/visuals/AmountCheckVisual";
import { BuyerMatchVisual } from "@/components/ci/visuals/BuyerMatchVisual";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { NightLeakVisual } from "@/components/ci/visuals/NightLeakVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { homeFaq } from "@/content/site/v2/faq";
import { homeContent as c } from "@/content/site/v2/home";

/** Paused frames of the hero journey (seek on a 64 scale, shown at seek/4 s of its 16s loop), one per home step. */
const STEP_FRAMES = [4, 12, 20, 28, 44, 52];

/** Home (Calls Insight home page order, RightHand content). Section CTAs are separate views; the footer has none. */
const Home = () => (
  <CiSiteLayout seoKey="" footerCta={false}>
    <HomeHeroSection content={c.hero} visual={<RightHandHeroAnimation />} />
    <LeakRadialSection content={c.leaks} />
    <WhatItDoesSection content={c.whatItDoes} outcomeVisual={<NightLeakVisual />} />
    <StepsSection
      id="how-it-works"
      content={c.steps}
      stepVisuals={STEP_FRAMES.map((t) => <RightHandHeroAnimation key={t} seek={t} />)}
    />
    <AfterReplySection
      content={c.afterReply}
      coachVisual={<HandoffCardVisual />}
      practiceVisual={<OneTapConfirmVisual />}
      benchmarkVisual={<DemandBarsVisual />}
      measureVisual={<BuyerMatchVisual />}
    />
    <ProofSection content={c.proof} bandVisual={<AmountCheckVisual />} />
    <PricingSection content={c.pricing} bandVisual={<PricingValueVisual />} />
    <SetupSection content={c.setup} />
    <FaqSection content={homeFaq} />
    <FinalCtaSection content={c.finalCta} />
  </CiSiteLayout>
);

export default Home;
