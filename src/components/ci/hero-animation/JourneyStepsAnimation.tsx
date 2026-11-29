import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./JourneyStepsAnimation.css";
import "./JourneyStepsAnimation.motion.css";

export interface JourneyStepsAnimationProps {
  /**
   * Freeze the loop at this second (CI ?ciHeroTime equivalent): sets the delay to -(seek % duration)s and pauses.
   * Used for static frames. Omit to play.
   */
  seek?: number;
  className?: string;
}

/** Loop length in seconds. Six steps of 7s, then a 6s hold with every step lit. */
const LOOP = 48;
const STEP = 7;

const STEPS = [
  "Buyer asks",
  "Reply in your style",
  "One tap from you",
  "Confirmed demand",
  "Handoff card",
  "Type hot for the list",
] as const;

/** Per-element start time (global seconds in the loop). The CSS adds it to the master delay. */
const at = (seconds: number) => ({ "--rhjs-o": `${seconds}s` }) as CSSProperties;

const Tag = () => <span className="rhjs-tag">Illustrative</span>;

const SceneHead = ({ who }: { who: string }) => (
  <header className="rhjs-sh">
    <span>{who}</span>
    <Tag />
  </header>
);

const Bubble = ({ side, time, o, children }: { side: "in" | "out"; time: string; o: number; children: ReactNode }) => (
  <div className={`rhjs-bubble rhjs-bubble--${side}`} style={at(o)}>
    <p className="rhjs-type" style={at(o + 0.3)}>{children}</p>
    <time>{time}</time>
  </div>
);

const Rule = ({ o, children }: { o: number; children: ReactNode }) => (
  <p className="rhjs-rule" style={at(o)}>
    <i>✓</i>
    <span>{children}</span>
  </p>
);

/**
 * JourneyStepsAnimation: the /how-it-works dark hero visual (DarkHeroSection `visual`).
 *
 * What it shows: one buyer moving through six steps on a track that lights up step by step
 * (horizontal on wide slots, vertical under 480px): buyer asks, reply in your style, one tap from you,
 * confirmed demand, handoff card, hot list on request. Each step plays an illustrative chat or card scene;
 * mock text follows docs/website/product-facts.md section 2. Storyboard: docs/website/motion/journey.md.
 *
 * Technique (port of CI CallsInsightHeroAnimation): one 48s pure-CSS loop, scene gates, pop entrances (no blur),
 * clip-path typewriter, per-element offsets via `--rhjs-o`, container-query units. `seek` freezes a frame.
 * Root carries `ci-motion-own`; reduced motion shows the resolved frame (all six steps lit, hot list on screen).
 * Scene 1 is composed at t=0 so the first frame is never empty. A pause button (aria-pressed) stops the loop, and it
 * pauses itself off screen. SSR safe: browser APIs only inside useEffect.
 */
