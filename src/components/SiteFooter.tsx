import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--accent-gold)]/35 bg-[var(--surface-dark)] text-[var(--text-on-dark)]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-cormorant text-2xl font-medium tracking-[0.22em] text-[var(--text-on-dark)] uppercase transition-colors hover:text-[var(--accent-gold)]"
            >
              {siteConfig.wordmark}
            </Link>
            <p className="mt-3 font-eb-garamond text-lg italic text-[var(--text-on-dark-muted)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-on-dark-muted)]/90">
              {siteConfig.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4">
            <h2 className="editorial-label text-[var(--accent-gold)]">
              Archive &amp; Navigation
            </h2>
            <nav aria-label="Footer navigation" className="mt-5">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {siteConfig.navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--text-on-dark-muted)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <h2 className="editorial-label text-[var(--accent-gold)]">
              Correspondence
            </h2>
            <div className="mt-5 space-y-3 text-sm text-[var(--text-on-dark-muted)]">
              <p>
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="underline decoration-[var(--accent-gold)]/50 underline-offset-4 transition-colors hover:text-[var(--accent-gold)]"
                >
                  {siteConfig.author.email}
                </a>
                <span className="mt-1 block text-xs text-[var(--text-on-dark-muted)]/70">
                  (Contact email placeholder)
                </span>
              </p>
              <div className="pt-3">
                <p className="editorial-label text-[10px] text-[var(--accent-gold)]/85">
                  Literary Profiles
                </p>
                <ul className="mt-2.5 space-y-2">
                  {siteConfig.socialPlaceholders.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        className="text-xs tracking-wide text-[var(--text-on-dark-muted)] transition-colors hover:text-[var(--accent-gold)]"
                      >
                        {social.label}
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
          className="my-12 h-px w-full bg-gradient-to-r from-[var(--accent-gold)]/50 via-[var(--accent-gold)]/20 to-transparent"
        />

        <div className="flex flex-col gap-4 text-xs tracking-wider text-[var(--text-on-dark-muted)]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-eb-garamond text-sm italic text-[var(--text-on-dark-muted)]">
            Literary Archive &amp; Collected Writings
          </p>
        </div>
      </div>
    </footer>
  );
}
