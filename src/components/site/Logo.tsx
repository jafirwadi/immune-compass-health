import { cn } from "@/lib/utils";
import { BRAND } from "@/content/site";

/** Compass / connected-cell mark. Also drawn in public/favicon.svg; keep the two in step. */
export function LogoMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden="true" fill="none">
      <circle cx="24" cy="24" r="18.5" stroke="currentColor" strokeWidth="1.6" />
      <g transform="rotate(38 24 24)">
        <path d="M24 9.5 28 24h-8L24 9.5Z" fill="currentColor" />
        <path d="M24 38.5 20 24h8l-4 14.5Z" fill="var(--color-sage)" />
      </g>
      <circle cx="24" cy="24" r="2" fill="var(--color-background)" />
      <path d="M38.6 12.6 43 8.4M9.4 35.4 5.6 39" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="38.6" cy="12.6" r="3.1" fill="var(--color-sage)" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="43.6" cy="7.8" r="1.7" fill="currentColor" />
      <circle cx="9.4" cy="35.4" r="2.6" fill="var(--color-background)" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="5" cy="39.6" r="1.4" fill="var(--color-sage)" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string | undefined; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", tone === "light" ? "text-primary-foreground" : "text-primary", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.15rem] font-medium tracking-tight">Immune Compass</span>
        <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.32em] opacity-75">Health</span>
      </span>
      <span className="sr-only">{BRAND.name} home</span>
    </span>
  );
}
