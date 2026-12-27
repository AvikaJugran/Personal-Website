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
        label: "You Are the Reason",
        note: "Reserved for future novel synopsis and opening chapter.",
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
  isoDate?: string;
  inLanguage?: string;
  readingTime: string;
  featured: boolean;
  coverImage?: string;
  coverAlt?: string;
  mediumUrl?: string;
  substackUrl?: string;
}

export function getFeaturedPoems(poems: PoemEntry[] = poemsData): PoemEntry[] {
  return poems.filter((poem) => poem.featured);
}

export function getPoemCoverAlt(poem: PoemEntry): string {
  return poem.coverAlt || `Cover image for ${poem.title} by Avika Jugran`;
}


export const poemsData: PoemEntry[] = [
  {
    slug: "i-miss-him",
    plateNumber: "I",
    title: "I Miss Him",
    subtitle: "Poetry · 28 May 2026",
    excerpt:
      "I miss him like a rain when hot breeze touch the skin and we hate it and we pray that rain should come...",
    stanzas: [
      [
        "I miss him",
      ],
      [
        "Just as a rain comes and the hot sunlight hits",
        "in the face which we hate",
      ],
      [
        "But when the midnight rain comes and goes",
        "away like a cat comes without letting us know",
        "rain is such a beautiful weather which always",
        "reminds me the beauty of the poetry which",
        "make me write beautiful thing",
      ],
      [
        "Beautiful thing like him.",
      ],
      [
        "I miss him like a rain when hot breeze touch",
        "the skin and we hate it and we pray that rain",
        "should come and when it comes everything",
        "changes mood of the people, the hot breeze",
        "changes into chill vibes and love for him",
        "always will remain the same",
      ],
      [
        "28 May 2026",
      ],
    ],
    dateLabel: "28 May 2026",
    isoDate: "2026-05-28",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: true,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27df1-0ab7-7525-8e86-2bb6893e63c0/imisshim.jpeg",
    coverAlt: "Cover image for I Miss Him by Avika Jugran",
    mediumUrl: "https://medium.com/@avikawrites17/i-miss-him-poem-64d59254ae70",
  },

  {
    slug: "irish-goodbye",
    plateNumber: "II",
    title: "Irish Goodbye",
    subtitle: "Poetry",
    excerpt:
      "I will leave like an Irish goodbye — no final goodbyes, no final answers, just silence that took my place.",
    stanzas: [
      [
        "I will leave like an Irish goodbye",
        "no final goodbyes, no final answers, just silence",
        "that took my place. Some endings don't",
        "announce themselves. Until one morning you",
        "realize the goodbye already happened when",
        "there will be no text, no calls, only",
        "one tick mark making you realize no texts",
        "are going...",
      ],
      [
        "Not every farewell have a voice",
        "Some don't say goodbyes",
        "They simply become silent,",
        "And call it leaving.",
      ],
    ],
    dateLabel: "Handwritten",
    readingTime: "Est. 1 min read",
    featured: true,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27df1-fdc2-7c63-8607-651a1bcc36dd/irishgoodbye.jpg",
    coverAlt: "Handwritten cover image for Irish Goodbye by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/irish-goodbye-85879733f450",
    substackUrl: "https://avikajugran.substack.com/p/irish-goodbye",
  },

  {
    slug: "still-waiting",
    plateNumber: "III",
    title: "Still Waiting",
    subtitle: "Poetry · 18 December 2025",
    excerpt:
      "Still waiting for you but don't know the ending or beginning...",
    stanzas: [
      [
        "Still waiting for you but don't know the ending",
        "or beginning",
      ],
      [
        "still waiting but..",
      ],
      [
        "Don't know if you still love me or not",
      ],
      [
        "Don't know if you still like my poetries or not",
      ],
      [
        "Don't know You still look for me or not",
      ],
      [
        "Don't know I should still wait or not",
      ],
      [
        "Yeah you are my first love but do you still love",
        "me the same I don't know...but still waiting for",
        "you...",
      ],
      [
        "~A.J",
      ],
      [
        "18 December 2025",
      ],
    ],
    dateLabel: "18 December 2025",
    isoDate: "2025-12-18",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: false,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27f05-7cfc-72c5-aede-cbe219fe17af/stillwaiting.jpeg",
    coverAlt: "Cover image for Still Waiting by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/still-waiting-082c05ae92df",
    substackUrl: "https://avikajugran.substack.com/p/still-waiting",
  },

  {
    slug: "leaving-stray-cat-behind",
    plateNumber: "IV",
    title: "Leaving Stray Cat Behind Once It Felt Safe With You",
    subtitle: "Poetry",
    excerpt:
      "You left me like a stray cat when I felt like home when I was being loved and treated right.",
    stanzas: [
      [
        "You left me like a stray cat when",
        "I felt like home when I was being",
        "loved and treated right. Your love",
        "was like a story for cat that cat",
        "got so attached that it took",
        "everyday desperate to see you to feel your",
        "warmth of your hands and cat was",
        "always got so happy whenever it saw",
        "you, but one day you stopped coming",
        "you stopped there was no more warmth of",
        "your hand, no more loving, no more games...",
      ],
      [
        "that cat was so desperate until she saw",
        "you and got excited but when she saw",
        "[Uncertain handwritten insertion: she was trying to wake you up but you didn't wake up there]",
        "you n she got to know... You already left",
        "her you left the stray cat that stray cat",
        "which once felt like home with you...",
      ],
    ],
    dateLabel: "Handwritten",
    readingTime: "Est. 2 min read",
    featured: false,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27df1-9203-7eeb-8696-9f033dd57569/straycat.jpg",
    coverAlt: "Handwritten cover image for Leaving Stray Cat Behind Once It Felt Safe With You",
    mediumUrl: "https://avikajugran.medium.com/stray-cat-3438fe0688f8",
    substackUrl: "https://avikajugran.substack.com/p/stray-cat-8db",
  },

  {
    slug: "theres-no-going-back",
    plateNumber: "V",
    title: "There's No Going Back",
    subtitle: "Poetry · Archive",
    excerpt:
      "I looked at you, and my heart skipped a beat. There was no going back...",
    stanzas: [
      [
        "There's no going back",
      ],
      [
        "I looked at you, and my heart skipped a beat,",
      ],
      [
        "There was no going back, Until you come with",
        "me,",
      ],
      [
        "The way you hugged me, hold me it made me",
        "realize maybe I don't deserve it but.. There's",
        "was no going back...",
      ],
      [
        "Maybe I will be miserable without you... But i",
        "hope you will never leave me right??",
      ],
      [
        "~AJ",
      ],
    ],
    dateLabel: "Undated",
    readingTime: "Est. 1 min read",
    featured: true,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27f05-7e83-7c30-b9c6-2a90b23286b5/theresnogoingback.jpeg",
    coverAlt: "Cover image for There's No Going Back by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/theres-no-going-back-aa4a13e43e2c",
    substackUrl: "https://avikajugran.substack.com/p/theres-no-going-back",
  },

  {
    slug: "tum-ho-toh",
    plateNumber: "VI",
    title: "Tum Ho Toh",
    subtitle: "Poetry · 18 December 2025",
    excerpt:
      "Wo ek khubsurat shaayari ki terah hai. Jisko dekhkr haar baatein yaad ati hai...",
    stanzas: [
      [
        "Wo ek khubsurat shaayari ki terah hai",
        "Jisko dekhkr haar baatein yaad ati hai",
        "Jisko soch kr din roshan ho jata hai",
        "Aur ek baar baat ho jaye, toh dil ko sukoon mil",
        "jata hai",
      ],
      [
        "Mujhe pta hai ki tum ab mere ho, per dil ke kisi",
        "koone m ab bhi ek der rehta hai jaise khushi",
        "milne ke baad bhi kahi tumhe kho na du yahi",
        "khayal sataata rheta hai",
      ],
      [
        "Tum ho toh zindagi puri lgti",
        "Haar khushi ki wajhe tum lgte ho.",
      ],
      [
        "~AJ",
      ],
      [
        "18 December 2025",
      ],
    ],
    dateLabel: "18 December 2025",
    isoDate: "2025-12-18",
    inLanguage: "hi-Latn",
    readingTime: "Est. 1 min read",
    featured: false,
    coverImage: "https://user-cdn.hackclub-assets.com/01a27f05-801a-7b50-b976-ad24c741fdcf/tumhotoh.jpeg",
    coverAlt: "Cover image for Tum Ho Toh by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/tum-ho-toh-0e881e39a52b",
    substackUrl: "https://avikajugran.substack.com/p/tum-ho-toh",
  },

  {
    slug: "you-said-im-not-nerdy-enough-to-understand",
    plateNumber: "VII",
    title: "You Said I'm Not Nerdy Enough to Understand",
    subtitle: "Poetry",
    excerpt:
      "You said I am not nerdy enough to understand you. Still I tried to be nerdy enough to understand you.",
    stanzas: [
      [
        "You said I am not nerdy enough to understand you.",
        "You said I am not nerdy enough to read your thoughts.",
        "You never speak out loud.",
      ],
      [
        "You said I am not nerdy enough to understand the things that hurt you, but how could I touch wounds you never let me see?",
      ],
      [
        "Still I tried to be nerdy enough to understand you.",
        "To listen to your silences",
        "To read your pauses",
        "To catch the truth between every",
        "\"I'm alright, don't worry.\"",
      ],
      [
        "Maybe it was easier to blame that",
        "\"You're not nerdy enough to understand\"",
        "Because love is not the hard thing.",
        "It's not complicated which you always make.",
        "It's about honesty and courage and letting someone stay.",
      ],
      [
        "And the truth is,",
        "I am just nerdy enough to understand you...",
      ],
      [
        "~ AJ",
      ],
    ],
    dateLabel: "Undated",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: true,
    coverImage:
      "https://avikajugran.dino.icu/images/YouSaidIAm%20NotWorthy%20Enoughto%20Understand.jpeg",
    coverAlt: "Cover image for You Said I'm Not Nerdy Enough to Understand by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/you-said-im-not-nerdy-enough-to-understand-ea56a925c3b2",
    substackUrl: "https://avikajugran.substack.com/p/you-said-im-not-nerdy-enough-to-understand",
  },

  {
    slug: "i-want-to-live",
    plateNumber: "VIII",
    title: "I Want To Live",
    subtitle: "Poetry",
    excerpt:
      "I want to live, I don't want to… Life will get better. One day, I will live my best life.",
    stanzas: [
      [
        "I want to live, I don't want to…",
        "I will get better.",
        "It's just life.",
        "Ups and downs will come and go.",
        "I will get better.",
        "One day, I will live my best life.",
      ],
      [
        "But then I saw myself",
        "At 2am, alone in the park",
        "Holding a broken piece of my glasses,",
        "crying endlessely.",
        "Repeating the same words over and over",
        "\"I want to live\"",
      ],
      [
        "Life will get better.",
        "Then I saw my wrist, blood running down and",
        "I smiled as my eyes slowly closed.",
      ],
      [
        "When I opened them again, I was somewhere else.",
        "God stood before me. I began to shout,",
        "\"What did I do to deserve a life like this?",
        "Why did you let me suffer so much?\"",
      ],
      [
        "I gave everything I could to make others happy, but I always felt like there was nothing left for me.",
        "Every time I found a little happiness, it slipped away.",
      ],
      [
        "Tears streamed down my face when I finally fell silent and looked at God. He answered,",
        "\"I did everything I could to guide you. Even the hardships had meaning, though you could not always see it.",
        "There were moments of hope, moments of love, and reasons to keep going, but your pain made them difficult to notice.\"",
      ],
      [
        "Your story was not over.",
        "Holding those words, I fell to my knees and cried until everything faded once more.",
        "Then I woke up.",
      ],
    ],
    dateLabel: "Undated",
    inLanguage: "en",
    readingTime: "Est. 2 min read",
    featured: false,
    coverImage:
      "https://cdn.hackclub.com/01a2a8b8-bbee-71bf-b66b-c602d90d0008/iwanttolive.jpg",
    coverAlt: "Cover image for I Want To Live by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/i-want-to-live-bd62d069e9c3",
    substackUrl: "https://avikajugran.substack.com/p/i-want-to-live",
  },

  {
    slug: "how-to-tell-what-i-feel",
    plateNumber: "IX",
    title: "How To Tell What I Feel",
    subtitle: "Poetry",
    excerpt:
      "How to tell him what I feel after being ignored for hours, which feels like open messages read by time but not by you.",
    stanzas: [
      [
        "How to tell him what I feel.",
        "How to tell him what I feel",
        "After being ignored for hours",
        "Which feels like open messages",
        "Read by time but not by you.",
      ],
      [
        "How to tell him what I feel",
        "I am not angry.",
        "Just quietly aching.",
      ],
      [
        "How to tell him what I feel",
        "I care more than you know",
        "And sometimes I don't know how to say it",
        "And sometime that care",
        "Feels lonely, feels alone.",
      ],
      [
        "How to tell him what I feel",
        "When you question my love",
        "And ask",
        "\"Do you still love me?\"",
        "Yes, I do.",
        "I love you enough to stay,",
        "But not enough to feel invisible.",
      ],
      [
        "I don't need questions",
        "To prove my love",
        "I just need presence my love. ♥",
      ],
      ["~AJ"],
    ],
    dateLabel: "Undated",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: false,
    coverImage:
      "https://cdn.hackclub.com/01a2a8b8-bd80-718d-8bb6-dd9af9ba4118/whatifeel.jpg",
    coverAlt: "Cover image for How To Tell What I Feel by Avika Jugran",
    mediumUrl:
      "https://avikajugran.medium.com/how-to-tell-him-what-i-feel-2bacf0ba0f56",
    substackUrl:
      "https://avikajugran.substack.com/p/how-to-tell-him-what-i-feel",
  },

  {
    slug: "if-i-break-will-you-still-stay",
    plateNumber: "X",
    title: "If I Break, Will You Still Stay?",
    subtitle: "Poetry",
    excerpt:
      "When the rain hides my tears, will you still hold me close, or drift away like my past slipping further from me?",
    stanzas: [["If I break, will you still stay?", "When the rain hides my tears,", "When my voice tumbles in silence", "Will you still hold me close,", "Like you did before", "Or drift away,", "Like my past slipping further from me?"], ["Will you still cup my face in your palms,", "And whisper that your love remains?", "Or will you return,", "Like a nightmare", "To tell me you don't love me anymore?"]],
    dateLabel: "Undated",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: false,
    coverImage: "https://user-cdn.hackclub-assets.com/01a2b792-c274-7a06-992d-e8e637cc66a0/ifibreak.jpeg",
    coverAlt: "Cover image for If I Break, Will You Still Stay? by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/if-i-break-will-you-still-stay-6c965c56f11b",
    substackUrl: "https://avikajugran.substack.com/p/if-i-break-will-you-still-stay",
  },

  {
    slug: "i-saw-him-again",
    plateNumber: "XI",
    title: "I Saw Him Again",
    subtitle: "Poetry",
    excerpt:
      "I saw him again in my dreams, like a nightmare I couldn't escape. Why does love linger in dreams when it left in reality?",
    stanzas: [["I saw him again in my dreams,", "Like a nightmare I couldn't escape.", "It felt so real.", "But why did he tell me", "He still loves me?", "He said he'd never leave", "Yet all I remember", "Is the echo of his absence."], ["If he was meant to go", "Why does he return", "Only in the quiet hours", "Holding my face", "Like I still belong to him", "Wiping tears", "He no longer sees,", "Saying things", "He never wanted to keep?"], ["Why does love linger", "In dreams", "When it left in reality", "Why?"]],
    dateLabel: "Undated",
    inLanguage: "en",
    readingTime: "Est. 1 min read",
    featured: false,
    coverImage: "https://user-cdn.hackclub-assets.com/01a2b792-c089-7d62-9d72-b9423f2614d9/isawhimagain.jpeg",
    coverAlt: "Cover image for I Saw Him Again by Avika Jugran",
    mediumUrl: "https://avikajugran.medium.com/i-saw-him-again-in-my-dreams-f3859a3c681c",
    substackUrl: "https://avikajugran.substack.com/p/i-saw-him-again",
  },
];
