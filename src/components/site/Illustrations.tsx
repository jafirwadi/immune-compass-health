import { cn } from "@/lib/utils";

type Props = { className?: string | undefined };

/** Loose cluster of connected cells: the quiet scientific accent used behind page headers. */
export function CellCluster({ className }: Props) {
  return (
    <svg viewBox="0 0 320 320" fill="none" aria-hidden="true" className={cn("text-sage-deep", className)}>
      <g stroke="currentColor" strokeWidth="1" opacity="0.55">
        <path d="M92 96 168 64M168 64l72 58M240 122l-34 92M206 214l-96 22M110 236 92 96M168 64l38 150M92 96l148 26M110 236l130-114" />
      </g>
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="92" cy="96" r="22" fill="var(--color-eucalyptus)" />
        <circle cx="168" cy="64" r="14" fill="var(--color-background)" />
        <circle cx="240" cy="122" r="28" fill="var(--color-eucalyptus)" />
        <circle cx="206" cy="214" r="17" fill="var(--color-background)" />
        <circle cx="110" cy="236" r="26" fill="var(--color-sand)" />
        <circle cx="160" cy="150" r="9" fill="var(--color-sage)" />
      </g>
      <g fill="currentColor">
        <circle cx="92" cy="96" r="5" />
        <circle cx="240" cy="122" r="6.5" />
        <circle cx="110" cy="236" r="5.5" />
        <circle cx="168" cy="64" r="3" />
        <circle cx="206" cy="214" r="3.5" />
      </g>
      <circle cx="160" cy="160" r="150" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 7" opacity="0.5" />
    </svg>
  );
}

/** Single botanical stem in line work. */
export function Sprig({ className }: Props) {
  return (
    <svg viewBox="0 0 120 260" fill="none" aria-hidden="true" className={cn("text-sage-deep", className)}>
      <path d="M62 256C58 190 66 120 56 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      {[
        [60, 214, -38, 1],
        [60, 178, 34, -1],
        [62, 140, -34, 1],
        [61, 104, 36, -1],
        [59, 70, -30, 1],
        [57, 40, 32, -1],
      ].map(([x, y, rot, dir], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path
            d={`M0 0c${12 * (dir ?? 1)} -16 ${30 * (dir ?? 1)} -18 ${44 * (dir ?? 1)} -6c${-14 * (dir ?? 1)} 14 ${-32 * (dir ?? 1)} 14 ${-44 * (dir ?? 1)} 6Z`}
            fill={i % 2 ? "var(--color-eucalyptus)" : "var(--color-sage)"}
            fillOpacity="0.55"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

/** Soft organic curve that closes a tinted band. */
export function Curve({ className, flip = false }: Props & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-8 w-full sm:h-12", flip && "rotate-180", className)}
    >
      <path d="M0 64h1440V22C1180 62 920 2 640 18 400 32 200 58 0 14v50Z" fill="currentColor" />
    </svg>
  );
}

/** Compass rose in fine line work for the journey and approach pages. */
export function CompassRose({ className }: Props) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={cn("text-sage-deep", className)}>
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.9" strokeDasharray="1.5 6" />
      <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="1" />
      <path d="M100 14 110 100 100 186 90 100 100 14Z" fill="var(--color-eucalyptus)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
      <path d="M14 100 100 90 186 100 100 110 14 100Z" fill="var(--color-sand)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
      <path d="M100 14 110 100H90L100 14Z" fill="var(--color-sage)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="5" fill="var(--color-background)" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
