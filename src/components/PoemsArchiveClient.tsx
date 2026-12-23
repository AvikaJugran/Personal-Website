"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import {
  getFeaturedPoems,
  getPoemCoverAlt,
  type PoemEntry,
} from "@/data/writings";

interface PoemsArchiveClientProps {
  poems: PoemEntry[];
}

type TabKey = "featured" | "all";

export function PoemsArchiveClient({ poems }: PoemsArchiveClientProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("featured");

  const featuredPoems = getFeaturedPoems(poems);
  const visiblePoems = activeTab === "featured" ? featuredPoems : poems;

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, current: TabKey) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(current === "featured" ? "all" : "featured");
    }
  }

  return (
    <div>
      {/* Editorial Tab Bar */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-stone)] sm:flex-row sm:items-end sm:justify-between">
        <div
          role="tablist"
          aria-label="Poetry Archive Views"
          className="flex items-center gap-8"
        >
          <button
            type="button"
            role="tab"
            id="tab-featured"
            aria-selected={activeTab === "featured"}
            aria-controls="panel-poems"
            tabIndex={activeTab === "featured" ? 0 : -1}
            onClick={() => setActiveTab("featured")}
            onKeyDown={(e) => handleTabKeyDown(e, "featured")}
            className={`relative min-h-11 pb-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
              activeTab === "featured"
                ? "text-[var(--accent-burgundy)]"
                : "text-[var(--text-walnut)] hover:text-[var(--accent-gold)]"
            }`}
          >
            Featured ({featuredPoems.length})
            {activeTab === "featured" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--accent-gold)]"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-all"
            aria-selected={activeTab === "all"}
            aria-controls="panel-poems"
            tabIndex={activeTab === "all" ? 0 : -1}
            onClick={() => setActiveTab("all")}
            onKeyDown={(e) => handleTabKeyDown(e, "all")}
            className={`relative min-h-11 pb-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
              activeTab === "all"
                ? "text-[var(--accent-burgundy)]"
                : "text-[var(--text-walnut)] hover:text-[var(--accent-gold)]"
            }`}
          >
            All ({poems.length})
            {activeTab === "all" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--accent-gold)]"
              />
            )}
          </button>
        </div>

        <p className="pb-3.5 text-xs tracking-[0.14em] text-[var(--text-walnut)] uppercase">
          {activeTab === "featured"
            ? `Curated Selection — ${featuredPoems.length} ${
                featuredPoems.length === 1 ? "Work" : "Works"
              }`
            : `Complete Folio — ${poems.length} ${
                poems.length === 1 ? "Work" : "Works"
              }`}
        </p>
      </div>

      {/* Tabular Vertical Clickable Rectangles */}
      <div
        id="panel-poems"
        role="tabpanel"
        aria-labelledby={activeTab === "featured" ? "tab-featured" : "tab-all"}
        className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visiblePoems.map((poem) => (
          <article key={poem.slug} className="group flex">
            <Link
              href={`/poems/${poem.slug}/`}
              className="zine-card flex w-full flex-col p-4"
            >
              {/* Vertical Cover Image / Placeholder */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-[var(--text-charcoal)] bg-[var(--bg-parchment)]">
                {poem.coverImage ? (
                  <Image
                    src={poem.coverImage}
                    alt={getPoemCoverAlt(poem)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between bg-[#FFCA08] p-6 text-center">
                    <span className="rounded-full bg-[#F2380F] px-3 py-1 font-fredoka text-[10px] font-bold tracking-wider text-white uppercase">
                      {poem.plateNumber}
                    </span>

                    <div className="my-auto flex flex-col items-center">
                      <p className="font-fredoka text-2xl font-bold text-[var(--text-charcoal)]">
                        {poem.title}
                      </p>
                      <p className="mt-2 max-w-[18ch] text-xs font-medium leading-relaxed text-[#D93814]">
                        {poem.subtitle}
                      </p>
                    </div>

                    <span className="font-caveat text-lg font-bold text-[#1747FF]">
                      Avika Jugran
                    </span>
                  </div>
                )}
              </div>

              {/* Poem Details */}
              <div className="flex flex-1 flex-col justify-between pt-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-wider uppercase">
                    <span className="rounded-full bg-[#FFCA08] px-2.5 py-0.5 font-fredoka text-[var(--text-charcoal)]">
                      {poem.plateNumber}
                    </span>
                    <span className="text-[#D93814]">
                      {poem.dateLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-fredoka text-2xl font-bold leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[#F2380F]">
                    {poem.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {poem.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[var(--border-stone)] pt-4">
                  <span className="text-xs font-semibold tracking-wider text-[var(--text-walnut)] uppercase">
                    {poem.readingTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-fredoka text-xs font-bold tracking-wider text-[#1747FF] uppercase group-hover:text-[#F2380F]">
                    <span>Read Poem</span>
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
