import { Fragment, type CSSProperties } from "react";

export interface TypewriterTextProps {
  text: string;
  className?: string;
}

/**
 * Ported verbatim from Calls Insight home/components/UnlockInsights (TypewriterText). Each character is a span
 * with --char-delay = index * 34ms; the keyframes live in src/styles/ci/motion/ (.chat-typewriter-*).
 * The animation runs when an ancestor [data-reveal] gets .is-visible.
 */
export const TypewriterText = ({ text, className = "" }: TypewriterTextProps) => {
  const words = text.split(" ");

  return (
    <span className={`chat-typewriter-text ${className}`} aria-label={text}>
      {words.map((word, wordIndex) => {
        const characterOffset = words
          .slice(0, wordIndex)
          .reduce((total, precedingWord) => total + precedingWord.length + 1, 0);

        return (
          <Fragment key={`${word}-${wordIndex}`}>
            <span className="chat-typewriter-word" aria-hidden="true">
              {Array.from(word).map((character, characterIndex) => (
                <span
                  className="chat-typewriter-character"
                  style={{ "--char-delay": `${(characterOffset + characterIndex) * 34}ms` } as CSSProperties}
                  key={`${character}-${characterIndex}`}
                >
                  {character}
                </span>
              ))}
            </span>
            {wordIndex < words.length - 1 && <span aria-hidden="true"> </span>}
          </Fragment>
        );
      })}
    </span>
  );
};

export default TypewriterText;
