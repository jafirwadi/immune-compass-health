import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

/**
 * Picks the section being read: the last one whose heading has reached the reading line.
 * `tops` are heading positions relative to the viewport, in page order.
 */
export function pickActiveSection(tops: { id: string; top: number }[], line: number, atPageEnd = false): string | null {
  const last = tops[tops.length - 1];
  if (atPageEnd && last) return last.id;
  let active: string | null = null;
  for (const t of tops) {
    if (t.top <= line) active = t.id;
    else break;
  }
  return active;
}

/** Follows the visitor's scroll position and returns the id of the section being read. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  // While a click is scrolling the page, the clicked item stays active.
  const lock = useRef<{ id: string; timer: number } | null>(null);
  const recomputeRef = useRef<() => void>(() => {});
  const key = ids.join("|");

  useEffect(() => {
    const headings = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // Where a heading lands after an anchor jump: sticky-header allowance set in CSS.
    const landing = () => {
      const first = headings[0];
      const margin = first ? parseFloat(getComputedStyle(first).scrollMarginTop) || 0 : 0;
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      return margin + padding;
    };
    const readingLine = () => Math.max(landing() + 8, window.innerHeight * 0.3);

    const recompute = () => {
      if (lock.current) return;
      const atPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const tops = headings.map((h) => ({ id: h.id, top: h.getBoundingClientRect().top }));
      setActive(pickActiveSection(tops, readingLine(), atPageEnd));
    };
    recomputeRef.current = recompute;

    let observer: IntersectionObserver | null = null;
    const observe = () => {
      observer?.disconnect();
      // The observed area is everything above the reading line, however far up, so a heading changes state
      // whenever it crosses the line in either direction, even when a jump skips past it in one step.
      const below = Math.max(0, Math.round(window.innerHeight - readingLine()));
      observer = new IntersectionObserver(recompute, {
        rootMargin: `1000000px 0px -${below}px 0px`,
        threshold: [0, 1],
      });
      headings.forEach((h) => observer?.observe(h));
    };
    observe();
    recompute();

    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(recompute);
    };
    const release = () => {
      if (!lock.current) return;
      window.clearTimeout(lock.current.timer);
      lock.current = null;
      recompute();
    };
    const onResize = () => {
      observe();
      later();
    };

    window.addEventListener("hashchange", later);
    window.addEventListener("popstate", later);
    window.addEventListener("scrollend", release);
    window.addEventListener("resize", onResize);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      if (lock.current) window.clearTimeout(lock.current.timer);
      lock.current = null;
      window.removeEventListener("hashchange", later);
      window.removeEventListener("popstate", later);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("resize", onResize);
    };
  }, [key]);

  const select = (id: string) => {
    if (lock.current) window.clearTimeout(lock.current.timer);
    const timer = window.setTimeout(() => {
      lock.current = null;
      recomputeRef.current();
    }, 1200);
    lock.current = { id, timer };
    setActive(id);
  };

  return { active, select };
}

/** Sticky "On this page" list that highlights the section currently being read. */
export function OnThisPage({ items, className }: { items: TocItem[]; className?: string | undefined }) {
  const { active, select } = useActiveSection(items.map((i) => i.id));
  return (
    <nav aria-label="On this page" className={cn("hidden h-fit lg:sticky lg:top-36 lg:block", className)}>
      <p className="font-serif text-lg">On this page</p>
      <ol className="mt-4 space-y-1 border-l border-border text-[0.93rem]">
        {items.map((t) => {
          const current = active === t.id;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                onClick={() => select(t.id)}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 transition-colors",
                  current
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-primary",
                )}
              >
                {t.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
