export type CollectionSlug =
  | "novels"
  | "poems"
  | "prose"
  | "essays"
  | "reading-journal";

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
    id: "placeholder-essay-1",
    category: "Essays — Placeholder",
    categoryHref: "/essays/",
    title: "Forthcoming Essay Placeholder: On Quiet Rooms & Margin Notes",
    excerpt:
      "Placeholder summary — reserved for a future long-form critical essay examining memory, architecture, and the private history of annotated books.",
    dateLabel: "Forthcoming",
    readingTime: "Est. 7 min read",
    href: "/essays/",
    isPlaceholder: true,
  },
  {
    id: "placeholder-poem-1",
    category: "Poetry — Placeholder",
    categoryHref: "/poems/",
    title: "Forthcoming Poem Placeholder: Untitled Verse Sequence I",
    excerpt:
      "Placeholder summary — reserved for an original poem or verse sequence to be published here upon completion.",
    dateLabel: "Forthcoming",
    readingTime: "Est. 3 min read",
    href: "/poems/",
    isPlaceholder: true,
  },
  {
    id: "placeholder-prose-1",
    category: "Prose — Placeholder",
    categoryHref: "/prose/",
    title: "Forthcoming Prose Placeholder: Short Fiction & Character Study",
    excerpt:
      "Placeholder summary — reserved for an original work of short prose exploring place, quiet observation, and human interiority.",
    dateLabel: "Forthcoming",
    readingTime: "Est. 9 min read",
    href: "/prose/",
    isPlaceholder: true,
  },
  {
    id: "placeholder-journal-1",
    category: "Reading Journal — Placeholder",
    categoryHref: "/reading-journal/",
    title: "Forthcoming Journal Placeholder: Notes from the Desk",
    excerpt:
      "Placeholder summary — reserved for reflective reading notes, commonplace-book entries, and commentary on classic and contemporary works.",
    dateLabel: "Forthcoming",
    readingTime: "Est. 5 min read",
    href: "/reading-journal/",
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
      "Long-form narrative works in progress, structural outlines, and future novel announcements.",
    longDescription:
      "A dedicated archive for long-form fiction by Avika Jugran — chapters, synopses, and forthcoming manuscripts.",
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
      "Original poetry and verse sequences by Avika Jugran, presented with generous whitespace and classical typographic care.",
    accentLabel: "Verse & Lyric",
    emptyStateHeading: "The Poetry Folio Awaits Its First Folio",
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
  {
    slug: "prose",
    title: "Prose",
    romanNumeral: "III",
    href: "/prose/",
    shortDescription:
      "Short stories, vignettes, and observational sketches rooted in character and atmosphere.",
    longDescription:
      "Short fiction, narrative sketches, and atmospheric prose pieces written by Avika Jugran.",
    accentLabel: "Short Fiction & Sketches",
    emptyStateHeading: "Prose Works Forthcoming",
    emptyStateBody:
      "Short stories and literary vignettes are currently in preparation. Published pieces will appear here in chronological order.",
    forthcomingSlots: [
      {
        label: "Prose Slot 01",
        note: "Reserved for forthcoming short story.",
      },
      {
        label: "Prose Slot 02",
        note: "Reserved for forthcoming observational vignette.",
      },
    ],
  },
  {
    slug: "essays",
    title: "Essays",
    romanNumeral: "IV",
    href: "/essays/",
    shortDescription:
      "Critical reflections on literature, architecture, memory, and the enduring questions of the humanities.",
    longDescription:
      "Long-form essays and literary criticism by Avika Jugran, examining books, ideas, and cultural memory.",
    accentLabel: "Criticism & Ideas",
    emptyStateHeading: "Essays Are In Preparation",
    emptyStateBody:
      "This archive will house critical essays on literature, intellectual history, and the art of close reading.",
    forthcomingSlots: [
      {
        label: "Essay Slot 01",
        note: "Reserved for forthcoming literary essay.",
      },
      {
        label: "Essay Slot 02",
        note: "Reserved for forthcoming cultural reflection.",
      },
    ],
  },
  {
    slug: "reading-journal",
    title: "Reading Journal",
    romanNumeral: "V",
    href: "/reading-journal/",
    shortDescription:
      "A commonplace book of books read, marginalia, and sustained reflections from the reading table.",
    longDescription:
      "A curated reading journal by Avika Jugran — recording notable books, marginalia, and quiet conversations with enduring texts.",
    accentLabel: "Commonplace & Marginalia",
    emptyStateHeading: "The Reading Journal Begins Soon",
    emptyStateBody:
      "Entries from the reading table — book notes, annotated passages, and seasonal reading lists — will be archived here.",
    forthcomingSlots: [
      {
        label: "Journal Entry 01",
        note: "Reserved for first book reflection and marginalia.",
      },
      {
        label: "Journal Entry 02",
        note: "Reserved for seasonal reading list.",
      },
    ],
  },
];

export const literaryQuotePlaceholder = {
  quote:
    "“Above all, don't lie to yourself. The man who lies to himself and listens to his own lie comes to a point that he cannot distinguish the truth within him, or around him.”",
  attribution: "~ Fyodor Dostoevsky, The Brothers Karamazov",
};
