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
