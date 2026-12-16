export type CollectionSlug =
  | "novels"
  | "poems"

export interface WritingPlaceholder {
  id: string;
  category: string;
  categoryHref: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  readingTime: string;
  href: string;
  isPlaceholder: true;
}

export interface LiteraryCollection {
  slug: CollectionSlug;
  title: string;
  romanNumeral: string;
  href: string;
  shortDescription: string;
  longDescription: string;
  accentLabel: string;
  emptyStateHeading: string;
  emptyStateBody: string;
  forthcomingSlots: {
    label: string;
    note: string;
  }[];
}

export const selectedWritingsPlaceholders: WritingPlaceholder[] = [
  {
    id: "you-are-the-reason",
    category: "Novel",
    categoryHref: "/novels/",
    title: "You Are the Reason",
    excerpt:
      "",
    dateLabel: "Forthcoming",
    readingTime: "",
    href: "/novels/",
    isPlaceholder: true,
  },
  {
    id: "poem-1",
    category: "poetry",
    categoryHref: "/poems/",
    title: "Forthcoming Poem Placeholder: Untitled Verse Sequence I",
    excerpt:
      "Placeholder summary — reserved for an original poem or verse sequence to be published here upon completion.",
    dateLabel: "Released",
    readingTime: "Est. 1 min read",
    href: "/poems/",
    isPlaceholder: true,
  },
];

export const literaryCollections: LiteraryCollection[] = [
  {
    slug: "novels",
    title: "Novels",
    romanNumeral: "I",
    href: "/novels/",
    shortDescription:
      "Long-form narrative works, announcements and blogs about upcoming novels.",
    longDescription:
      "A dedicated archive for long-form fiction by Avika Jugran.",
    accentLabel: "Long-Form Fiction",
    emptyStateHeading: "The Novel Archive Is Being Prepared",
    emptyStateBody:
      "No novel manuscripts or chapters have been published here yet. This space is reserved for forthcoming long-form fiction, synopses, and selected excerpts.",
    forthcomingSlots: [
      {
        label: "Manuscript Slot 01",
        note: "Reserved for future novel synopsis and opening chapter.",
      },
      {
        label: "Manuscript Slot 02",
        note: "Reserved for notes on narrative structure and setting.",
      },
    ],
  },
  {
    slug: "poems",
    title: "Poetry",
    romanNumeral: "II",
    href: "/poems/",
    shortDescription:
      "Verse, lyric fragments, and metered reflections shaped by attention to cadence and stillness.",
    longDescription:
      "Original poetry and verse sequences by Avika Jugran.",
    accentLabel: "Verse & Lyric",
    emptyStateHeading: "The Poetry Archive is being prepared.",
    emptyStateBody:
      "Original poems will be gathered here as they are prepared for publication. Each piece will be set for quiet, unhurried reading.",
    forthcomingSlots: [
      {
        label: "Verse Slot 01",
        note: "Reserved for forthcoming lyric poem.",
      },
      {
        label: "Verse Slot 02",
        note: "Reserved for forthcoming poetic sequence.",
      },
    ],
  },
];

export const literaryQuotePlaceholder = {
  quote:
    "“Above all, don't lie to yourself. The man who lies to himself and listens to his own lie comes to a point that he cannot distinguish the truth within him, or around him.”",
  attribution: "~ Fyodor Dostoevsky, The Brothers Karamazov",
};

export interface PoemEntry {
  slug: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  excerpt: string;
  stanzas: string[][];
  dateLabel: string;
  readingTime: string;
  featured: boolean;
  coverImage?: string;
  coverAlt: string;
}

export const poemsData: PoemEntry[] = [
  {
    slug: "untitled-poem-i",
    plateNumber: "Plate I",
    title: "Untitled Poem I (Placeholder)",
    subtitle: "Verse Placeholder — Featured Folio",
    excerpt:
      "Placeholder preview — reserved for the opening lines of Avika Jugran's first featured poem.",
    stanzas: [
      [
        "Placeholder stanza I — line one reserved for original verse,",
        "Line two reserved for cadence, imagery, and quiet observation,",
        "Line three held open for the poet's own voice.",
      ],
      [
        "Placeholder stanza II — this page is ready for full-length poetry,",
        "Set in classical serif typography with generous margin and breath.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 1 min read",
    featured: true,
    coverAlt: "Classical archival cover placeholder for Untitled Poem I",
  },
  {
    slug: "untitled-poem-ii",
    plateNumber: "Plate II",
    title: "Untitled Poem II (Placeholder)",
    subtitle: "Verse Placeholder — Featured Folio",
    excerpt:
      "Placeholder preview — reserved for the opening lines of Avika Jugran's second featured poem.",
    stanzas: [
      [
        "Placeholder stanza I — reserved for an original lyric poem,",
        "Exploring memory, stillness, and the weight of unspoken words.",
      ],
      [
        "Placeholder stanza II — replace this text in src/data/writings.ts",
        "When the manuscript is ready for publication.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 2 min read",
    featured: true,
    coverAlt: "Classical archival cover placeholder for Untitled Poem II",
  },
  {
    slug: "untitled-poem-iii",
    plateNumber: "Plate III",
    title: "Untitled Poem III (Placeholder)",
    subtitle: "Verse Placeholder — Featured Folio",
    excerpt:
      "Placeholder preview — reserved for the opening lines of Avika Jugran's third featured poem.",
    stanzas: [
      [
        "Placeholder stanza I — reserved for an original verse sequence,",
        "Structured for quiet, unhurried reading.",
      ],
      [
        "Placeholder stanza II — add a cover image URL anytime",
        "To replace the archival plate frame with artwork or photography.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 1 min read",
    featured: true,
    coverAlt: "Classical archival cover placeholder for Untitled Poem III",
  },
  {
    slug: "untitled-poem-iv",
    plateNumber: "Plate IV",
    title: "Untitled Poem IV (Placeholder)",
    subtitle: "Verse Placeholder — Archive",
    excerpt:
      "Placeholder preview — reserved for an additional poem in the complete poetry archive.",
    stanzas: [
      [
        "Placeholder stanza I — reserved for original verse in the complete archive.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 1 min read",
    featured: false,
    coverAlt: "Classical archival cover placeholder for Untitled Poem IV",
  },
  {
    slug: "untitled-poem-v",
    plateNumber: "Plate V",
    title: "Untitled Poem V (Placeholder)",
    subtitle: "Verse Placeholder — Archive",
    excerpt:
      "Placeholder preview — reserved for an additional poem in the complete poetry archive.",
    stanzas: [
      [
        "Placeholder stanza I — reserved for original verse in the complete archive.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 2 min read",
    featured: false,
    coverAlt: "Classical archival cover placeholder for Untitled Poem V",
  },
  {
    slug: "untitled-poem-vi",
    plateNumber: "Plate VI",
    title: "Untitled Poem VI (Placeholder)",
    subtitle: "Verse Placeholder — Archive",
    excerpt:
      "Placeholder preview — reserved for an additional poem in the complete poetry archive.",
    stanzas: [
      [
        "Placeholder stanza I — reserved for original verse in the complete archive.",
      ],
    ],
    dateLabel: "Forthcoming",
    readingTime: "Est. 1 min read",
    featured: false,
    coverAlt: "Classical archival cover placeholder for Untitled Poem VI",
  },
];
