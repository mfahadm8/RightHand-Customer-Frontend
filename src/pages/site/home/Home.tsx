import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { FinalCtaSection } from "@/components/ci/sections/FinalCtaSection";
import { HomeHeroSection } from "@/components/ci/sections/HomeHeroSection";
import { LeakRadialSection } from "@/components/ci/sections/LeakRadialSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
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

/**
 * Home, in the Calls Insight home order (QA round 1): hero (the whole journey) -> leaks -> how it answers ->
 * after the first reply (one stepper, a different visual per step, none of them a replay of the hero) -> pricing
 * -> FAQ -> one closing CTA. The old after-reply bento, proof cards and setup block restated the same promise
 * and are folded into the stepper, the FAQ and the closing copy. The footer carries no CTA.
 */
const Home = () => (
  <CiSiteLayout seoKey="" footerCta={false}>
    <HomeHeroSection content={c.hero} visual={<RightHandHeroAnimation />} />
    <LeakRadialSection content={c.leaks} />
    <WhatItDoesSection content={c.whatItDoes} outcomeVisual={<NightLeakVisual />} />
    <StepsSection
      id="how-it-works"
      content={c.steps}
      stepVisuals={[
        <OneTapConfirmVisual key="confirm" />,
        <AmountCheckVisual key="amount" />,
        <HandoffCardVisual key="handoff" />,
        <DemandBarsVisual key="hot" />,
        <BuyerMatchVisual key="match" />,
      ]}
    />
    <PricingSection content={c.pricing} bandVisual={<PricingValueVisual />} />
    <FaqSection content={homeFaq} />
    <FinalCtaSection content={c.finalCta} />
  </CiSiteLayout>
);

export default Home;
