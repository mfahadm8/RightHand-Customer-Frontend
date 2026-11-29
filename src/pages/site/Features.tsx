import CardCTA from "@/components/ci/CardCTA";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { FeaturesHeroAnimation } from "@/components/ci/hero-animation/FeaturesHeroAnimation";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FeatureRowsSection } from "@/components/ci/sections/FeatureRowsSection";
import { WhoForSection } from "@/components/ci/sections/WhoForSection";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { FeatureTilesVisual } from "@/components/ci/visuals/FeatureTilesVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { PricingValueVisual } from "@/components/ci/visuals/PricingValueVisual";
import { featuresContent as c } from "@/content/site/v2/features";

/** Row id → visual. Row ids come from features.ts (answer, confirm, handoff, hotlist). */
const ROW_VISUALS = {
  answer: <FeatureTilesVisual />,
  confirm: <OneTapConfirmVisual />,
  handoff: <HandoffCardVisual />,
  hotlist: <DemandBarsVisual />,
};

/**
 * /features, built from the Calls Insight inner page shell (dark hero, as on /how-it-works), PeaceOfMind cards and
 * About rows. The closing CardCTA (first month offer) carries the pricing card instead of a Calls Insight stock photo.
 */
const Features = () => (
  <CiSiteLayout seoKey="features" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection
        content={c.hero}
        visual={
          <div className="mx-auto w-[min(442px,calc(100vw-40px))]">
            <FeaturesHeroAnimation />
          </div>
        }
      />
    </div>
    <WhoForSection content={c.whoFor} />
    <FeatureRowsSection content={c.rows} visuals={ROW_VISUALS} />
    <CardCTA content={c.closing} visual={<PricingValueVisual />} />
  </CiSiteLayout>
);

export default Features;
