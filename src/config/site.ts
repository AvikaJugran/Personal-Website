export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Avika Jugran",
  wordmark: "AVIKA JUGRAN",
  tagline: "Poet. Writer. Novelist.",
  subtitle:
    "Young, passionate Indian poet, writer, and novelist exploring literature, world cultures, and the quiet depths of human experience.",
  description:
    "The official literary archive of Avika Jugran — a young, passionate Indian poet, writer, and novelist. Explore her original poetry, forthcoming novel You Are the Reason, essays, and literary journey toward British universities and diverse world cultures.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://avikajugran.dino.icu",
  author: {
    name: "Avika Jugran",
    alternateName: "Avika Jugran",
    role: "Poet, Writer & Novelist",
    email: "avikawrites17@gmail.com",
  },
  images: {
    hero: "https://user-cdn.hackclub-assets.com/01a279dd-1718-7cf1-b6c0-9795e0770a5f/863149875_17912744973517742_2598370496840332417_n.webp",
    aboutPreview:
      "https://user-cdn.hackclub-assets.com/01a279dd-1572-7937-b4eb-84f6429576d9/765239707_17900985165517742_352813331981682519_n.jpg",
    portrait:
      "https://user-cdn.hackclub-assets.com/01a27a91-5505-7634-bbd4-43f50478a837/screen_shot_2026-12-15_at_10.07.30_pm.png",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Poems", href: "/poems/" },
    { label: "Novels", href: "/novels/" },
    { label: "Photos", href: "/photos/" },
  ] satisfies NavItem[],
  socialPlaceholders: [
    { label: "Substack", href: "https://avikajugran.substack.com/" },
    { label: "Medium", href: "https://avikajugran.medium.com/" },
    { label: "Instagram", href: "https://www.instagram.com/avikawritess/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/avikajugran/" },
  ],
} as const;

export function getCanonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${base}${normalizedPath}`;
}
