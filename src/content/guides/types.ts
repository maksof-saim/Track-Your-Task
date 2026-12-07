/** One block of guide copy: a heading with paragraphs and/or a bullet list. */
export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

/** All the copy one guide needs in one language. */
export type GuideCopy = {
  /** <title> for search results; includes the site name. */
  title: string;
  /** The page's single H1, also used in lists. */
  h1: string;
  /** <meta name="description">. */
  description: string;
  intro: string;
  /** ISO date, shown as "last updated" and used in structured data. */
  updated: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  cta: { heading: string; text: string; button: string };
  /** Religious-content note shown at the end of every guide. */
  disclaimer: string;
};

export type Guide = {
  slug: string;
  /** Public path of the tool the guide points at. */
  toolPath: string;
  /** Slugs of guides to link at the bottom. */
  related: string[];
  en: GuideCopy;
  ur: GuideCopy;
};
