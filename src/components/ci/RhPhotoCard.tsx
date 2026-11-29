import { RightHandMark } from "./RightHandMark";

export interface RhPhotoCardRow {
  strong: string;
  text: string;
}

export interface RhPhotoCardProps {
  /** Card header, e.g. "RightHand · hot list". */
  title: string;
  rows: RhPhotoCardRow[];
  /** Centre the card in its frame (oval portrait frames) instead of docking it to the bottom (orbit art). */
  centered?: boolean;
}

/**
 * A small RightHand product card drawn inside a ported Calls Insight image frame (orbit art, portrait bars), in
 * the slot where Calls Insight shows a stock cut-out photo. CI's people are not Pakistani dealers or buyers, so
 * the frame keeps CI's look and the subject becomes the product. Decorative: the section text carries the meaning.
 * Styles: .rh-photo-card in src/styles/ci/rh/02-righthand.css.
 */
export const RhPhotoCard = ({ title, rows, centered = false }: RhPhotoCardProps) => (
  <div className={`rh-photo-card${centered ? " rh-photo-card--center" : ""}`} aria-hidden="true">
    <div className="rh-photo-card__head">
      <span className="rh-photo-card__badge">
        <RightHandMark />
      </span>
      <span>{title}</span>
      <span className="rh-photo-card__tag">Illustrative</span>
    </div>
    <ul className="rh-photo-card__rows">
      {rows.map((row) => (
        <li key={row.strong} className="rh-photo-card__row">
          <svg className="rh-photo-card__check" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 10.5l3.2 3.2L15 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <b>{row.strong}</b> · {row.text}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default RhPhotoCard;
