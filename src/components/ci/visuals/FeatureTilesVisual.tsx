import { useId, type ReactNode } from "react";
import { useVisualReveal } from "./useVisualReveal";
import { armedClass, useArmed } from "./useArmed";
import "./FeatureTilesVisual.css";

export interface FeatureTilesVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect. */
  className?: string;
}

/**
 * FeatureTilesVisual: seven small animated tiles, one per built feature group, in the Calls Insight
 * dark card language (UnlockInsights insight-card, ShowMeProof #353848 cards, chat-in / bar-pop reveal curves).
 *
 * What it shows (product-facts.md section 2, built features only):
 *  1. Replies in your style, on your own number (2.1): a typing indicator becomes one qualifying question.
 *  2. One-tap confirm (2.3): "Still PKR 1.5 crore?" with [Haan] [Rate badla] [Bik gaya]; Haan is tapped.
 *  3. Confirmed demand (2.2): "Demand PKR 1.5 crore, confirmed 6:10 pm, token se pehle tak".
 *  4. Handoff card (2.10): "Ali (…4521): DHA 6, 10 marla, ~1.5 crore cash, Sat visit." [Main sambhalta hoon].
 *  5. Hot list (2.5): appears when the dealer types `hot` (not pushed by itself); bars of the most-asked units.
 *  6. Buyer matching (2.9): "N buyers ne milta julta poocha tha — 'buyers 12' likhein".
 *  7. Undo (2.4): a 10-minute ring and "Wapas kar diya."
 * Tagged "Illustrative". Mock text is listing details only, never performance figures.
 * Where it is used: Features FeatureRowsSection row "answer".
 *
 * Motion: one-shot. Starts when its own [data-reveal] stage gets .is-visible (useScrollReveal scoped to this
 * instance) or when an ancestor [data-reveal] is visible. Reduced motion shows the final frame.
 * SSR safe: nothing reads window/document during render. Inline SVG only.
 */
