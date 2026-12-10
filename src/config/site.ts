/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  NAVIRA INTERNATIONAL SCHOOL — central site configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every institutional fact the school has not yet confirmed lives here.
 *  Values set to `null` render as "To be announced" in the UI, so nothing is
 *  invented. Fill them in as soon as the school confirms them.
 */

export const site = {
  name: "Navira International School",
  shortName: "Navira",
  tagline: "Learn • Explore • Achieve",
  taglineWords: ["Learn", "Explore", "Achieve"] as const,
  motto: {
    devanagari: "विद्या ददाति विनयम्",
    transliteration: "Vidyā dadāti vinayam",
    meaning: "Knowledge gives humility.",
  },
  description:
    "Navira International School nurtures young minds from the early years to Grade 12 through knowledge, creativity, values and limitless possibilities.",
  /** Public URL of the deployed site, used for canonical URLs and metadata. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Shown before the client reads the current year. */
  copyrightYear: 2026,

  /**
   * While `conceptMode` is true, the site shows a discreet notice that
   * institutional details are illustrative. Set to false at launch.
   */
  conceptMode: true,
  conceptNotice:
    "Concept website. Institutional details such as affiliation, address, contacts and leadership are placeholders until confirmed by the school.",

  /** Unconfirmed facts — keep null until verified. */
  facts: {
    foundedYear: null as number | null,
    affiliation: null as string | null, // e.g. "CBSE (Affiliation No. …)" — only once granted
    affiliationNote:
      "Board affiliation will be published here once confirmed. Navira does not currently claim affiliation with any board.",
    academicYear: "2027–28" as string | null,
  },

  contact: {
    address: null as string | null,
    city: null as string | null,
    phone: null as string | null,
    admissionsPhone: null as string | null,
    email: null as string | null,
    admissionsEmail: null as string | null,
    officeHours: "Monday to Saturday · 9:00 am – 4:00 pm (indicative)",
    mapEmbedUrl: null as string | null,
  },

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
    x: null as string | null,
  },
} as const;

export const TBA = "To be announced";

export function orTBA(value: string | number | null | undefined) {
  return value === null || value === undefined || value === "" ? TBA : String(value);
}
