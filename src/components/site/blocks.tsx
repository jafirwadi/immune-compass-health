import { Fragment, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { To } from "@/lib/paths";
import type { SiteImage } from "@/lib/images";
import { sources, type SourceKey } from "@/content/sources";
import type { Faq } from "@/content/services";
import { Curve } from "./Illustrations";

/* ---------- Layout ---------- */

export function Container({ className, children, width = "wide" }: { className?: string | undefined; children: ReactNode; width?: "wide" | "text" }) {
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8", width === "wide" ? "max-w-6xl" : "max-w-3xl", className)}>{children}</div>
  );
}

const tones = {
  plain: "",
  tint: "bg-secondary/60",
  sand: "bg-sand/45",
  deep: "bg-primary text-primary-foreground",
} as const;

export function Section({
  title,
  intro,
  children,
  tone = "plain",
  id,
  className,
  width = "wide",
  align = "left",
}: {
  title?: string | undefined;
  intro?: ReactNode | undefined;
  children?: ReactNode;
  tone?: keyof typeof tones;
  id?: string | undefined;
  className?: string | undefined;
  width?: "wide" | "text";
  align?: "left" | "center";
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24 print:hidden", tones[tone], className)}>
      <Container width={width}>
        {title ? (
          <div className={cn("mb-10 max-w-2xl sm:mb-14", align === "center" && "mx-auto text-center")}>
            <h2 className="text-3xl sm:text-[2.35rem]">{title}</h2>
            {intro ? <p className={cn("mt-4 text-lg", tone === "deep" ? "text-primary-foreground/80" : "text-muted-foreground")}>{intro}</p> : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}

/* ---------- Buttons and links ---------- */

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium transition-colors duration-200";
export const btn = {
  primary: cn(btnBase, "bg-primary text-primary-foreground hover:bg-evergreen-deep"),
  outline: cn(btnBase, "border border-primary/30 text-primary hover:border-primary/60 hover:bg-secondary"),
  light: cn(btnBase, "bg-background text-primary hover:bg-secondary"),
  ghostLight: cn(btnBase, "border border-primary-foreground/35 text-primary-foreground hover:bg-primary-foreground/10"),
};

export function ArrowLink({ to, children, className }: { to: To; children: ReactNode; className?: string | undefined }) {
  return (
    <Link to={to} className={cn("group inline-flex items-center gap-1.5 font-medium text-primary", className)}>
      <span className="underline decoration-primary/30 underline-offset-4 transition-colors group-hover:decoration-primary">{children}</span>
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string | undefined }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("text-link", className)}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ---------- Page header ---------- */

export type Crumb = { label: string; to?: To };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5" aria-hidden="true" />
            {c.to ? (
              <Link to={c.to} className="hover:text-primary">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
  tone = "tint",
}: {
  eyebrow?: string | undefined;
  title: string;
  lead?: ReactNode | undefined;
  crumbs?: Crumb[] | undefined;
  children?: ReactNode;
  aside?: ReactNode;
  tone?: "tint" | "sand";
}) {
  return (
    <header className={cn("relative overflow-hidden print:hidden", tone === "tint" ? "bg-secondary/70" : "bg-sand/55")}>
      <Container className="relative pb-14 pt-10 sm:pb-20 sm:pt-14">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <div className={cn("grid items-center gap-10", aside ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]" : "")}>
          <div className="rise-in max-w-2xl">
            {eyebrow ? <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-sage-deep">{eyebrow}</p> : null}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {lead ? <p className="mt-5 text-lg text-muted-foreground sm:text-xl">{lead}</p> : null}
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          {aside ? <div className="hidden lg:block">{aside}</div> : null}
        </div>
      </Container>
      <Curve className="-mb-px text-background" />
    </header>
  );
}

/* ---------- Images ---------- */

export function Photo({
  image,
  className,
  priority = false,
  imgClassName,
}: {
  image: SiteImage;
  className?: string | undefined;
  priority?: boolean;
  imgClassName?: string | undefined;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[1.5rem] bg-sand", className)}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        decoding="async"
        className={cn("size-full object-cover", imgClassName)}
      />
    </div>
  );
}

/* ---------- Text with inline citations ---------- */

/** Renders copy containing [[sourceKey]] markers as inline links to the cited source. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\[\[([a-zA-Z]+)\]\]/g);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        const source = sources[part as SourceKey];
        if (!source) return null;
        return (
          <a
            key={i}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-[0.82em] text-sage-deep underline decoration-sage underline-offset-2 hover:text-primary"
          >
            ({source.short})<span className="sr-only"> source: {source.title}, opens in a new tab</span>
          </a>
        );
      })}
    </>
  );
}

export function SourceList({ keys, title = "Sources" }: { keys: SourceKey[]; title?: string }) {
  return (
    <aside aria-label={title} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 className="text-xl">{title}</h2>
      <ol className="mt-4 space-y-3 text-[0.95rem]">
        {keys.map((k) => {
          const s = sources[k];
          return (
            <li key={k} className="flex gap-3">
              <ArrowUpRight className="mt-1 size-4 shrink-0 text-sage-deep" aria-hidden="true" />
              <span>
                <ExternalLink href={s.url}>{s.title}</ExternalLink>
                <span className="text-muted-foreground">. {s.org}.</span>
              </span>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

/* ---------- Lists, notes, FAQs ---------- */

export function CheckList({ items, className }: { items: string[]; className?: string | undefined }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Note({
  title,
  children,
  tone = "sand",
  className,
}: {
  title?: string | undefined;
  children: ReactNode;
  tone?: "sand" | "tint" | "outline";
  className?: string | undefined;
}) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-2xl p-5 text-[0.95rem] sm:p-6",
        tone === "sand" && "bg-sand/60",
        tone === "tint" && "bg-secondary",
        tone === "outline" && "border border-primary/25 bg-card",
        className,
      )}
    >
      {title ? <p className="mb-1.5 font-serif text-lg text-foreground">{title}</p> : null}
      <div className="text-foreground/85">{children}</div>
    </div>
  );
}

export function FaqList({ items, className }: { items: Faq[]; className?: string | undefined }) {
  return (
    <Accordion type="single" collapsible className={cn("border-t border-border", className)}>
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="border-border">
          <AccordionTrigger className="gap-6 py-5 text-left font-serif text-lg font-medium hover:no-underline [&>svg]:size-5 [&>svg]:text-sage-deep">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-base text-muted-foreground">
            <Rich text={f.a} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/* ---------- Closing call to action ---------- */

export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { label: string; to: To };
  secondary?: { label: string; to: To } | undefined;
}) {
  return (
    <section className="px-5 pb-16 pt-4 sm:px-8 sm:pb-24 print:hidden">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-primary px-7 py-14 text-primary-foreground sm:px-14 sm:py-16 lg:py-20">
        {/* The compass is centred on the top-right corner and sized so it stays clear of the centred text. */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-32 opacity-[0.14] sm:-right-22 sm:-top-22 sm:size-44 lg:-right-52 lg:-top-52 lg:size-[26rem] xl:-right-64 xl:-top-64 xl:size-[32rem]"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="200" cy="200" r="190" />
          <circle cx="200" cy="200" r="140" />
          <circle cx="200" cy="200" r="90" />
          <path d="M200 10v380M10 200h380" />
        </svg>
        <div className="relative mx-auto w-full max-w-xl text-center">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-primary-foreground/80">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link to={primary.to} className={btn.light}>
              {primary.label}
            </Link>
            {secondary ? (
              <Link to={secondary.to} className={btn.ghostLight}>
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Standard reminder that pages are education only. */
export function EducationNote({ children }: { children?: ReactNode }) {
  return (
    <Note tone="sand">
      {children ?? (
        <>
          This page is general education and cannot diagnose any condition. It is not a substitute for care from a clinician who knows your
          history. In an emergency, call your local emergency number.
        </>
      )}
    </Note>
  );
}
