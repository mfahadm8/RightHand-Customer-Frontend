import { anchorsLabel, featureGroups, featuresHero } from "@/content/site/features.en";
import CtaBand from "@/components/site/CtaBand";
import { CtaButton } from "@/components/site/CtaButton";
import FeatureGroup from "@/components/site/FeatureGroup";
import MarketingHero from "@/components/site/MarketingHero";
import SiteLayout from "@/components/site/SiteLayout";

/** /features (spec section 8): every capability with an honest status. */
const Features = () => (
  <SiteLayout seoKey="features" ctaContext="features">
    <MarketingHero content={featuresHero} context="features" />
    <nav aria-label={anchorsLabel} className="sticky top-16 z-20 border-b border-neutral-100 bg-white/95">
      <ul className="site-container flex gap-2 overflow-x-auto py-2">
        {featureGroups.map((group) => (
          <li key={group.id} className="shrink-0">
            <a
              href={`#${group.id}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-100 bg-neutral-50 px-4 text-[14px] font-medium text-neutral-800 hover:border-secondary-500"
            >
              {group.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
    <div className="bg-neutral-50">
      <div className="site-container divide-y divide-neutral-100">
        {featureGroups.map((group) => (
          <div key={group.id}>
            <FeatureGroup group={group} />
            {group.id === "phone" && (
              <div className="pb-12">
                <CtaButton context="features" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
    <CtaBand context="features" />
  </SiteLayout>
);

export default Features;