export const JourneyStepsAnimation = ({ seek, className = "" }: JourneyStepsAnimationProps) => {
  const hasSeek = typeof seek === "number" && Number.isFinite(seek) && seek >= 0;
  const shellRef = useRef<HTMLElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  // Pause the loop while the hero is scrolled out of view (WCAG 2.2.2 plus CPU on slow phones).
  useEffect(() => {
    const node = shellRef.current;
    if (hasSeek || !node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0 });
    io.observe(node);
    return () => io.disconnect();
  }, [hasSeek]);

  const paused = hasSeek || userPaused || offscreen;
  const shellStyle = {
    "--rhjs-delay": hasSeek ? `${-(seek % LOOP)}s` : "0s",
    "--rhjs-play": paused ? "paused" : "running",
  } as CSSProperties;

  return (
    <figure ref={shellRef} className={`rhjs-shell ci-motion-own ${className}`} style={shellStyle}>
      {!hasSeek && (
        <button
          type="button"
          className="rhjs-pause"
          aria-pressed={userPaused}
          aria-label={userPaused ? "Play animation" : "Pause animation"}
          onClick={() => setUserPaused((value) => !value)}
        >
          <span aria-hidden="true">{userPaused ? "▶" : "❚❚"}</span>
        </button>
      )}
      <div
        className="rhjs-stage"
        role="img"
        aria-label="Illustrative journey in six steps. At 11:40 pm a new buyer asks about a 10 marla plot in DHA 6 on your WhatsApp number. RightHand introduces itself as your assistant, replies in your tone within seconds and says it will confirm the demand. You confirm with one tap. The buyer gets the demand with the time you confirmed it. When the buyer starts bargaining, he is told you will reply personally and you get a short handoff card. When you type hot, you get the units buyers asked about most."
      >
        <div className="rhjs-track" aria-hidden="true">
          <span className="rhjs-rail">
            <i className="rhjs-rail-fill" />
          </span>
          <ol>
            {STEPS.map((label, index) => (
              <li key={label} className="rhjs-step">
                <span className="rhjs-step-face">
                  <span className="rhjs-dot">{index + 1}</span>
                  <span className="rhjs-label">{label}</span>
                </span>
                <span className={`rhjs-step-face rhjs-step-on rhjs-step-on--${index + 1}`}>
                  <span className="rhjs-dot">
                    {index + 1}
                    <i className="rhjs-ring" style={at(index * STEP)} />
                  </span>
                  <span className="rhjs-label">{label}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rhjs-screen" aria-hidden="true">
          {/* Scene 1 opens already composed (no empty first frame): the first message is static, the second pops. */}
          <section className="rhjs-scene rhjs-scene--first" style={at(0)}>
            <SceneHead who="Your WhatsApp number · new buyer" />
            <div className="rhjs-bubble rhjs-bubble--in rhjs-bubble--static">
              <p>Assalam o alaikum. DHA 6 mein 10 marla plot hai? Kitne ka hai?</p>
              <time>11:40 pm</time>
            </div>
            <Bubble side="in" time="11:40 pm" o={1.4}>
              Cash pe lena hai, is hafte visit kar sakta hoon.
            </Bubble>
            <div className="rhjs-bubble rhjs-bubble--out rhjs-typing" style={at(2.4)}>
              <span />
              <span />
              <span />
            </div>
            <Rule o={3.2}>At night it replies in about 15 seconds</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP)}>
            <SceneHead who="Your WhatsApp number · 11:40 pm" />
            <div className="rhjs-bubble rhjs-bubble--in rhjs-bubble--past" style={at(7.2)}>
              <p>DHA 6 mein 10 marla plot hai? Kitne ka hai?</p>
            </div>
            <Bubble side="out" time="11:40 pm" o={7.9}>
              Ji, main Imran Estate ka assistant hoon. DHA 6, 10 marla ki demand owner se confirm karke yahin batata hoon. Budget kitna hai?
            </Bubble>
            <Rule o={10.2}>On your number, in your tone. By day it waits 6 minutes for you first</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP * 2)}>
            <SceneHead who="RightHand's number · to your phone" />
            <div className="rhjs-ask" style={at(14.5)}>
              <small>Buyer waiting</small>
              <p className="rhjs-type" style={at(14.8)}>Buyer waiting: #12 DHA 6, 10 marla still PKR 1.5 crore?</p>
              <div className="rhjs-btns">
                <span className="rhjs-btn rhjs-btn--yes" style={at(17.1)}>
                  Haan
                  <i className="rhjs-tap" style={at(16.8)} />
                </span>
                <span className="rhjs-btn">Rate badla</span>
                <span className="rhjs-btn">Bik gaya</span>
              </div>
            </div>
            <Rule o={18.3}>First tap wins. Your munshi's tap counts too</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP * 3)}>
            <SceneHead who="Your WhatsApp number · 11:42 pm" />
            <Bubble side="out" time="11:42 pm" o={21.5}>
              Demand PKR 1.5 crore hai, aaj 11:42 pm confirm hui, token se pehle tak. Is hafte kaunsa din theek rahega?
            </Bubble>
            <span className="rhjs-badge" style={at(23.4)}>
              <i>✓</i>Confirmed 11:42 pm
            </span>
            <Rule o={24.6}>Quotes only what you confirmed in the last 2 days</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP * 4)}>
            <SceneHead who="Buyer bargains · 11:46 pm" />
            <Bubble side="in" time="11:46 pm" o={28.4}>
              Saturday aa jaunga. Final kya hai? Thora kam karo.
            </Bubble>
            <Bubble side="out" time="11:46 pm" o={29.5}>
              Imran sahab khud yahan jawab denge.
            </Bubble>
            <div className="rhjs-handoff" style={at(31.2)}>
              <small>Handoff card · to your phone</small>
              <p className="rhjs-type" style={at(31.5)}>Ali (…4521): DHA 6, 10 marla, ~1.5 crore cash, Sat visit.</p>
              <div className="rhjs-btns">
                <span className="rhjs-btn rhjs-btn--take">Main sambhalta hoon</span>
                <span className="rhjs-btn rhjs-btn--ghost">Bot continue</span>
              </div>
            </div>
          </section>

          <section className="rhjs-scene rhjs-scene--last" style={at(STEP * 5)}>
            <SceneHead who="RightHand's number · next morning" />
            <Bubble side="out" time="9:40 am" o={35.4}>
              hot
            </Bubble>
            <div className="rhjs-hot" style={at(36.6)}>
              <small>Hot list · asked most in the last 3 days</small>
              <ul>
                <li style={at(37.1)}>
                  <b>#12 DHA 6, 10 marla</b>
                  <span>1.5 crore</span>
                  <em>4 buyers asked · confirmed yesterday</em>
                </li>
                <li style={at(37.6)}>
                  <b>#15 Bahria Town, 5 marla</b>
                  <span>85 lakh</span>
                  <em>3 buyers asked · confirmed yesterday</em>
                </li>
                <li style={at(38.1)} className="rhjs-hot-stale">
                  <b>#7 DHA 9 Town, 1 kanal</b>
                  <span>3.2 crore</span>
                  <em>2 buyers asked · confirmed 4 days ago</em>
                </li>
              </ul>
              <div className="rhjs-btns">
                <span className="rhjs-btn rhjs-btn--yes-static">Sab theek</span>
                <span className="rhjs-btn">Badlo</span>
              </div>
            </div>
            <Rule o={39.6}>Type hot any time. Automatic morning card: coming soon</Rule>
          </section>

          <div className="rhjs-loop" style={at(45.6)}>
            <i />
            <span>Next buyer · the loop starts again</span>
          </div>
        </div>
      </div>
      <figcaption className="rhjs-sr-only">
        RightHand, one buyer start to finish: the buyer asks, RightHand replies in your style, you confirm with one tap,
        the buyer gets the confirmed demand, you get a handoff card, and you type hot for the list of units buyers asked
        about most.
      </figcaption>
    </figure>
  );
};

export default JourneyStepsAnimation;
