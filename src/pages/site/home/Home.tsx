import logoForDark from "@/assets/brand/righthand-logo-light.svg";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { FaqSection } from "@/components/ci/sections/FaqSection";
import { FinalCtaSection } from "@/components/ci/sections/FinalCtaSection";
import { HomeHeroSection } from "@/components/ci/sections/HomeHeroSection";
import { LeakRadialSection } from "@/components/ci/sections/LeakRadialSection";
import { PricingSection } from "@/components/ci/sections/PricingSection";
import { ProofSection } from "@/components/ci/sections/ProofSection";
import { StepsSection } from "@/components/ci/sections/StepsSection";
import { WhatItDoesSection } from "@/components/ci/sections/WhatItDoesSection";
import { AmountCheckVisual } from "@/components/ci/visuals/AmountCheckVisual";
import { BuyerMatchVisual } from "@/components/ci/visuals/BuyerMatchVisual";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { homeFaq } from "@/content/site/v2/faq";
import { homeContent as c } from "@/content/site/v2/home";
import { NightReplyPanel, QuoteStampPanel } from "./homeChatPanels";

/**
 * Home, in the Calls Insight home order (QA round 2): hero (the whole journey) -> leaks -> how it answers ->
 * proof (CI ShowMeProof: a quote has to match your demand) -> after the first reply (one stepper, a different visual
 * per step, none a replay of the hero or of the proof cards) -> pricing -> FAQ -> one closing CTA.
 * Proof sits before the stepper so the two ShowMeProof-style blocks (proof, pricing) are never back to back.
 * The footer carries no CTA.
 */
const Home = () => (
  <CiSiteLayout seoKey="" footerCta={false}>
    <HomeHeroSection content={c.hero} visual={<RightHandHeroAnimation />} />
    <LeakRadialSection content={c.leaks} />
    <WhatItDoesSection content={c.whatItDoes} outcomeVisual={<NightReplyPanel />} />
    {c.proof ? (
      <ProofSection
        content={c.proof}
        cardVisuals={[<AmountCheckVisual key="amount" />, <QuoteStampPanel key="stamp" />]}
        bandVisual={<img src={logoForDark} alt="" width={686} height={140} className="w-full max-w-[280px] pb-8 md:pb-12" />}
      />
    ) : null}
    <StepsSection
      id="how-it-works"
      content={c.steps}
      stepVisuals={[
        <OneTapConfirmVisual key="confirm" />,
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
