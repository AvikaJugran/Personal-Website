export interface NavItem {
  label: string;
  href: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://avikajugran.dino.icu";

export const SITE_ORIGIN = rawSiteUrl.replace(/\/+$/, "");

export const SCHEMA_IDS = {
  person: `${SITE_ORIGIN}/#person`,
  website: `${SITE_ORIGIN}/#website`,
} as const;

export const siteConfig = {
  name: "Avika Jugran",
  wordmark: "AVIKA JUGRAN",
  tagline: "Poet. Writer. Novelist.",
  subtitle:
    "Young, passionate Indian poet, writer, and novelist exploring literature, world cultures, and the quiet depths of human experience.",
  description:
    "Avika Jugran is an Indian poet, writer, and novelist exploring the intersections of literature, poetry, philosophy, and human experience. Her interests include narrative prose, storytelling, and cross-cultural perspectives. She aspires to pursue higher education in literature at a distinguished British university while exploring literary traditions and cultures from around the world.",
  url: SITE_ORIGIN,
  author: {
    name: "Avika Jugran",
    givenName: "Avika",
    familyName: "Jugran",
    alternateName: "Avika Jugran",
    identifier: "avikajugran",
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
  ] satisfies NavItem[],
  socialPlaceholders: [
    { label: "Substack", href: "https://avikajugran.substack.com/" },
    { label: "Medium", href: "https://avikajugran.medium.com/" },
    { label: "Instagram", href: "https://www.instagram.com/avikawritess/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/avikajugran/" },
  ],
  additionalSameAs: [
    "https://medium.com/@avikawrites17",
  ],
} as const;

export const officialSameAsUrls: string[] = Array.from(
  new Set([
    ...siteConfig.socialPlaceholders.map((profile) => profile.href),
    ...siteConfig.additionalSameAs,
  ]),
);

export function getCanonicalUrl(path: string): string {
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${SITE_ORIGIN}${normalizedPath}`;
}
