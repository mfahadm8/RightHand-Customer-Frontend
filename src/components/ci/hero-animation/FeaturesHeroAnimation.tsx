import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./FeaturesHeroAnimation.css";

export interface FeaturesHeroAnimationProps {
  /**
   * Freeze the loop at this second (CI ?ciHeroTime equivalent): sets the delay to -(seek % duration)s and pauses.
   * Used for static frames. Omit to play.
   */
  seek?: number;
  className?: string;
}

/** Loop length in seconds. Keep in sync with the 24s in FeaturesHeroAnimation.css. */
export const FEATURES_HERO_DURATION = 24;

type Label = "replied" | "confirmed" | "handed";

interface Row {
  id: number;
  initials: string;
  name: string;
  time: string;
  unread: number;
  before: string;
  after?: string;
  label?: Label;
  saved?: boolean;
}

/* Mock chat text. Roman Urdu stays inside the chat mock; behaviour matches product-facts.md section 2. */
const ROWS: Row[] = [
  {
    id: 1,
    initials: "U",
    name: "Usman",
    time: "10:31",
    unread: 2,
    before: "Bahria Town 5 marla plot hai?",
    after: "Ji, kis block mein chahiye?",
    label: "replied",
  },
  {
    id: 2,
    initials: "S",
    name: "Sana",
    time: "10:36",
    unread: 1,
    before: "#12 abhi bhi 1.5 cr hai?",
    after: "Demand PKR 1.5 crore, aaj 10:42 am confirm hui, token se pehle tak.",
    label: "confirmed",
  },
  {
    id: 3,
    initials: "A",
    name: "Ali",
    time: "10:44",
    unread: 3,
    before: "Final kya hai? Thora kam karo",
    after: "Imran sahab khud yahan jawab denge.",
    label: "handed",
  },
  {
    id: 4,
    initials: "B",
    name: "Bilal",
    time: "10:52",
    unread: 1,
    before: "Gulberg 1 kanal rent pe chahiye",
    after: "Ji, kab tak shift karna hai?",
    label: "replied",
  },
  {
    id: 5,
    initials: "K",
    name: "Kashif bhai",
    time: "10:55",
    unread: 1,
    before: "Kal milte hain office pe",
    saved: true,
  },
];

const LABEL_TEXT: Record<Label, string> = {
  replied: "replied",
  confirmed: "confirmed",
  handed: "handed to you",
};

const COUNTS = [8, 6, 5, 2, 1];

const STATUS = [
  "8 unread messages",
  "Waiting 6 minutes for you first",
  "Replied: one question at a time",
  "Asking you: #12 still PKR 1.5 crore?",
  "You tapped Haan. Demand sent with its time",
  "Bargaining goes to you, with a short card",
  "Replied after your 6 minutes",
  "Saved contacts stay yours",
];

/**
 * FeaturesHeroAnimation (owned by hero-features; see docs/website/build-contract.md and docs/website/motion/features.md).
 *
 * What it shows: the dealer's own WhatsApp Business inbox with unread buyer chats. They are handled one by one
 * (badges drop, the unread count falls): Usman is "replied" after the dealer's 6-minute wait, Sana's price question
 * triggers a one-tap ask to the dealer ([Haan] tapped) and becomes "confirmed", Ali's bargaining is "handed to you"
 * with the handoff card, Bilal is "replied". The saved contact (Kashif bhai) is never answered: it stays his.
 * Where it is used: Features: PageHeroSection visual (light panel).
 *
 * Technique: CI hero (CallsInsightHeroAnimation) one shared 24s CSS clock, steps() gates for stacked states,
 * cqw sizing on a 422/634 stage, `seek` freezes a frame. Root carries `ci-motion-own`; under reduced motion the
 * CSS seeks to the resolved frame (21s). A pause button (aria-pressed, same pattern as JourneyStepsAnimation) stops
 * the loop (WCAG 2.2.2), and it pauses itself off screen. SSR safe: browser APIs only inside useEffect.
 */
