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
    "The official website of Avika Jugran, writer and poet. Explore her literary works, poetry, essays, novels, and biographical archive, featuring her writing, reflections, and literary journey.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://avikajugran.vercel.app",
  author: {
    name: "Avika Jugran",
    alternateName: "Avika Jugran",
    role: "Writer, Reader & Literary Observer",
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
    { label: "Alternative Website", href: "https://avikajugran.dino.icu/" },
  ],
} as const;

export function getCanonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${base}${normalizedPath}`;
}
