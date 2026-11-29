export interface RightHandMarkProps {
  className?: string;
}

/**
 * The RightHand logo mark (the three shapes from src/assets/brand/righthand-logo-*.svg, without the wordmark),
 * inline so it takes currentColor. Replaces the Calls Insight "Λ" and "AI" glyphs in ported components.
 */
export const RightHandMark = ({ className = "rh-mark" }: RightHandMarkProps) => (
  <svg className={className} viewBox="44 22 424 392" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M 202.61 106.61 Q 208 100.7 208.04 108.7 L 208.99 307.2 Q 209 309.7 206.92 311.08 L 114.27 372.54 Q 110.1 375.3 107.29 371.16 L 47.91 283.54 Q 45.1 279.4 48.47 275.7 Z" />
    <path d="M 231.83 37.09 Q 231.5 32.1 236.49 31.76 L 343.51 24.38 Q 347.5 24.1 348.73 27.9 L 419.01 244.59 Q 422.1 254.1 413.39 249.19 L 241.14 151.98 Q 239.4 151 239.27 149 Z" />
    <path d="M 359.22 258.03 Q 361.8 256.5 364.49 257.83 L 463.72 306.98 Q 468.2 309.2 466.01 313.69 L 419.59 408.81 Q 417.4 413.3 412.51 412.26 L 192.16 365.39 Q 181.4 363.1 190.87 357.5 Z" />
  </svg>
);

export default RightHandMark;
