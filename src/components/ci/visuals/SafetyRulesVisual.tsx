import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./SafetyRulesVisual.css";

export interface SafetyRulesVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width; height follows its content. */
  className?: string;
}

type Speaker = "dealer" | "buyer" | "bot";

interface RuleLine {
  speaker: Speaker;
  /** Chat bubble text (Roman Urdu allowed here only). */
  text: string;
}

interface Rule {
  id: string;
  title: string;
  icon: ReactNode;
  lines: RuleLine[];
  /** Short outcome chip shown after the chat lines. */
  result: string;
}

/* Icons: CI line style (2px stroke, round caps) inside the CI feature-icon-wrapper tile. */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

/* Mock text: matches docs/website/product-facts.md section 2 (2.1, 2.2, 2.10). Illustrative only. */
const rules: Rule[] = [
  {
    id: "steps-back",
    title: "You reply, it steps back",
    icon: (
      <Icon>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </Icon>
    ),
    lines: [{ speaker: "dealer", text: "Ji, kal 11 baje aa jayein." }],
    result: "RightHand sends nothing. The chat is yours.",
  },
  {
    id: "no-bargain",
    title: "Never negotiates",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M5.6 5.6l12.8 12.8" />
      </Icon>
    ),
    lines: [
      { speaker: "buyer", text: "Final kitna karenge?" },
      { speaker: "bot", text: "Imran sahab khud yahan jawab denge." },
    ],
    result: "Bargaining goes to you",
  },
  {
    id: "eight-replies",
    title: "After 8 replies, hands over",
    icon: (
      <Icon>
        <path d="M4 12h12" />
        <path d="M12 7l5 5-5 5" />
        <path d="M20 5v14" />
      </Icon>
    ),
    lines: [],
    result: "9th message: chat goes to you",
  },
  {
    id: "automated",
    title: "Says it is automated if asked",
    icon: (
      <Icon>
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path d="M12 3v4" />
        <path d="M9 12.5h.01M15 12.5h.01" />
      </Icon>
    ),
    lines: [
      { speaker: "buyer", text: "Bot ho?" },
      { speaker: "bot", text: "Ji, main automated assistant hoon." },
    ],
    result: "Never claims to be human",
  },
  {
    id: "confirmed",
    title: "Only quotes confirmed demand",
    icon: (
      <Icon>
        <path d="M12 2.5l7.5 3v6c0 4.6-3.2 8.4-7.5 10-4.3-1.6-7.5-5.4-7.5-10v-6z" />
        <path d="M8.5 12l2.4 2.4 4.6-4.8" />
      </Icon>
    ),
    lines: [{ speaker: "bot", text: "Demand PKR 1.5 crore hai, confirmed aaj 6:10 pm. Token se pehle tak." }],
    result: "No confirmed demand, no figure",
  },
];

const REPLY_SLOTS = 9;

/**
 * SafetyRulesVisual: RightHand's guard rails, in the CI dark-card language
 * (PeaceOfMind feature cards: #4d526b cards, rgba(207,228,186,.2) icon tiles, 24px radii; TransformOrganization
 * staged rise and icon pop).
 *
 * What it shows: five rules, revealed one after another, each with a tiny proof: the dealer replies from his phone
 * and RightHand sends nothing; a "Final kitna karenge?" bargain goes to the owner; a reply counter fills 8 bot replies
 * and the 9th message hands the chat over; "Bot ho?" gets "Ji, main automated assistant hoon."; a price is quoted only
 * as a confirmed demand with its time. Tagged "Illustrative".
 * Where it is used: How it works: SplitNoteSection visual (right column, 523px wide slot on #353848).
 *
 * Motion: starts when an ancestor [data-reveal] gets .is-visible, or on its own IntersectionObserver (one pass with
 * every card started by ~1.3s, MOTION-SPEC budget; then two slow guard-light sweeps that stop, so nothing loops
 * forever without a pause control, WCAG 2.2.2). Server render and no-JS show the final frame; reduced motion shows the final frame.
 * SSR safe (window only inside useEffect).
 */
export const SafetyRulesVisual = ({ className = "" }: SafetyRulesVisualProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    setArmed(true);
    const revealParent = root.parentElement?.closest("[data-reveal]");
    if (revealParent?.classList.contains("is-visible")) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 15% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const state = `${armed ? " rh-safety-rules--armed" : ""}${active ? " rh-safety-rules--active" : ""}`;

  return (
    <div
      ref={rootRef}
      className={`rh-safety-rules ci-motion-own${state} ${className}`}
      role="img"
      aria-label="Illustrative: RightHand's rules. When you reply from your phone it sends nothing. It never negotiates and hands bargaining to you. After 8 replies to a buyer in a day, the 9th message goes to you. If asked, it says it is an automated assistant. It quotes only demand you confirmed, with the time."
    >
      <div className="rh-safety-rules-panel" aria-hidden="true">
        <div className="rh-safety-rules-head">
          <span className="rh-safety-rules-shield">
            <Icon>
              <path d="M12 2.5l7.5 3v6c0 4.6-3.2 8.4-7.5 10-4.3-1.6-7.5-5.4-7.5-10v-6z" />
            </Icon>
            <span className="rh-safety-rules-ring" />
          </span>
          <span className="rh-safety-rules-head-copy">
            <span className="rh-safety-rules-head-title">Rules RightHand never breaks</span>
            <span className="rh-safety-rules-head-sub">On your own WhatsApp number</span>
          </span>
          <span className="rh-safety-rules-tag">Illustrative</span>
        </div>

        <ol className="rh-safety-rules-list">
          {rules.map((rule, index) => (
            <li
              key={rule.id}
              className={`rh-safety-rules-card rh-safety-rules-card--${rule.id}`}
              style={{ "--rh-safety-rules-order": index } as CSSProperties}
            >
              <span className="rh-safety-rules-icon">{rule.icon}</span>
              <span className="rh-safety-rules-body">
                <span className="rh-safety-rules-title">
                  {rule.title}
                  <span className="rh-safety-rules-check">
                    <Icon>
                      <path d="M5 12.5l4.2 4.2L19 7" />
                    </Icon>
                  </span>
                </span>
                {rule.lines.length > 0 ? (
                  <span className="rh-safety-rules-chat">
                    {rule.lines.map((line, lineIndex) => (
                      <span
                        key={lineIndex}
                        className={`rh-safety-rules-bubble rh-safety-rules-bubble--${line.speaker}`}
                        style={{ "--rh-safety-rules-line": lineIndex } as CSSProperties}
                      >
                        <span className="rh-safety-rules-who">
                          {line.speaker === "dealer" ? "You" : line.speaker === "buyer" ? "Buyer" : "RightHand"}
                        </span>
                        {line.text}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="rh-safety-rules-meter">
                    {Array.from({ length: REPLY_SLOTS }, (_, slot) => (
                      <span
                        key={slot}
                        className={`rh-safety-rules-dot${slot === REPLY_SLOTS - 1 ? " rh-safety-rules-dot--handoff" : ""}`}
                        style={{ "--rh-safety-rules-dot": slot } as CSSProperties}
                      >
                        {slot === REPLY_SLOTS - 1 ? "9" : ""}
                      </span>
                    ))}
                    <span className="rh-safety-rules-meter-label">8 bot replies per buyer a day</span>
                  </span>
                )}
                <span className="rh-safety-rules-result">{rule.result}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default SafetyRulesVisual;
