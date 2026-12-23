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
    <header className="sticky top-0 z-40 border-b-2 border-[var(--text-charcoal)] bg-[#FDF9F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-caveat text-3xl font-bold tracking-tight text-[var(--accent-burgundy)] transition-transform duration-200 hover:-rotate-1 sm:text-4xl"
        >
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--text-charcoal)] bg-[var(--accent-gold)] px-4 py-1.5 font-fredoka text-xs font-semibold tracking-wider text-[var(--text-charcoal)] uppercase shadow-[2px_2px_0_var(--text-charcoal)] transition-transform active:translate-y-0.5 lg:hidden"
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
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 4.5H14M2 8H14M2 11.5H14"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          <ul className="hidden items-center gap-3 lg:flex xl:gap-4">
            {siteConfig.navItems.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center rounded-full px-4 py-1.5 font-fredoka text-xs font-semibold tracking-wider uppercase transition-all duration-150 ${
                      isActive
                        ? "border-2 border-[var(--text-charcoal)] bg-[var(--accent-burgundy)] text-white shadow-[2px_2px_0_var(--text-charcoal)]"
                        : "border-2 border-transparent text-[var(--text-charcoal)] hover:border-[var(--text-charcoal)] hover:bg-[var(--accent-gold)]"
                    }`}
                  >
                    {item.label}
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
          className="border-t-2 border-[var(--text-charcoal)] bg-[#FDF9F2] lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col divide-y divide-[var(--border-stone)] px-6 py-2 sm:px-8">
            {siteConfig.navItems.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`flex min-h-12 items-center justify-between py-3 font-fredoka text-sm font-semibold tracking-wider uppercase transition-colors ${
                      isActive
                        ? "text-[var(--accent-burgundy)]"
                        : "text-[var(--text-charcoal)] hover:text-[var(--accent-burgundy)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="rounded-full bg-[var(--accent-gold)] px-2.5 py-0.5 text-[10px] text-[var(--text-charcoal)]">
                        Here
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
