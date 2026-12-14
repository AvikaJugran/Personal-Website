"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);

  const currentPath = normalizePath(pathname || "/");
  const mobileOpen = openPath === currentPath;

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenPath(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-stone)] bg-[var(--bg-ivory)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="font-cormorant text-xl font-medium tracking-[0.22em] text-[var(--text-charcoal)] uppercase transition-colors duration-200 hover:text-[var(--accent-gold)] sm:text-2xl"
        >
          {siteConfig.wordmark}
        </Link>

        <nav aria-label="Primary" className="flex items-center">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-stone)] px-3.5 py-2 text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            onClick={() =>
              setOpenPath((prev) => (prev === currentPath ? null : currentPath))
            }
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="stroke-current"
            >
              {mobileOpen ? (
                <path
                  d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M2 4.5H14M2 8H14M2 11.5H14"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {siteConfig.navItems.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--accent-burgundy)]"
                        : "text-[var(--text-walnut)] hover:text-[var(--accent-gold)]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--accent-gold)]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {mobileOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-[var(--border-stone)] bg-[var(--bg-parchment)]/95 lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col divide-y divide-[var(--border-stone)] px-6 py-2 sm:px-8">
            {siteConfig.navItems.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`flex min-h-12 items-center justify-between py-3 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                      isActive
                        ? "text-[var(--accent-burgundy)]"
                        : "text-[var(--text-charcoal)] hover:text-[var(--accent-gold)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-cormorant text-xs italic tracking-normal text-[var(--accent-gold)]">
                        Current
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
