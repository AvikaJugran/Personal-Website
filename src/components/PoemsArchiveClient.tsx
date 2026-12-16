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
        className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visiblePoems.map((poem) => (
          <article key={poem.slug} className="group flex">
            <Link
              href={`/poems/${poem.slug}/`}
              className="flex w-full flex-col border border-[var(--border-stone)] bg-[var(--bg-ivory)] transition-colors duration-200 hover:border-[var(--accent-gold)] hover:bg-[var(--bg-parchment)]/45"
            >
              {/* Vertical Cover Image / Placeholder */}
              <div className="border-b border-[var(--border-stone)] bg-[var(--bg-parchment)]/65 p-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-stone)] bg-[var(--bg-ivory)]">
                  {poem.coverImage ? (
                    <Image
                      src={poem.coverImage}
                      alt={getPoemCoverAlt(poem)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between border border-dashed border-[var(--accent-gold)]/55 bg-gradient-to-b from-[var(--bg-ivory)] to-[var(--bg-parchment)]/70 p-6 text-center">
                      <span className="editorial-label text-[10px] text-[var(--accent-gold)]">
                        {poem.plateNumber}
                      </span>

                      <div className="my-auto flex flex-col items-center">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rotate-45 border border-[var(--accent-gold)]"
                        />
                        <p className="mt-4 font-cormorant text-xl italic text-[var(--text-charcoal)]">
                          Cover Image Placeholder
                        </p>
                        <p className="mt-1.5 max-w-[18ch] text-[11px] leading-relaxed text-[var(--text-walnut)]">
                          Vertical artwork or manuscript plate
                        </p>
                      </div>

                      <span className="text-[10px] tracking-[0.2em] text-[var(--text-walnut)]/75 uppercase">
                        Avika Jugran
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Poem Details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] uppercase">
                    <span className="font-medium text-[var(--accent-burgundy)]">
                      {poem.plateNumber}
                    </span>
                    <span className="text-[var(--text-walnut)]">
                      {poem.dateLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-playfair text-2xl font-medium leading-snug text-[var(--text-charcoal)] text-balance transition-colors group-hover:text-[var(--accent-burgundy)]">
                    {poem.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-walnut)] text-pretty">
                    {poem.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-stone)] pt-4">
                  <span className="text-xs tracking-[0.12em] text-[var(--text-walnut)] uppercase">
                    {poem.readingTime}
                  </span>
                  <span className="editorial-link text-xs font-medium tracking-[0.16em] text-[var(--text-charcoal)] uppercase group-hover:text-[var(--accent-gold)]">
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
