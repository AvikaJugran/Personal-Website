import type { ReactNode } from "react";

type StripColor = "yellow" | "orange" | "blue";

const stripColors: Record<StripColor, string> = {
  yellow: "#FFCA08",
  orange: "#F2380F",
  blue: "#1747FF",
};

interface TornPaperStripProps {
  color: StripColor;
  className?: string;
  children: ReactNode;
}

/**
 * Renders a jagged torn-paper collage strip with a deckled white paper edge,
 * inspired by tactile zine cutouts.
 */
export function TornPaperStrip({
  color,
  className = "",
  children,
}: TornPaperStripProps) {
  const fill = stripColors[color];

  return (
    <div className={`relative inline-block ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 600 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_0_rgba(34,26,23,0.12)]"
      >
        {/* Outer white deckled paper tear */}
        <path
          d="M14,14 L42,8 L75,14 L112,7 L154,13 L198,6 L245,12 L292,5 L340,12 L388,6 L436,13 L482,7 L532,14 L574,9 L592,26 L586,52 L595,78 L584,104 L552,113 L504,108 L456,115 L408,109 L360,114 L312,108 L264,115 L216,109 L168,114 L120,108 L72,115 L26,109 L8,92 L15,62 L6,34 Z"
          fill="#FFFFFF"
        />
        {/* Inner colored paper */}
        <path
          d="M20,19 L46,14 L78,19 L115,13 L156,18 L200,12 L246,17 L293,11 L341,17 L389,12 L437,18 L483,13 L530,19 L570,15 L585,29 L580,53 L588,77 L578,99 L548,107 L502,102 L455,109 L408,103 L360,108 L312,102 L264,109 L216,103 L168,108 L120,102 L72,109 L30,103 L15,89 L21,61 L13,36 Z"
          fill={fill}
        />
      </svg>
      <div className="relative z-10 px-8 py-4 sm:px-12 sm:py-5">{children}</div>
    </div>
  );
}

export function BlueMoonDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <path
        d="M39 8C25.5 10.5 16 23 18.5 37C21 50.5 34.5 59 48 56.5C38 54 31 45 30 34C29 22 33 13 39 8Z"
        fill="#1747FF"
      />
    </svg>
  );
}

export function GreenFlowerDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <path
        d="M32 6C36 6 37 16 35 23C41 18 49 12 53 16C57 20 49 27 42 30C50 32 58 35 56 41C54 47 45 43 38 39C40 47 41 56 34 57C27 58 27 48 29 41C23 46 15 52 11 47C7 42 15 35 22 32C14 30 6 27 8 21C10 15 19 19 26 24C24 16 26 6 32 6Z"
        fill="#05B82C"
      />
    </svg>
  );
}

export function YellowStarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <path
        d="M32 4L35 24L52 12L40 28L60 32L40 36L52 52L35 40L32 60L29 40L12 52L24 36L4 32L24 28L12 12L29 24L32 4Z"
        fill="#FFCA08"
      />
    </svg>
  );
}

export function PinkHeartDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <path
        d="M32 56C32 56 8 40 8 22C8 13.5 14.5 8 22 8C26.8 8 30.5 10.6 32 14C33.5 10.6 37.2 8 42 8C49.5 8 56 13.5 56 22C56 40 32 56 32 56Z"
        fill="#FF1F7D"
      />
    </svg>
  );
}
