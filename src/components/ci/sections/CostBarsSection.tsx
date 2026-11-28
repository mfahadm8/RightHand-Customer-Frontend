import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis } from "recharts";
import monsterImg1 from "@/assets/ci/security/123_2036.svg";
import monsterImg2 from "@/assets/ci/security/123_2046.svg";
import monsterImg3 from "@/assets/ci/security/123_2047.svg";
import monsterEyes from "@/assets/ci/security/123_2055.svg";
import type { CostBarsContent } from "@/content/site/v2/types";

type BarShapeProps = { fill?: string; height?: number; index?: number; width?: number; x?: number; y?: number };

/** CI RevenueBarShape: a path with a 28px top radius; .sec-revenue-bar--active triggers the rise keyframes. */
const RevenueBarShape = ({ animate, fill = "url(#normalGradient)", height = 0, index = 0, width = 0, x = 0, y = 0 }: BarShapeProps & { animate: boolean }) => {
  const radius = Math.min(28, width / 2, height);
  const path = [
    `M ${x} ${y + radius}`,
    `Q ${x} ${y} ${x + radius} ${y}`,
    `H ${x + width - radius}`,
    `Q ${x + width} ${y} ${x + width} ${y + radius}`,
    `V ${y + height}`,
    `H ${x}`,
    "Z",
  ].join(" ");
  return (
    <path
      d={path}
      fill={fill}
      className={animate ? "sec-revenue-bar sec-revenue-bar--active" : "sec-revenue-bar"}
      style={{ "--bar-order": index } as CSSProperties}
    />
  );
};

export interface CostBarsSectionProps {
  content: CostBarsContent;
  id?: string;
}

/**
 * Ported from Calls Insight security/components/Threatscape. Port fixes: the chart height is CSS
 * (window.innerWidth during render crashed the prerender) and the global click/blur handler is dropped.
 * Bar heights are illustrative; values are never shown.
 */
export const CostBarsSection = ({ content, id = "cost" }: CostBarsSectionProps) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setAnimate(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (chartRef.current) observer.observe(chartRef.current);
    return () => observer.disconnect();
  }, []);

  const data = content.bars.map((bar) => ({ year: bar.label, value: bar.value }));

  return (
    <section id={id} className="sec-threatscape-section">
      <div className="sec-threatscape-container">
        <div className="sec-threatscape-header">
          <p className="sec-threatscape-subtitle">{content.eyebrow}</p>
          <h2 className="sec-threatscape-title">{content.title}</h2>
          <p className="sec-threatscape-description">{content.description}</p>
        </div>

        <div className="sec-threatscape-chart-area" ref={chartRef}>
          <div className="sec-monster-bg" aria-hidden="true">
            <img src={monsterImg1} className="sec-monster-img-1" alt="" />
            <img src={monsterImg2} className="sec-monster-img-2" alt="" />
            <img src={monsterImg3} className="sec-monster-img-3" alt="" />
            <img src={monsterEyes} className="sec-monster-eyes" alt="" />
          </div>

          <div className="sec-info-box">
            <p>{content.infoBox}</p>
          </div>

          <div className="recharts-wrapper-fix w-full h-[450px] sm:h-[700px]" role="img" aria-label={content.chartLabel}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 50, bottom: 50, left: 0, right: 0 }}>
                <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 14 }} axisLine={false} tickLine={false} />
                <Bar
                  dataKey="value"
                  radius={[28, 28, 0, 0]}
                  isAnimationActive={false}
                  barSize={56}
                  shape={(props: BarShapeProps) => <RevenueBarShape {...props} animate={animate} />}
                >
                  {data.map((entry) => (
                    <Cell key={entry.year} fill="url(#normalGradient)" className="normal-bar" />
                  ))}
                </Bar>
                <defs>
                  <linearGradient id="normalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dc425f" />
                    <stop offset="100%" stopColor="#6c1b2a" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="sec-stats-highlight">
            <div className="sec-stats-number-container">
              <p>{content.highlight.kicker}</p>
              <h3 className="sec-countdown-number">{content.highlight.text}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostBarsSection;
