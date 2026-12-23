interface SectionDividerProps {
  label?: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-[var(--border-stone)]"
      />
      {label && (
        <span className="editorial-label text-[var(--accent-gold)]">
          {label}
        </span>
      )}
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-[var(--border-stone)]"
      />
    </div>
  );
}
