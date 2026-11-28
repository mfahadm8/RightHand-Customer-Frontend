import { Check, ListChecks } from "lucide-react";
import { cta } from "@/content/site/common.en";
import { onboardingFaq } from "@/content/site/faq.en";
import { fitCheck, onboardingHero, onboardingSteps, staysSame, youNeed } from "@/content/site/onboarding.en";
import CtaBand from "@/components/site/CtaBand";
import { CtaButton } from "@/components/site/CtaButton";
import FaqAccordion from "@/components/site/FaqAccordion";
import MarketingHero from "@/components/site/MarketingHero";
import PricingBlock from "@/components/site/Pricing";
import RichText from "@/components/site/RichText";
import Section from "@/components/site/Section";
import SiteLayout from "@/components/site/SiteLayout";
import StepList from "@/components/site/StepList";

const FitCheck = () => (
  <section aria-labelledby="fit-title" className="rounded-xl border-2 border-secondary-100 bg-white p-6 md:p-8">
    <h2 id="fit-title" className="site-h2">
      {fitCheck.title}
    </h2>
    <ul className="mt-5 space-y-3">
      {fitCheck.yes.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-[1.55] text-neutral-800">
          <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
    <p className="mt-4 text-[15px] leading-[1.6] text-neutral-500">{fitCheck.note}</p>
  </section>
);

/** /onboarding (spec section 9). */
const Onboarding = () => (
  <SiteLayout seoKey="onboarding" ctaContext="onboarding">
    <MarketingHero content={onboardingHero} context="onboarding" ctaLabel={cta.onboardingLabel} />
    <div className="bg-neutral-50 py-14 md:py-20">
      <div className="site-container max-w-[960px]">
        <FitCheck />
      </div>
    </div>
    <Section id="steps" tone="light" title={onboardingSteps.title} srOnlyTitle>
      <div className="max-w-[860px]">
        <StepList steps={onboardingSteps.steps} />
      </div>
    </Section>
    <Section id="you-need" tone="muted">
      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="need-title" className="rounded-xl bg-white p-6 shadow-sm md:p-8">
          <h2 id="need-title" className="h3 mb-4 flex items-center gap-3">
            <ListChecks aria-hidden="true" className="h-6 w-6 text-secondary-500" />
            {youNeed.title}
          </h2>
          <ul className="space-y-3">
            {youNeed.items.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-[1.6] text-neutral-700">
                <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-secondary-500" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="same-title" className="rounded-xl bg-neutral-900 p-6 text-white md:p-8">
          <h2 id="same-title" className="mb-4 text-[24px] font-semibold leading-[1.4]">
            {staysSame.title}
          </h2>
          <p className="text-[17px] leading-[1.6] text-white/90">{staysSame.body}</p>
          <p className="mt-4 text-[14px] leading-[1.6] text-white/70">{staysSame.note}</p>
        </section>
      </div>
      <div className="mt-10">
        <CtaButton context="onboarding" label={cta.onboardingLabel} />
      </div>
    </Section>
    <PricingBlock tone="light" />
    <Section id="faq" tone="muted" title={onboardingFaq.title}>
      <div className="max-w-[860px]">
        <FaqAccordion items={onboardingFaq.items} />
      </div>
    </Section>
    <CtaBand context="onboarding" label={cta.onboardingLabel} />
  </SiteLayout>
);

export default Onboarding;
