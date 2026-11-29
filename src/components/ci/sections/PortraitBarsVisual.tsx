import type { ReactNode } from "react";

export interface PortraitBarsVisualProps {
  alt: string;
  className?: string;
  /** Cutout image drawn over the bars. */
  foregroundSrc?: string;
  /** RH: element drawn over the bars instead of a cutout image (a RightHand product card, see RhPhotoCard). */
  foreground?: ReactNode;
  /** Portrait (tall) frame instead of the square one. */
  portraitFrame?: boolean;
}

/** Ported from Calls Insight home/components/PortraitBarsVisual. RH: optional `foreground` node. Motion: .home-portrait-motion in src/styles/ci/motion/. */
export const PortraitBarsVisual = ({ alt, className = "", foregroundSrc, foreground, portraitFrame = false }: PortraitBarsVisualProps) => (
  <div
    className={`portrait-bars-visual home-portrait-motion-image ${portraitFrame ? "portrait-bars-visual--portrait" : ""} ${className}`}
    role="img"
    aria-label={alt}
  >
    <div className="portrait-bars-visual__canvas">
      <div className="portrait-bars-visual__background" aria-hidden="true" />
      <div className="portrait-bars-visual__bars" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      {foreground ??
        (foregroundSrc && (
          <img src={foregroundSrc} alt="" className="portrait-bars-visual__foreground" draggable={false} loading="lazy" />
        ))}
    </div>
  </div>
);

export default PortraitBarsVisual;
