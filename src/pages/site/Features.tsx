import CardCTA from "@/components/ci/CardCTA";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { FeaturesHeroAnimation } from "@/components/ci/hero-animation/FeaturesHeroAnimation";
import { FeatureRowsSection } from "@/components/ci/sections/FeatureRowsSection";
import { PageHeroSection } from "@/components/ci/sections/PageHeroSection";
import { WhoForSection } from "@/components/ci/sections/WhoForSection";
import { DemandBarsVisual } from "@/components/ci/visuals/DemandBarsVisual";
import { FeatureTilesVisual } from "@/components/ci/visuals/FeatureTilesVisual";
import { HandoffCardVisual } from "@/components/ci/visuals/HandoffCardVisual";
import { OneTapConfirmVisual } from "@/components/ci/visuals/OneTapConfirmVisual";
import { featuresContent as c } from "@/content/site/v2/features";

/** Row id → visual. Row ids come from features.ts (answer, confirm, handoff, hotlist). */
const ROW_VISUALS = {
  answer: <FeatureTilesVisual />,
  confirm: <OneTapConfirmVisual />,
  handoff: <HandoffCardVisual />,
  hotlist: <DemandBarsVisual />,
};

/** /features, built from the Calls Insight light hero, PeaceOfMind cards and About rows. */
const Features = () => (
  <CiSiteLayout seoKey="features" footerCta={false}>
    <PageHeroSection content={c.hero} visual={<FeaturesHeroAnimation />} />
    <WhoForSection content={c.whoFor} />
    <FeatureRowsSection content={c.rows} visuals={ROW_VISUALS} />
    <CardCTA content={c.closing} />
  </CiSiteLayout>
);

export default Features;
