import { handoffCard, mockA, mockAControl, mockB, mockC, neverDo, numberNeverSends } from "@/content/site/blocks.en";
import { howItWorksFaq } from "@/content/site/faq.en";
import { burstMock, howHero, limits, loop, owners, reportMock, timingMock } from "@/content/site/howItWorks.en";
import { InfoCard, NeverList } from "@/components/site/Cards";
import { ChatMock, MockFrame } from "@/components/site/ChatMock";
import { ControlCard, ControlCardMock } from "@/components/site/ControlCardMock";
import CtaBand from "@/components/site/CtaBand";
import { CtaButton } from "@/components/site/CtaButton";
import FaqAccordion from "@/components/site/FaqAccordion";
import MarketingHero from "@/components/site/MarketingHero";
import RichText from "@/components/site/RichText";
import Section from "@/components/site/Section";
import SiteLayout from "@/components/site/SiteLayout";
import StepList from "@/components/site/StepList";

const TimingMock = () => (
  <MockFrame label={timingMock.label}>
    <dl className="divide-y divide-neutral-100 rounded-lg bg-white px-4 shadow-sm">
      {timingMock.rows.map((row) => (
        <div key={row.title} className="flex items-center justify-between gap-4 py-3 text-[14px]">
          <dt className="font-medium text-neutral-900">{row.title}</dt>
          <dd className="text-end text-neutral-500">{row.value}</dd>
        </div>
      ))}
    </dl>
  </MockFrame>
);

/** Step 4 pairs the three honest cases: confirmed, not confirmed (with the card) and the 20-minute line. */
const QuoteMocks = () => (
  <div className="grid gap-6">
    <ChatMock content={mockB} />
    <ChatMock content={mockA}>
      <div className="mt-3">
        <ControlCard content={mockAControl} />
      </div>
    </ChatMock>
    <ChatMock content={mockC} />
  </div>
);

const visuals = [
  <ChatMock key="burst" content={burstMock} />,
  <TimingMock key="timing" />,
  <ChatMock key="qualify" content={{ ...mockA, messages: mockA.messages.slice(1) }} />,
  <QuoteMocks key="quote" />,
  <ControlCardMock key="handoff" content={handoffCard} />,
  <ControlCardMock key="report" content={reportMock} />,
];

/** /how-it-works (spec section 7). */
const HowItWorks = () => (
  <SiteLayout seoKey="how-it-works" ctaContext="howItWorks">
    <MarketingHero content={howHero} context="howItWorks" />
    <Section id="loop" tone="light" title={loop.title} srOnlyTitle>
      <StepList steps={loop.steps} visuals={visuals} />
    </Section>
    <Section id="owners" tone="muted" title={owners.title}>
      <div className="grid gap-4 md:grid-cols-3">
        {owners.items.map((item) => (
          <InfoCard key={item.title} item={item} />
        ))}
      </div>
      <div className="mt-10">
        <CtaButton context="howItWorks" />
      </div>
    </Section>
    <Section id="never" tone="dark" title={neverDo.title}>
      <NeverList items={neverDo.items} tone="dark" />
      <div className="mt-10 rounded-xl bg-white/5 p-5 md:p-8">
        <h3 className="h4-light mb-4">{numberNeverSends.title}</h3>
        <NeverList items={numberNeverSends.items} tone="dark" />
        <p className="mt-4 text-[14px] leading-[1.6] text-white/70">{numberNeverSends.footnote}</p>
      </div>
    </Section>
    <Section id="limits" tone="light" title={limits.title}>
      <ul className="max-w-[860px] list-disc space-y-3 ps-5 text-[15px] leading-[1.6] text-neutral-700">
        {limits.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    </Section>
    <Section id="faq" tone="muted" title={howItWorksFaq.title}>
      <div className="max-w-[860px]">
        <FaqAccordion items={howItWorksFaq.items} />
      </div>
    </Section>
    <CtaBand context="howItWorks" />
  </SiteLayout>
);

export default HowItWorks;
