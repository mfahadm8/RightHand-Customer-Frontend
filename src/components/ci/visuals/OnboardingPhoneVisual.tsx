import { useEffect, useRef, useState } from "react";
import "./OnboardingPhoneVisual.css";

export interface OnboardingPhoneVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect. */
  className?: string;
}

const LABEL =
  "Illustration: connecting RightHand on your own phone. Tap the Connect WhatsApp link RightHand sends, log in to " +
  "Facebook and confirm your business number, keep using your WhatsApp Business app while past chats come in, and " +
  "RightHand is connected. No QR code.";

const STEPS = [
  "Tap the link we send on WhatsApp",
  "Confirm your business number",
  "Keep using WhatsApp Business",
  "RightHand is on",
];

/**
 * OnboardingPhoneVisual
 *
 * What it shows: connecting on the dealer's own phone in four looping screens (product-facts 2.12 and 5):
 * 1. a "Connect WhatsApp" message from RightHand in his WhatsApp Business app (link works once, 15 minutes);
 * 2. Facebook login done, his business number, tap Continue;
 * 3. the same WhatsApp Business app, past chats coming in;
 * 4. connected: same number, same app, he still sees every message.
 * No QR code. A step rail beside the phone tracks the active screen. Tagged "Illustrative".
 * Where it is used: Onboarding, PageHeroSection visual (right column).
 *
 * Motion: CSS keyframes on a 20 s loop (CI cih3 phone/card language, cqw sizing). Starts when the visual
 * enters view (own IntersectionObserver), pauses off screen, and has a pause/play button (WCAG 2.2.2, same pattern
 * as the home hero's .rhj-pause: aria-pressed, "Pause animation" / "Play animation"). The text equivalent is a
 * visually hidden figcaption, so the button is not buried inside a role="img". The root carries `ci-motion-own`; without JS or
 * under reduced motion it shows the final frame (connected). SSR safe: browser APIs only inside useEffect.
 */
export const OnboardingPhoneVisual = ({ className = "" }: OnboardingPhoneVisualProps) => {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "play" | "paused">("idle");
  /** The viewer pressed pause (WCAG 2.2.2). */
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setState((prev) => (entry.isIntersecting ? "play" : prev === "idle" ? "idle" : "paused"));
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stateClass =
    state === "idle"
      ? ""
      : state === "paused" || userPaused
        ? " rh-onboarding-phone--play rh-onboarding-phone--paused"
        : " rh-onboarding-phone--play";

  return (
    <figure
      ref={ref}
      className={`rh-onboarding-phone ci-motion-own${stateClass} ${className}`}
    >
      <div className="rh-onboarding-phone__stage" aria-hidden="true">
        <span className="rh-onboarding-phone__glow" />

        <div className="rh-onboarding-phone__device">
          <span className="rh-onboarding-phone__notch" />
          <div className="rh-onboarding-phone__screen">
            {/* 1. Connect link arrives in WhatsApp Business */}
            <div className="rh-onboarding-phone__scene rh-onboarding-phone__scene--1">
              <div className="rh-onboarding-phone__bar">
                <span className="rh-onboarding-phone__avatar">RH</span>
                <span>
                  <b>RightHand</b>
                  <small>WhatsApp Business</small>
                </span>
              </div>
              <div className="rh-onboarding-phone__chat">
                <div className="rh-onboarding-phone__bubble">
                  Assalam o alaikum! Apna WhatsApp yahan se connect karein. Link sirf ek baar chalega, 15 minute tak.
                  <span className="rh-onboarding-phone__linkbtn">
                    Connect WhatsApp
                    <i className="rh-onboarding-phone__tap" />
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Facebook login, business number, Continue */}
            <div className="rh-onboarding-phone__scene rh-onboarding-phone__scene--2">
              <p className="rh-onboarding-phone__kicker">Connect WhatsApp</p>
              <div className="rh-onboarding-phone__row rh-onboarding-phone__row--done">
                <span className="rh-onboarding-phone__tick" />
                Logged in with Facebook
              </div>
              <div className="rh-onboarding-phone__numcard">
                <small>Your business number</small>
                <b>Same number you use today</b>
                <span className="rh-onboarding-phone__numline" />
              </div>
              <span className="rh-onboarding-phone__cta">
                Continue
                <i className="rh-onboarding-phone__tap" />
              </span>
            </div>

            {/* 3. Same WhatsApp Business app, past chats come in */}
            <div className="rh-onboarding-phone__scene rh-onboarding-phone__scene--3">
              <div className="rh-onboarding-phone__bar rh-onboarding-phone__bar--app">
                <b>WhatsApp Business</b>
              </div>
              <div className="rh-onboarding-phone__import">
                <small>Past chats coming in</small>
                <span className="rh-onboarding-phone__progress">
                  <i />
                </span>
              </div>
              <ul className="rh-onboarding-phone__list">
                <li>
                  <span className="rh-onboarding-phone__dot" />
                  <span>
                    <b>Buyer</b>
                    <small>10 marla Bahria, demand kya hai?</small>
                  </span>
                </li>
                <li>
                  <span className="rh-onboarding-phone__dot rh-onboarding-phone__dot--b" />
                  <span>
                    <b>You</b>
                    <small>DHA Phase 6 wala 1 kanal abhi hai</small>
                  </span>
                </li>
                <li>
                  <span className="rh-onboarding-phone__dot rh-onboarding-phone__dot--c" />
                  <span>
                    <b>Munshi</b>
                    <small>File ka token aa gaya</small>
                  </span>
                </li>
              </ul>
            </div>

            {/* 4. Connected */}
            <div className="rh-onboarding-phone__scene rh-onboarding-phone__scene--4">
              <span className="rh-onboarding-phone__check" />
              <b className="rh-onboarding-phone__done-title">Connected</b>
              <ul className="rh-onboarding-phone__facts">
                <li>Same number, WhatsApp Business app</li>
                <li>You still see every message</li>
                <li>Old clients stay yours</li>
              </ul>
            </div>
          </div>
          <div className="rh-onboarding-phone__status">
            <span className="rh-onboarding-phone__pulse" />
            <span>RightHand is on</span>
          </div>
        </div>

        <div className="rh-onboarding-phone__rail">
          <span className="rh-onboarding-phone__chip">Illustrative</span>
          <ol>
            {STEPS.map((label, i) => (
              <li key={label} className={`rh-onboarding-phone__step rh-onboarding-phone__step--${i + 1}`}>
                <span className="rh-onboarding-phone__num">{i + 1}</span>
                <span className="rh-onboarding-phone__label">{label}</span>
              </li>
            ))}
          </ol>
          <span className="rh-onboarding-phone__chip rh-onboarding-phone__chip--green">No QR code</span>
        </div>
      </div>
      {state === "idle" ? null : (
        <button
          type="button"
          className="rh-onboarding-phone__pause"
          aria-pressed={userPaused}
          aria-label={userPaused ? "Play animation" : "Pause animation"}
          onClick={() => setUserPaused((paused) => !paused)}
        >
          {userPaused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /></svg>
          )}
        </button>
      )}
      <figcaption className="rh-onboarding-phone__sr">{LABEL}</figcaption>
    </figure>
  );
};

export default OnboardingPhoneVisual;
