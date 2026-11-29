import CardCTA from "@/components/ci/CardCTA";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { FeaturesHeroAnimation } from "@/components/ci/hero-animation/FeaturesHeroAnimation";
import { RightHandHeroAnimation } from "@/components/ci/hero-animation/RightHandHeroAnimation";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { FeatureRowsSection } from "@/components/ci/sections/FeatureRowsSection";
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

/**
 * /features, built from the Calls Insight inner page shell (dark hero, as on /how-it-works), PeaceOfMind cards and
 * About rows. The closing CardCTA ("See it on your own number") shows the buyer getting a confirmed demand on the
 * dealer's number (a paused journey frame), not the pricing card that home and /onboarding already show.
 * The hero visual is capped by viewport height so the whole inbox fits above the fold at 1440x900.
 */
const Features = () => (
  <CiSiteLayout seoKey="features" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection
        content={c.hero}
        visual={
          <div className="mx-auto w-[min(442px,calc(100vw-40px))] md:w-[min(442px,calc((100svh-190px)*0.6656))]">
            <FeaturesHeroAnimation />
          </div>
        }
      />
    </div>
    <WhoForSection content={c.whoFor} />
    <FeatureRowsSection content={c.rows} visuals={ROW_VISUALS} />
    <CardCTA content={c.closing} visual={
        <div className="mx-auto w-[min(420px,calc(100vw-40px))]">
          <RightHandHeroAnimation seek={28} />
        </div>
      } />
  </CiSiteLayout>
);

export default Features;
