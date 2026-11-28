export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
  /** An internal link shown at the end of the section. */
  link?: { label: string; to: string };
}

export interface LegalDocument {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}
