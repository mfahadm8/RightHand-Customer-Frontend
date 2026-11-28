import { useEffect, useRef, useState, type CSSProperties } from "react";
import faceOutline from "@/assets/ci/security/123_2004.svg";
import icon1 from "@/assets/ci/security/I123_2010_5699_61102_5699_64308.svg";
import icon2 from "@/assets/ci/security/I123_2005_5699_61102_5699_64312.svg";
import icon3 from "@/assets/ci/security/I123_2006_5699_61102.svg";
import icon4 from "@/assets/ci/security/I123_2008_5699_61102.svg";
import icon5 from "@/assets/ci/security/I123_2009_5699_61102_5699_64316.svg";
import icon6 from "@/assets/ci/security/I123_2016_5699_61102.svg";
import icon7 from "@/assets/ci/security/I123_2007_5699_61102_5699_64322.svg";
import icon8 from "@/assets/ci/security/I123_2017_5699_61102.svg";
import type { LeakRadialContent } from "@/content/site/v2/types";

/** CI icon order; item i gets ICONS[i % 8]. */
const ICONS = [icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8];

export interface LeakRadialSectionProps {
  content: LeakRadialContent;
  id?: string;
}

/** Ported from Calls Insight security/components/DigitalFootprint (radial graph; classes unchanged). Built for 8 items. */
export const LeakRadialSection = ({ content, id = "leaks" }: LeakRadialSectionProps) => {
  const graphRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) return;
    if (!("IntersectionObserver" in window)) {
      setIsActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 },
    );
    observer.observe(graph);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} className="sec-footprint-section">
      <div className="sec-footprint-container">
        <div className="sec-footprint-header">
          <p className="sec-footprint-subtitle">{content.eyebrow}</p>
          <h2 className="sec-footprint-title">{content.title}</h2>
          <p className="sec-footprint-description">{content.description}</p>
        </div>

        <div className="sec-footprint-graph-wrapper">
          <div className={`sec-footprint-graph${isActive ? " sec-footprint-graph--active" : ""}`} ref={graphRef}>
            <div className="sec-center-node">
              <div className="sec-center-pulse"></div>
              <img src={faceOutline} alt={content.centerLabel} className="sec-center-icon" />
            </div>
            <ul aria-label={content.centerLabel}>
              {content.items.map((item, index) => {
                const angle = (2 * Math.PI * index) / content.items.length - Math.PI / 2;
                const connectorAngle = (angle * 180) / Math.PI;
                return (
                  <li
                    key={item.id}
                    className="sec-threat-card"
                    style={
                      {
                        "--angle": `${angle}rad`,
                        "--connector-angle": `${connectorAngle}deg`,
                        "--threat-order": index,
                      } as CSSProperties
                    }
                  >
                    <div className="sec-threat-connector -z-10"></div>
                    <div className="sec-threat-content">
                      <div className="sec-threat-icon-bg">
                        <img src={ICONS[index % ICONS.length]} alt="" className="sec-threat-icon" />
                      </div>
                      <p className="sec-threat-label">{item.label}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeakRadialSection;
