import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./HomeChatPanel.css";

export interface HomeChatRow {
  initials: string;
  name: string;
  time: string;
  /** The buyer's message (Roman Urdu: chat mockup text). */
  message: string;
  reply: { text: string; meta: string; held?: boolean };
}

export interface HomeChatPanelProps {
  title: string;
  sub: string;
  icon: "moon" | "shield";
  rows: HomeChatRow[];
  strip?: { label: string; text: string };
  /** One-sentence text equivalent for screen readers. */
  label: string;
  className?: string;
}

const Icon = ({ kind }: { kind: HomeChatPanelProps["icon"] }) =>
  kind === "moon" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-1.2 14.2-3.6-3.6 1.4-1.4 2.2 2.2 5-5 1.4 1.4-6.4 6.4Z" />
    </svg>
  );

/**
 * HomeChatPanel: a home-only chat mockup in the same CI dark panel language as NightLeakVisual (same panel, rows,
 * avatars and strip), showing buyer messages and what RightHand sent back on the dealer's number.
 * Where it is used: Home WhatItDoesSection outcome card ("Replies when you're busy") and the Home proof section
 * ("Every quote says when you confirmed it"). Configs: homeChatPanels.ts. Tagged "Illustrative".
 *
 * Motion: one pass on its own IntersectionObserver, inside the MOTION-SPEC budget. Server render, no-JS and
 * reduced motion show the final frame. SSR safe: browser APIs only in the effect.
 */
export const HomeChatPanel = ({ title, sub, icon, rows, strip, label, className = "" }: HomeChatPanelProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // Only hide the rows if the panel is still below the fold; never blank something already on screen.
    if (root.getBoundingClientRect().top < window.innerHeight) return;
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 20% 0px" },
    );
    observer.observe(root);
    const fallback = window.setTimeout(() => setActive(true), 2000);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const state = `${armed ? " rh-hchat--armed" : ""}${active ? " rh-hchat--active" : ""}`;

  return (
    <div ref={rootRef} className={`rh-hchat${state} ${className}`} role="img" aria-label={label}>
      <div className="rh-hchat-panel" aria-hidden="true">
        <div className="rh-hchat-head">
          <span className="rh-hchat-head-icon">
            <Icon kind={icon} />
          </span>
          <span className="rh-hchat-head-copy">
            <span className="rh-hchat-title">{title}</span>
            <span className="rh-hchat-sub">{sub}</span>
          </span>
          <span className="rh-hchat-tag">Illustrative</span>
        </div>
        <ul className="rh-hchat-list">
          {rows.map((row, index) => (
            <li key={row.name} className="rh-hchat-row" style={{ "--rh-hchat-order": index } as CSSProperties}>
              <span className="rh-hchat-avatar">{row.initials}</span>
              <span className="rh-hchat-body">
                <span className="rh-hchat-meta">
                  <span className="rh-hchat-name">{row.name}</span>
                  <span className="rh-hchat-time">{row.time}</span>
                </span>
                <span className="rh-hchat-bubble">{row.message}</span>
                <span className={`rh-hchat-reply${row.reply.held ? " rh-hchat-reply--held" : ""}`}>
                  {row.reply.text}
                  <small>{row.reply.meta}</small>
                </span>
              </span>
            </li>
          ))}
        </ul>
        {strip ? (
          <div className="rh-hchat-strip">
            <span className="rh-hchat-strip-label">{strip.label}</span>
            <span className="rh-hchat-strip-text">{strip.text}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default HomeChatPanel;
