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
    "https://avika.dino.icu/",
  author: {
    name: "Avika Jugran",
    alternateName: "Avika Jugran",
    role: "Writer, Reader & Literary Observer",
    email: "avikawrites17@gmail.com",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Poems", href: "/poems/" },
    { label: "Novels", href: "/novels/" },
  ] satisfies NavItem[],
  socialPlaceholders: [
    { label: "Substack", href: "https://substack.com/@avikajugran" },
    { label: "Instagram", href: "https://www.instagram.com/blehhavuu/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/avikajugran/" },
  ],
} as const;

export function getCanonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${base}${normalizedPath}`;
}
