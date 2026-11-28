import type { CtaContext } from "@/config/site";
import type { HeroContent } from "@/content/site/types";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import { CtaButton } from "./CtaButton";
import RichText from "./RichText";

interface MarketingHeroProps {
  content: HeroContent;
  context?: CtaContext;
  ctaLabel?: string;
  /** Optional visual (chat mock) shown beside the copy from md up, below it on phones. */
  visual?: ReactNode;
  children?: ReactNode;
}

/** Dark page hero: eyebrow, H1, sub, CTA, text link, trust line and a visual slot. */
export const MarketingHero = ({ content, context, ctaLabel, visual, children }: MarketingHeroProps) => (
  <section aria-labelledby="page-title" className="bg-neutral-900 text-white">
    <div
      className={cn(
        "site-container grid gap-10 pb-14 pt-10 md:pb-20 md:pt-16",
        visual && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14",
      )}
    >
      <div className="max-w-[720px]">
        {content.eyebrow && (
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.08em] text-secondary-100">
            {content.eyebrow}
          </p>
        )}
        <h1 id="page-title" className="site-h1">
          {content.title}
        </h1>
        {content.titleLine && (
          <p className="mt-3 text-[20px] font-medium leading-[1.35] text-white md:text-[26px]">{content.titleLine}</p>
        )}
        <p className="site-lead mt-5 text-white/75">
          <RichText text={content.sub} />
        </p>
        {context && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
            <CtaButton context={context} label={ctaLabel} tone="dark" marker="hero" />
            {content.textLink && (
              <a
                href={content.textLink.to}
                className="inline-flex min-h-[48px] items-center text-[15px] font-medium text-secondary-100 underline-offset-4 hover:underline"
              >
                {content.textLink.label}
              </a>
            )}
          </div>
        )}
        {content.trustLine && <p className="mt-6 text-[14px] text-white/70">{content.trustLine}</p>}
        {children}
      </div>
      {visual && <div className="min-w-0">{visual}</div>}
    </div>
  </section>
);

export default MarketingHero;
