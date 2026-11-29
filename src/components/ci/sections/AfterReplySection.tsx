import type { ReactNode } from "react";
import playIcon from "@/assets/ci/images/1_622.svg";
import chartBgSvg from "@/assets/ci/images/ChartBg.svg?raw";
import successLadderSvg from "@/assets/ci/images/success-ladder.svg?raw";
import type { AfterReplyContent } from "@/content/site/v2/types";

export interface AfterReplySectionProps {
  content: AfterReplyContent;
  /** Replaces the CI success ladder in the dark "coach" card (e.g. HandoffCardVisual). */
  coachVisual?: ReactNode;
  /** Replaces the CI play button in the red "practice" card (e.g. OneTapConfirmVisual). */
  practiceVisual?: ReactNode;
  /** Replaces the CI benchmark chart in the dark "benchmark" card (e.g. DemandBarsVisual). */
  benchmarkVisual?: ReactNode;
  /** Replaces the CI playbook-steps background in the green "measure" card (e.g. BuyerMatchVisual). */
  measureVisual?: ReactNode;
}

/** Ported from Calls Insight home/components/TransformOrganization (bento grid; classes unchanged). */
export const AfterReplySection = ({
  content,
  coachVisual,
  practiceVisual,
  benchmarkVisual,
  measureVisual,
}: AfterReplySectionProps) => (
  <section id="transform-organization" className="transform-org-section transform-motion" data-reveal>
    <div className="transform-org-header" data-reveal>
      <p className="section-subtitle-green">{content.eyebrow}</p>
      <h2 className="section-title-dark">{content.title}</h2>
      <p className="section-description-dark">{content.description}</p>
    </div>
    <div className="transform-org-body">
      <div className="transform-row">
        <div
          className="transform-card card-dark transform-card--coach relative complete-coverage md:!grid !grid-cols-2 gap-5 md:!py-0 h-[300px]"
          data-reveal
        >
          <div className="card-content !justify-center !items-center pb-4 pl-4 md:pb-0">
            <h4 className="!leading-[1.3]">{content.coach.title}</h4>
            <p>{content.coach.body}</p>
          </div>
          <div>
            {coachVisual ?? (
              <div
                className="transform-ladder transform-ladder-inline absolute h-[260px] bottom-0 hidden md:block"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: successLadderSvg }}
              />
            )}
          </div>
        </div>
        <div className="transform-card card-primary transform-card--practice" data-reveal>
          {practiceVisual ?? (
            <div className="play-button-large" aria-hidden="true">
              <img src={playIcon} alt="" />
              <span className="transform-play-ring" aria-hidden="true" />
            </div>
          )}
          <p>{content.practice.body}</p>
        </div>
      </div>
      <div className="transform-row !mt-1 md:mt-0">
        <div className="transform-card card-dark transform-card--benchmark justify-center items-center" data-reveal>
          <div className="card-content-top">
            {benchmarkVisual ?? (
              <div
                className="transform-benchmark-graphic transform-benchmark-inline"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: chartBgSvg }}
              />
            )}
          </div>
          <div className="card-content">
            <h4>{content.benchmark.title}</h4>
            <p>{content.benchmark.body}</p>
          </div>
        </div>
        {measureVisual ? (
          <div
            className="transform-card card-secondary transform-card--measure relative flex flex-col justify-between gap-6 !p-6 md:!p-8"
            data-reveal
          >
            <div className="flex flex-1 items-center justify-center">{measureVisual}</div>
            <div className="text-left">
              <h4 className="text-3xl font-[700] ">{content.measure.title}</h4>
              <p>{content.measure.body}</p>
            </div>
          </div>
        ) : (
          <div className="transform-card card-secondary transform-card--measure tranform-bg relative min-h-[430px]" data-reveal>
            <div className="card-content-bottom md:absolute bottom-10 right-5  sm:!p-0 ">
              <div className=" ml-auto w-[60%]">
                <h4 className="text-3xl font-[700] ">{content.measure.title}</h4>
                <p className=" justify-evenly ">{content.measure.body}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </section>
);

export default AfterReplySection;
