import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeftRight,
  Banknote,
  CalendarX,
  CircleCheck,
  HardHat,
  Handshake,
  History,
  ListOrdered,
  MessageCircle,
  Moon,
  Ruler,
  Smartphone,
  Stamp,
  TrendingDown,
  UserX,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { LeakRadialContent } from "@/content/site/v2/types";

/**
 * RH: one icon per item id, matched to its label (CI's security icons, a bug, a padlock, wifi, did not fit).
 * Ids come from content (home leaks, how-it-works handles); an unknown id falls back to a chat bubble.
 */
const ICONS: Record<string, LucideIcon> = {
  night: Moon,
  site: HardHat,
  "old-rate": History,
  sold: Stamp,
  "many-dealers": Users,
  sunday: CalendarX,
  warm: UserX,
  "price-drop": TrendingDown,
  "first-reply": Moon,
  questions: Ruler,
  confirm: CircleCheck,
  demand: Banknote,
  handoff: Handshake,
  hot: ListOrdered,
  match: ArrowLeftRight,
};

export interface LeakRadialSectionProps {
  content: LeakRadialContent;
  id?: string;
}

/**
 * Ported from Calls Insight security/components/DigitalFootprint (radial graph; classes unchanged). Built for 8 items.
 * RH: the centre shows a phone with a chat bubble and the centre label (CI's face art did not load and meant
 * nothing here), and each card's icon matches its label.
 */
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
            <div className="sec-center-node rh-center-node">
              <div className="sec-center-pulse"></div>
              <span className="rh-center-glyph" aria-hidden="true">
                <Smartphone strokeWidth={1.6} />
                <MessageCircle className="rh-center-glyph-bubble" strokeWidth={2} />
              </span>
              <p className="sec-center-label">{content.centerLabel}</p>
            </div>
            <ul aria-label={content.centerLabel}>
              {content.items.map((item, index) => {
                const angle = (2 * Math.PI * index) / content.items.length - Math.PI / 2;
                const connectorAngle = (angle * 180) / Math.PI;
                const Icon = ICONS[item.id] ?? MessageCircle;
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
                        <Icon className="sec-threat-icon rh-threat-icon" strokeWidth={1.75} aria-hidden="true" />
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
