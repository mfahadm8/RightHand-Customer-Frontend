import { Link } from "react-router-dom";
import { homeFaq } from "@/content/site/faq.en";
import { homeHero } from "@/content/site/home.en";
import CtaBand from "@/components/site/CtaBand";
import FaqAccordion from "@/components/site/FaqAccordion";
import { FaqJsonLd } from "@/components/site/JsonLd";
import MarketingHero from "@/components/site/MarketingHero";
import PricingBlock from "@/components/site/Pricing";
import Section from "@/components/site/Section";
import SiteLayout from "@/components/site/SiteLayout";
import {
  GuardrailsSection,
  HeroVisual,
  HowSection,
  ManagedSection,
  OnYourPhoneSection,
  ProblemSection,
  RiskStrip,
} from "./HomeSections";

const linkClass = "text-secondary-700 underline underline-offset-4";

/** Home one-pager (spec section 6). */
const Home = () => (
  <SiteLayout seoKey="" ctaContext="home">
    <MarketingHero content={homeHero} context="home" visual={<HeroVisual />} />
    <RiskStrip />
    <ProblemSection />
    <HowSection />
    <GuardrailsSection />
    <OnYourPhoneSection />
    <ManagedSection />
    <PricingBlock />
    <Section id="faq" tone="light" title={homeFaq.title}>
      <div className="max-w-[860px]">
        <FaqAccordion items={homeFaq.items} />
        <p className="mt-6 text-[15px] leading-[1.7] text-neutral-700">
          {homeFaq.dataNote.before}{" "}
          <Link to="/privacy" className={linkClass}>
            {homeFaq.dataNote.privacy}
          </Link>{" "}
          {homeFaq.dataNote.and}{" "}
          <Link to="/data-deletion" className={linkClass}>
            {homeFaq.dataNote.deletion}
          </Link>
          .
        </p>
      </div>
      <FaqJsonLd items={homeFaq.items} />
    </Section>
    <CtaBand context="home" />
  </SiteLayout>
);

export default Home;
