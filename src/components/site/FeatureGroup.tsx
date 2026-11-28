import type { Feature, FeatureGroupContent, FeatureStatus } from "@/content/site/types";
import { statusLabels } from "@/content/site/common.en";
import { serviceLabel } from "@/content/site/features.en";
import { Link } from "react-router-dom";
import { FeatureCard } from "./Cards";

const CardGrid = ({ items, status }: { items: Feature[]; status?: FeatureStatus }) => (
  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f) => (
      <FeatureCard key={f.name} feature={f} status={status} />
    ))}
  </ul>
);

const SubHeading = ({ children }: { children: string }) => (
  <h3 className="mb-3 mt-8 text-[14px] font-semibold uppercase tracking-[0.06em] text-neutral-500 first:mt-0">
    {children}
  </h3>
);

/** One features group: "Ready for pilot" cards first, then people-run service items, then "Coming soon". */
export const FeatureGroup = ({ group }: { group: FeatureGroupContent }) => (
  <section id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-20 py-10 md:py-14">
    <h2 id={`${group.id}-title`} className="site-h2">
      {group.title}
    </h2>
    {group.intro && <p className="site-lead mt-3 max-w-[760px] text-neutral-500">{group.intro}</p>}
    <div className="mt-8">
      <SubHeading>{statusLabels.ready}</SubHeading>
      <CardGrid items={group.ready} status="ready" />
      {group.service && (
        <>
          <SubHeading>{serviceLabel}</SubHeading>
          <CardGrid items={group.service} />
        </>
      )}
      {group.soon.length > 0 && (
        <>
          <SubHeading>{statusLabels.soon}</SubHeading>
          <CardGrid items={group.soon} status="soon" />
        </>
      )}
      {group.links && (
        <p className="mt-6 flex flex-wrap gap-x-6 text-[15px]">
          {group.links.map((l) => (
            <Link key={l.to} to={l.to} className="inline-flex min-h-[44px] items-center font-medium text-secondary-700 underline underline-offset-4">
              {l.label}
            </Link>
          ))}
        </p>
      )}
    </div>
  </section>
);

export default FeatureGroup;