export const FeaturesHeroAnimation = ({ seek, className = "" }: FeaturesHeroAnimationProps) => {
  const hasSeek = typeof seek === "number" && Number.isFinite(seek) && seek >= 0;
  const shellRef = useRef<HTMLElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const node = shellRef.current;
    if (hasSeek || !node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0 });
    io.observe(node);
    return () => io.disconnect();
  }, [hasSeek]);

  const paused = hasSeek || userPaused || offscreen;
  const stageStyle = {
    "--rhfh-delay": hasSeek ? `${-(seek % FEATURES_HERO_DURATION)}s` : "0s",
    "--rhfh-play": paused ? "paused" : "running",
  } as CSSProperties;

  return (
    <figure ref={shellRef} className={`rhfh-shell ci-motion-own ${className}`}>
      {!hasSeek && (
        <button
          type="button"
          className="rhfh-pause"
          aria-pressed={userPaused}
          aria-label={userPaused ? "Play animation" : "Pause animation"}
          onClick={() => setUserPaused((value) => !value)}
        >
          <span aria-hidden="true">{userPaused ? "▶" : "❚❚"}</span>
        </button>
      )}
      <div
        className="rhfh-stage"
        style={stageStyle}
        role="img"
        aria-label="Illustration: a dealer's WhatsApp Business inbox with eight unread messages. After his 6-minute wait, Usman gets a reply. Sana asks a price, so the dealer gets a one-tap check, taps Haan, and Sana gets the confirmed demand. Ali wants to bargain, so the chat is handed to the dealer with a short card. Bilal gets a reply. The saved contact is left for the dealer."
      >
        <span className="rhfh-capsule rhfh-a" aria-hidden="true" />

        <span className="rhfh-tag" aria-hidden="true">Illustrative</span>

        <div className="rhfh-inbox rhfh-a" aria-hidden="true">
          <div className="rhfh-head">
            <span className="rhfh-head-copy">
              <small>Your number</small>
              <b>WhatsApp Business</b>
            </span>
            <span className="rhfh-count">
              {COUNTS.map((n, i) => (
                <em key={n} className={`rhfh-a rhfh-count-${i}`}>
                  {n} unread
                </em>
              ))}
            </span>
          </div>

          <ul className="rhfh-rows">
            {ROWS.map((row) => (
              <li key={row.id} className={`rhfh-row rhfh-row-${row.id}${row.saved ? " rhfh-row--saved" : ""}`}>
                <span className={`rhfh-hl rhfh-a rhfh-hl-${row.id}`} />
                <i className="rhfh-avatar">{row.initials}</i>
                <span className="rhfh-main">
                  <span className="rhfh-line">
                    <b>{row.name}</b>
                    {row.label && (
                      <em className={`rhfh-label rhfh-label--${row.label} rhfh-a rhfh-label-${row.id}`}>
                        {LABEL_TEXT[row.label]}
                      </em>
                    )}
                    {row.saved && <em className="rhfh-label rhfh-label--saved">saved contact</em>}
                  </span>
                  <span className="rhfh-preview">
                    <span className={row.after ? `rhfh-a rhfh-old-${row.id}` : undefined}>{row.before}</span>
                    {row.after && <span className={`rhfh-new rhfh-a rhfh-new-${row.id}`}>{row.after}</span>}
                  </span>
                </span>
                <span className="rhfh-meta">
                  <small>{row.time}</small>
                  <i className={`rhfh-badge${row.after ? ` rhfh-a rhfh-badge-${row.id}` : ""}`}>{row.unread}</i>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rhfh-toast rhfh-toast--ask rhfh-a" aria-hidden="true">
          <small>RightHand to you</small>
          <p>Buyer waiting: #12 DHA 6, 10 marla still PKR 1.5 crore?</p>
          <span className="rhfh-buttons">
            <b className="rhfh-a rhfh-tap">Haan</b>
            <b>Rate badla</b>
            <b>Bik gaya</b>
          </span>
        </div>

        <div className="rhfh-toast rhfh-toast--handoff rhfh-a" aria-hidden="true">
          <small>Handed to you</small>
          <p>Ali (…4521): DHA 6, 10 marla, ~1.5 crore cash, Sat visit.</p>
          <span className="rhfh-buttons">
            <b className="rhfh-strong">Main sambhalta hoon</b>
            <b>Bot continue</b>
          </span>
        </div>

        <div className="rhfh-status" aria-hidden="true">
          <i className="rhfh-dot" />
          <span className="rhfh-status-stack">
            {STATUS.map((s, i) => (
              <span key={s} className={`rhfh-a rhfh-status-${i}`}>
                {s}
              </span>
            ))}
          </span>
        </div>
      </div>
    </figure>
  );
};

export default FeaturesHeroAnimation;
