export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Avika Jugran",
  wordmark: "AVIKA JUGRAN",
  tagline: "Writer. Reader. Observer.",
  subtitle:
    "Exploring literature, poetry, stories and the ideas that make us human.",
  description:
    "The literary home of Avika Jugran — writer, reader, and observer. Explore novels, poetry, prose, essays, and a curated reading journal.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://avikajugran.vercel.app/",
  author: {
    name: "Avika Jugran",
    alternateName: "Avika Jugran",
    role: "Writer, Reader & Literary Observer",
    email: "avikawrites17@gmail.com",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Novels", href: "/novels/" },
    { label: "Poems", href: "/poems/" },
    { label: "Prose", href: "/prose/" },
    { label: "Essays", href: "/essays/" },
    { label: "Reading Journal", href: "/reading-journal/" },
    { label: "About", href: "/about/" },
  ] satisfies NavItem[],
  socialPlaceholders: [
    { label: "Substack (Placeholder)", href: "#social-substack" },
    { label: "Instagram", href: "https://www.instagram.com/blehhavuu/" },
  ],
} as const;

export function getCanonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${base}${normalizedPath}`;
}
