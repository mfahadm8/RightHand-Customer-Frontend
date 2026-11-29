import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./NightLeakVisual.css";

export interface NightLeakVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width; height follows its content. */
  className?: string;
}

interface NightChat {
  id: string;
  initials: string;
  name: string;
  /** Buyer's message, Roman Urdu (chat bubble text). */
  message: string;
  time: string;
  /** RightHand's reply on the dealer's number (Roman Urdu, product behaviour from product-facts.md 2.1-2.3). */
  reply: string;
  /** Small status chip under the reply. */
  note: string;
  /** "hold" = no confirmed demand, so no figure goes out and the dealer gets one tap. */
  kind: "quote" | "hold" | "ask";
}

/*
 * Mock chat text: listing details only, no performance figures. Every line follows the product:
 * - at night (23:00-09:30) it replies about 15 seconds after the buyer (facts 2.1);
 * - a figure goes out only when the unit was confirmed in the last 2 days, as "demand" with its confirm time (2.2);
 * - otherwise the buyer hears it is being confirmed and the dealer gets one tap (2.2, 2.3);
 * - it introduces itself as the business's assistant and asks one question at a time (2.1).
 */
const chats: NightChat[] = [
  {
    id: "ali",
    initials: "AR",
    name: "Ali",
    message: "DHA Phase 6, 10 marla plot abhi available hai?",
    time: "11:40 pm",
    reply: "Ji, main Imran Estate ka assistant hoon. Demand PKR 1.5 crore hai, confirmed aaj 6:10 pm. Cash ya instalments?",
    note: "Replied in 15 sec",
    kind: "quote",
  },
  {
    id: "sana",
    initials: "SK",
    name: "Sana",
    message: "Bahria Town 10 marla ki demand kya hai?",
    time: "1:10 am",
    reply: "Ji, main owner se confirm karke yahin batata hoon.",
    note: "No figure. You get one tap.",
    kind: "hold",
  },
  {
    id: "bilal",
    initials: "BA",
    name: "Bilal",
    message: "File ready hai? Aaj visit ho sakti hai?",
    time: "7:05 am",
    reply: "Ji. Kis area aur size ki file chahiye?",
    note: "Replied in 15 sec",
    kind: "ask",
  },
];

const ReplyTicks = () => (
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
 * NightLeakVisual (kept name for imports): "Replies when you're busy", in the CI dark-panel language
 * (Threatscape / DigitalFootprint: #232323 panel, 24px radii, staged reveal), now showing the fix, not the leak.
 *
 * What it shows: the dealer's WhatsApp overnight. Buyers write at 11:40 pm, 1:10 am and 7:05 am; RightHand answers
 * each about 15 seconds later on his number. Ali's unit was confirmed at 6:10 pm, so he hears the demand with its
 * confirm time; Sana's unit was not confirmed in 2 days, so she hears "confirming" and no figure goes out; Bilal
 * gets one qualifying question. A strip shows the day rule: it waits 6 minutes for the dealer first.
 * QA round 2: the old frame showed "Seen · no reply" and "Went to another dealer", which contradicted the card title
 * ("Replies when you're busy") and repeated the leak section; the stale stock row was also the wrong unit (5 marla).
 * Where it is used: Home: WhatItDoesSection outcomeVisual (left top card media slot).
 *
 * Motion: starts when the panel is about to scroll in (own IntersectionObserver, threshold 0, rootMargin 15%);
 * every row has started within ~1.3s. Server render, no-JS and reduced motion show the final frame. SSR safe.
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
      { threshold: 0, rootMargin: "0px 0px 15% 0px" },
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
      aria-label="Illustrative: three buyers write at 11:40 pm, 1:10 am and 7:05 am. RightHand replies to each about 15 seconds later on your number. Only a demand you confirmed goes out; where none is confirmed, the buyer hears you are checking and you get one tap. By day it waits 6 minutes for you first."
    >
      <div className="rh-night-leak-panel" aria-hidden="true">
        <div className="rh-night-leak-head">
          <span className="rh-night-leak-head-icon">
            <MoonIcon />
          </span>
          <span className="rh-night-leak-head-copy">
            <span className="rh-night-leak-head-title">Last night on your WhatsApp</span>
            <span className="rh-night-leak-head-sub">11 pm to 9:30 am · replies in about 15 sec</span>
          </span>
          <span className="rh-night-leak-tag">Illustrative</span>
        </div>

        <ul className="rh-night-leak-list">
          {chats.map((chat, index) => (
            <li
              key={chat.id}
              className={`rh-night-leak-row rh-night-leak-row--${chat.kind}`}
              style={{ "--rh-night-leak-order": index } as CSSProperties}
            >
              <span className="rh-night-leak-avatar">{chat.initials}</span>
              <span className="rh-night-leak-body">
                <span className="rh-night-leak-meta">
                  <span className="rh-night-leak-name">{chat.name}</span>
                  <span className="rh-night-leak-time">{chat.time}</span>
                </span>
                <span className="rh-night-leak-bubble">{chat.message}</span>
                <span className="rh-night-leak-reply">
                  {chat.reply}
                  <ReplyTicks />
                </span>
                <span className="rh-night-leak-note">{chat.note}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="rh-night-leak-day">
          <span className="rh-night-leak-day-label">By day</span>
          <span className="rh-night-leak-day-text">It waits 6 min for your reply first.</span>
          <span className="rh-night-leak-day-end">You reply, it stays quiet</span>
        </div>
      </div>
    </div>
  );
};

export default NightLeakVisual;
