import { Link } from "react-router-dom";
import { FOUNDER_NAME, LEGAL_ENTITY, SALES_WHATSAPP_DISPLAY } from "@/config/site";
import { aajCard, chatLabels, handoffCard, matchingCard, mockA, mockAControl, mockB, mockC, numberNeverSends } from "@/content/site/blocks.en";
import { guardrails, homeSteps, managed, onYourPhone, problem, riskStrip, riskStripLabel } from "@/content/site/home.en";
import { GuardrailList, InfoCard, NeverList, ProblemCard } from "@/components/site/Cards";
import { ChatMock } from "@/components/site/ChatMock";
import { Chip } from "@/components/site/Chip";
import { ControlCard, ControlCardMock } from "@/components/site/ControlCardMock";
import { CtaButton } from "@/components/site/CtaButton";
import RichText from "@/components/site/RichText";
import Section from "@/components/site/Section";
import StepList from "@/components/site/StepList";
import type { LinkItem } from "@/content/site/types";

const TextLink = ({ link, dark }: { link: LinkItem; dark?: boolean }) => (
  <Link
    to={link.to}
    className={`mt-8 inline-flex min-h-[44px] items-center text-[15px] font-medium underline underline-offset-4 ${dark ? "text-secondary-100" : "text-secondary-700"}`}
  >
    {link.label}
  </Link>
);

/** Hero visual: mock A with the control card inset (spec 6.1). */
export const HeroVisual = () => (
  <div className="mx-auto w-full max-w-[460px]">
    <ChatMock content={mockA}>
      <div className="mt-4 border-t border-black/10 pt-3">
        <p className="mb-2 text-[12px] font-medium text-neutral-500">{chatLabels.righthand}</p>
        <ControlCard content={mockAControl} />
      </div>
    </ChatMock>
    <p className="mt-3 text-[14px] leading-[1.5] text-white/75">{mockAControl.caption}</p>
  </div>
);

export const RiskStrip = () => (
  <section aria-label={riskStripLabel} className="border-b border-neutral-100 bg-white py-5">
    <ul className="site-container flex flex-wrap justify-center gap-2 md:gap-3">
      {riskStrip.map((item) => (
        <li key={item}>
          <Chip tone="mint" className="rounded-lg px-3.5 py-1.5 text-[13px] md:text-[14px]">
            <span>
              <RichText text={item} />
            </span>
          </Chip>
        </li>
      ))}
    </ul>
  </section>
);

export const ProblemSection = () => (
  <Section id="problem" tone="muted" title={problem.title} sub={problem.sub}>
    <div className="grid gap-4 md:grid-cols-3">
      {problem.cards.map((card) => (
        <ProblemCard key={card.title} item={card} />
      ))}
    </div>
  </Section>
);

export const HowSection = () => (
  <Section id="how" tone="light" title={homeSteps.title}>
    <StepList steps={homeSteps.steps} columns />
    <TextLink link={homeSteps.link} />
  </Section>
);

export const GuardrailsSection = () => (
  <Section id="guardrails" tone="dark" title={guardrails.title} sub={guardrails.sub}>
    <GuardrailList items={guardrails.items} tone="dark" />
    <div className="mt-10 grid gap-8 md:grid-cols-2">
      <ChatMock content={mockB} tone="dark" />
      <ChatMock content={mockC} tone="dark" />
    </div>
    <div className="mt-10 rounded-xl bg-white/5 p-5 md:p-8">
      <h3 className="h4-light mb-4">{numberNeverSends.title}</h3>
      <NeverList items={numberNeverSends.items} tone="dark" />
      <p className="mt-4 text-[14px] leading-[1.6] text-white/70">{numberNeverSends.footnote}</p>
    </div>
    <div className="mt-10">
      <CtaButton context="home" tone="dark" />
    </div>
  </Section>
);

const phoneMocks = [handoffCard, aajCard, matchingCard];

export const OnYourPhoneSection = () => (
  <Section id="on-your-phone" tone="light" title={onYourPhone.title} sub={onYourPhone.sub}>
    <div className="grid gap-8 md:grid-cols-3">
      {onYourPhone.cards.map((card, i) => (
        <div key={card.title} className="flex flex-col gap-4">
          <div>
            <h3 className="h5 mb-2">{card.title}</h3>
            <p className="text-[15px] leading-[1.6] text-neutral-500">
              <RichText text={card.body} />
            </p>
          </div>
          <ControlCardMock content={phoneMocks[i]} />
        </div>
      ))}
    </div>
    <p className="mt-10 text-[15px] text-neutral-700">{onYourPhone.comingSoon}</p>
    <TextLink link={onYourPhone.link} />
  </Section>
);

export const ManagedSection = () => (
  <Section id="managed" tone="muted" title={managed.title}>
    <div className="grid gap-4 md:grid-cols-3">
      {managed.items.map((item) => (
        <InfoCard key={item.title} item={item} />
      ))}
    </div>
    <p className="mt-8 max-w-[760px] text-[15px] leading-[1.6] text-neutral-700">{managed.honestLine(LEGAL_ENTITY)}</p>
    {FOUNDER_NAME && SALES_WHATSAPP_DISPLAY && (
      <p className="mt-3 text-[15px] font-medium text-neutral-900">{managed.founderLine(FOUNDER_NAME, SALES_WHATSAPP_DISPLAY)}</p>
    )}
  </Section>
);