export const FeatureTilesVisual = ({ className = "" }: FeatureTilesVisualProps) => {
  const id = useId();
  const armed = useArmed();
  useVisualReveal(`[data-rh-feature-tiles="${id}"]`);

  return (
    <figure
      className={`rh-feature-tiles${armedClass(armed)} ${className}`}
      data-rh-feature-tiles={id}
      aria-label="Illustrative: seven RightHand features. Replies to buyers in your style on your own number, one-tap stock confirm, quotes only confirmed demand, a handoff card for warm buyers, a hot list when you type hot, buyer matching for new stock, and a 10-minute undo."
    >
      <div className="rh-feature-tiles-stage" data-reveal aria-hidden="true">
        <span className="rh-feature-tiles-tag">Illustrative</span>

        <div className="rh-feature-tiles-card">
          <div className="rh-feature-tiles-head">
            <span className="rh-feature-tiles-logo">RH</span>
            <strong>RightHand</strong>
            <span className="rh-feature-tiles-status">On your number</span>
          </div>

          <div className="rh-feature-tiles-grid">
            {/* 1. Replies in your style */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--reply">
              <TileHead icon={<ChatIcon />} title="Replies in your style" note="On your own number" />
              <div className="rh-feature-tiles-reply">
                <span className="rh-feature-tiles-typing">
                  <i />
                  <i />
                  <i />
                </span>
                <p className="rh-feature-tiles-bubble rh-feature-tiles-bubble--out">
                  Ji, DHA 6 mein 10 marla hai. Budget kitna hai?
                </p>
              </div>
            </div>

            {/* 2. One-tap confirm */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--confirm">
              <TileHead icon={<TapIcon />} title="One-tap confirm" note="Asks you first" />
              <p className="rh-feature-tiles-bubble rh-feature-tiles-bubble--in">#12 still PKR 1.5 crore?</p>
              <div className="rh-feature-tiles-buttons">
                <span className="rh-feature-tiles-btn rh-feature-tiles-btn--tap">Haan</span>
                <span className="rh-feature-tiles-btn">Rate badla</span>
                <span className="rh-feature-tiles-btn">Bik gaya</span>
              </div>
            </div>

            {/* 3. Confirmed demand */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--demand">
              <TileHead icon={<TagIcon />} title="Confirmed demand" note="Never a guess" />
              <div className="rh-feature-tiles-demand">
                <span className="rh-feature-tiles-demand-amount">PKR 1.5 crore</span>
                <span className="rh-feature-tiles-demand-meta">
                  <CheckBadge /> demand, confirmed 6:10 pm
                </span>
                <span className="rh-feature-tiles-demand-foot">token se pehle tak</span>
              </div>
            </div>

            {/* 4. Handoff card */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--handoff">
              <TileHead icon={<HandIcon />} title="Handoff card" note="Warm buyer, to you" />
              <div className="rh-feature-tiles-handoff">
                <p>
                  <b>Ali (…4521):</b> DHA 6, 10 marla, ~1.5 crore cash, Sat visit.
                </p>
                <span className="rh-feature-tiles-btn rh-feature-tiles-btn--wide">Main sambhalta hoon</span>
              </div>
            </div>

            {/* 5. Hot list */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--hot">
              <TileHead icon={<FlameIcon />} title="Hot list" note="Type hot any time" />
              <div className="rh-feature-tiles-hot">
                <span className="rh-feature-tiles-cmd">hot</span>
                <div className="rh-feature-tiles-bars">
                  {HOT_ROWS.map(([unit, asks]) => (
                    <span key={unit} className="rh-feature-tiles-bar-row">
                      <em>{unit}</em>
                      <span className="rh-feature-tiles-track">
                        <span className="rh-feature-tiles-bar" style={{ width: `${(asks / 4) * 100}%` }} />
                      </span>
                      <small>
                        {asks} {asks === 1 ? "buyer" : "buyers"}
                      </small>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 6. Buyer matching */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--match">
              <TileHead icon={<MatchIcon />} title="Buyer matching" note="New stock, past buyers" />
              <MatchArt />
              <p className="rh-feature-tiles-bubble rh-feature-tiles-bubble--in rh-feature-tiles-bubble--small">
                2 buyers ne milta julta poocha tha — 'buyers 12' likhein
              </p>
            </div>

            {/* 7. Undo */}
            <div className="rh-feature-tiles-tile rh-feature-tiles-tile--undo">
              <TileHead icon={<UndoIcon />} title="Undo" note="10 minutes to take it back" />
              <div className="rh-feature-tiles-undo">
                <svg className="rh-feature-tiles-ring" viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="18" className="rh-feature-tiles-ring-track" />
                  <circle cx="22" cy="22" r="18" className="rh-feature-tiles-ring-fill" />
                  <text x="22" y="26" textAnchor="middle">10</text>
                </svg>
                <span className="rh-feature-tiles-btn">Undo</span>
                <p className="rh-feature-tiles-bubble rh-feature-tiles-bubble--in">Wapas kar diya.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};

/** Same units and buyer counts as the DemandBarsVisual hot list (one shared mock fixture). */
const HOT_ROWS = [
  ["#12", 4],
  ["#15", 3],
  ["#08", 2],
  ["#21", 1],
] as const;

const TileHead = ({ icon, title, note }: { icon: ReactNode; title: string; note: string }) => (
  <div className="rh-feature-tiles-tile-head">
    <span className="rh-feature-tiles-icon">{icon}</span>
    <span>
      <strong>{title}</strong>
      <small>{note}</small>
    </span>
  </div>
);

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const ChatIcon = () => (
  <svg {...svgProps}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 10h8M8 13h5" />
  </svg>
);
const TapIcon = () => (
  <svg {...svgProps}>
    <path d="M9 11V5a2 2 0 0 1 4 0v6" />
    <path d="M13 9a2 2 0 0 1 4 0v2a2 2 0 0 1 3 1.7V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L5 14a1.8 1.8 0 0 1 3-2l1 1.5" />
  </svg>
);
const TagIcon = () => (
  <svg {...svgProps}>
    <path d="M3 12V4h8l10 10-8 8z" />
    <circle cx="7.5" cy="8.5" r="1.5" />
  </svg>
);
const HandIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M7 10h6M7 14h10" />
  </svg>
);
const FlameIcon = () => (
  <svg {...svgProps}>
    <path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 2 2s-.5-4 1-7z" />
  </svg>
);
const MatchIcon = () => (
  <svg {...svgProps}>
    <circle cx="7" cy="8" r="3" />
    <circle cx="17" cy="16" r="3" />
    <path d="M9.5 10l5 4" />
  </svg>
);
const UndoIcon = () => (
  <svg {...svgProps}>
    <path d="M9 7L4 12l5 5" />
    <path d="M4 12h10a5 5 0 0 1 0 10h-3" />
  </svg>
);
const CheckBadge = () => (
  <svg className="rh-feature-tiles-check" viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="7" />
    <path d="M5 8.2l2 2 4-4.2" />
  </svg>
);

/** New unit in the middle, three past buyers around it; two of them light up as matches. */
const MatchArt = () => (
  <svg className="rh-feature-tiles-match" viewBox="0 0 160 52">
    <path className="rh-feature-tiles-match-line rh-feature-tiles-match-line--1" d="M80 26 L28 14" />
    <path className="rh-feature-tiles-match-line rh-feature-tiles-match-line--2" d="M80 26 L132 14" />
    <path className="rh-feature-tiles-match-line rh-feature-tiles-match-line--off" d="M80 26 L132 42" />
    <circle className="rh-feature-tiles-match-buyer rh-feature-tiles-match-buyer--1" cx="28" cy="14" r="8" />
    <circle className="rh-feature-tiles-match-buyer rh-feature-tiles-match-buyer--2" cx="132" cy="14" r="8" />
    <circle className="rh-feature-tiles-match-buyer rh-feature-tiles-match-buyer--off" cx="132" cy="42" r="7" />
    <rect className="rh-feature-tiles-match-unit" x="64" y="14" width="32" height="24" rx="7" />
    <text className="rh-feature-tiles-match-label" x="80" y="30" textAnchor="middle">
      #12
    </text>
  </svg>
);

export default FeatureTilesVisual;
