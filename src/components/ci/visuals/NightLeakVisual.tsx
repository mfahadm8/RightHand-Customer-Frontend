import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./NightLeakVisual.css";

export interface NightLeakVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width; height follows its content. */
  className?: string;
}

interface LeakChat {
  id: string;
  initials: string;
  name: string;
  /** Buyer's message, Roman Urdu (chat bubble text). */
  message: string;
  time: string;
  lost?: boolean;
}

/* Mock chat text: listing details only, no performance figures. */
const chats: LeakChat[] = [
  {
    id: "ali",
    initials: "AR",
    name: "Ali",
    message: "DHA Phase 6, 10 marla plot abhi available hai?",
    time: "11:40 pm",
    lost: true,
  },
  {
    id: "sana",
    initials: "SK",
    name: "Sana",
    message: "Bahria Town 10 marla ki demand kya hai?",
    time: "1:10 am",
  },
  {
    id: "bilal",
    initials: "BA",
    name: "Bilal",
    message: "File ready hai? Aaj visit ho sakti hai?",
    time: "7:05 am",
  },
];

const SeenTicks = () => (
  <svg className="rh-night-leak-ticks" viewBox="0 0 18 11" aria-hidden="true">
    <path d="M1 6l3.2 3.2L11 2.2" />
    <path d="M7 9.2l.1.1L16.9 2.2" />
  </svg>
);

const MoonIcon = () => (
  <svg className="rh-night-leak-moon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
  </svg>
);

/**
 * NightLeakVisual: the leak RightHand fixes, in the CI "where revenue leaks" language
 * (Threatscape / DigitalFootprint: dark panel, coral for loss, staged reveal).
 *
 * What it shows: the dealer's WhatsApp overnight. Buyer messages at 11:40 pm, 1:10 am and 7:05 am
 * pile up with "Seen" ticks and no reply, a stale demand sits in his stock list (confirmed 12 days ago),
 * and the 11:40 pm buyer ends marked "Went to another dealer".
 * Where it is used: Home: WhatItDoesSection outcomeVisual (left top card media slot).
 *
 * Motion: starts when an ancestor [data-reveal] gets .is-visible, or on its own IntersectionObserver.
 * Server render and no-JS show the final frame; reduced motion shows the final frame. SSR safe.
 */
export const NightLeakVisual = ({ className = "" }: NightLeakVisualProps) => {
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const state = `${armed ? " rh-night-leak--armed" : ""}${active ? " rh-night-leak--active" : ""}`;

  return (
    <div
      ref={rootRef}
      className={`rh-night-leak${state} ${className}`}
      role="img"
      aria-label="Illustrative: three buyer messages at 11:40 pm, 1:10 am and 7:05 am are seen but not answered, a 12-day-old demand is still in the stock list, and the first buyer went to another dealer."
    >
      <div className="rh-night-leak-panel" aria-hidden="true">
        <div className="rh-night-leak-head">
          <span className="rh-night-leak-head-icon">
            <MoonIcon />
          </span>
          <span className="rh-night-leak-head-copy">
            <span className="rh-night-leak-head-title">Last night on WhatsApp</span>
            <span className="rh-night-leak-head-sub">11:40 pm to 9:30 am · no reply sent</span>
          </span>
          <span className="rh-night-leak-tag">Illustrative</span>
        </div>

        <ul className="rh-night-leak-list">
          {chats.map((chat, index) => (
            <li
              key={chat.id}
              className={`rh-night-leak-row${chat.lost ? " rh-night-leak-row--lost" : ""}`}
              style={{ "--rh-night-leak-order": index } as CSSProperties}
            >
              <span className="rh-night-leak-avatar">{chat.initials}</span>
              <span className="rh-night-leak-body">
                <span className="rh-night-leak-meta">
                  <span className="rh-night-leak-name">{chat.name}</span>
                  <span className="rh-night-leak-time">{chat.time}</span>
                </span>
                <span className="rh-night-leak-bubble">{chat.message}</span>
                <span className="rh-night-leak-seen">
                  <SeenTicks />
                  Seen · no reply
                </span>
                {chat.lost ? <span className="rh-night-leak-lost">Went to another dealer</span> : null}
              </span>
            </li>
          ))}
        </ul>

        <div className="rh-night-leak-stale">
          <span className="rh-night-leak-stale-label">Stock list</span>
          <span className="rh-night-leak-stale-unit">#15 Bahria Town 5 marla · demand 85 lakh</span>
          <span className="rh-night-leak-stale-age">confirmed 12 days ago</span>
        </div>
      </div>
    </div>
  );
};

export default NightLeakVisual;
