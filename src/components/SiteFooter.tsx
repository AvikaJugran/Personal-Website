import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-[var(--text-charcoal)] bg-[#1747FF] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-caveat text-4xl font-bold text-[#FFD1E8] transition-colors hover:text-[#FFCA08]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 font-fredoka text-base font-medium text-[#FFCA08]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/90">
              {siteConfig.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4">
            <h2 className="inline-block rounded-full bg-[#FFCA08] px-4 py-1 font-fredoka text-xs font-bold tracking-wider text-[#221A17] uppercase">
              Pages
            </h2>
            <nav aria-label="Footer navigation" className="mt-5">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {siteConfig.navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-fredoka text-sm font-medium text-white/95 transition-colors hover:text-[#FFCA08]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/photos/"
                    className="font-fredoka text-sm font-medium text-white/95 transition-colors hover:text-[#FFCA08]"
                  >
                    Photos
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <h2 className="inline-block rounded-full bg-[#F2380F] px-4 py-1 font-fredoka text-xs font-bold tracking-wider text-white uppercase">
              Correspondence
            </h2>
            <div className="mt-5 space-y-3 text-sm text-white/90">
              <p>
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="underline decoration-[#FFCA08] underline-offset-4 transition-colors hover:text-[#FFCA08]"
                >
                  {siteConfig.author.email}
                </a>
              </p>
              <div className="pt-3">
                <p className="font-fredoka text-xs font-semibold tracking-wider text-[#FFD1E8] uppercase">
                  Literary Profiles
                </p>
                <ul className="mt-2.5 space-y-2">
                  {siteConfig.socialPlaceholders.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="text-xs tracking-wide text-white/90 transition-colors hover:text-[#FFCA08]"
                      >
                        {social.label} &rarr;
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="my-10 h-px w-full bg-white/25"
        />

        <div className="flex flex-col gap-4 text-xs tracking-wider text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-caveat text-lg font-semibold text-[#FFD1E8]">
            Literary Archive &amp; Collected Writings
          </p>
        </div>
      </div>
    </footer>
  );
}
