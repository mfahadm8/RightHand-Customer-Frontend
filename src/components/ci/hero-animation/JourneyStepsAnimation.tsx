import type { CSSProperties, ReactNode } from "react";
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
  "Morning hot list",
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
 * confirmed demand, handoff card, morning hot list. Each step plays an illustrative chat or card scene;
 * mock text follows docs/website/product-facts.md section 2. Storyboard: docs/website/motion/journey.md.
 *
 * Technique (port of CI CallsInsightHeroAnimation): one 48s pure-CSS loop, scene gates, blur-pop entrances,
 * clip-path typewriter, per-element offsets via `--rhjs-o`, container-query units. `seek` freezes a frame.
 * Root carries `ci-motion-own`; reduced motion shows the resolved frame (all six steps lit, hot list on screen).
 * SSR safe: no window or document access.
 */
export const JourneyStepsAnimation = ({ seek, className = "" }: JourneyStepsAnimationProps) => {
  const hasSeek = typeof seek === "number" && Number.isFinite(seek) && seek >= 0;
  const shellStyle = {
    "--rhjs-delay": hasSeek ? `${-(seek % LOOP)}s` : "0s",
    "--rhjs-play": hasSeek ? "paused" : "running",
  } as CSSProperties;

  return (
    <figure className={`rhjs-shell ci-motion-own ${className}`} style={shellStyle}>
      <div
        className="rhjs-stage"
        role="img"
        aria-label="Illustrative journey in six steps. A buyer asks about a 10 marla plot in DHA 6 on your WhatsApp number. You don't reply within 6 minutes, so RightHand replies in your tone. You confirm the demand with one tap. The buyer gets the demand with the time you confirmed it. When the buyer starts bargaining, you get a short handoff card. When you type hot, you get the units buyers asked about most."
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
          <section className="rhjs-scene" style={at(0)}>
            <SceneHead who="Your WhatsApp number · new buyer" />
            <Bubble side="in" time="2:14 pm" o={0.5}>
              Assalam o alaikum. DHA 6 mein 10 marla plot hai? Kitne ka hai?
            </Bubble>
            <Rule o={2.6}>You get 6 minutes to reply first</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP)}>
            <SceneHead who="Your WhatsApp number · 2:20 pm" />
            <div className="rhjs-bubble rhjs-bubble--in rhjs-bubble--past" style={at(7.2)}>
              <p>DHA 6 mein 10 marla plot hai? Kitne ka hai?</p>
            </div>
            <Bubble side="out" time="2:20 pm" o={7.9}>
              Ji zaroor. 10 marla DHA 6 ki demand confirm karke yahin batata hoon. Cash ya instalments?
            </Bubble>
            <Rule o={10.2}>No reply from you in 6 minutes, so it answered in your tone</Rule>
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
            <SceneHead who="Your WhatsApp number · 2:21 pm" />
            <Bubble side="out" time="2:21 pm" o={21.5}>
              Demand PKR 1.5 crore hai, aaj 2:21 pm confirm hui, token se pehle tak. Visit kis din karna chahenge?
            </Bubble>
            <span className="rhjs-badge" style={at(23.4)}>
              <i>✓</i>Confirmed 2:21 pm
            </span>
            <Rule o={24.6}>Quotes only what you confirmed in the last 2 days</Rule>
          </section>

          <section className="rhjs-scene" style={at(STEP * 4)}>
            <SceneHead who="Buyer bargains · 2:26 pm" />
            <Bubble side="in" time="2:26 pm" o={28.4}>
              Final kya hai? Thora kam karo.
            </Bubble>
            <Bubble side="out" time="2:26 pm" o={29.5}>
              Imran will reply here personally. Imran khud yahan jawab denge.
            </Bubble>
            <div className="rhjs-handoff" style={at(31.2)}>
              <small>Handoff card · to your phone</small>
              <p className="rhjs-type" style={at(31.5)}>Ali (…4521): DHA 6, 10 marla, ~1.5 cr cash, Sat visit.</p>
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
                  <em>4 asks · confirmed yesterday</em>
                </li>
                <li style={at(37.6)}>
                  <b>#15 Bahria Town, 5 marla</b>
                  <span>95 lac</span>
                  <em>3 asks · confirmed yesterday</em>
                </li>
                <li style={at(38.1)} className="rhjs-hot-stale">
                  <b>#7 DHA 9 Town, 1 kanal</b>
                  <span>3.2 crore</span>
                  <em>2 asks · confirmed 4 days ago</em>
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
