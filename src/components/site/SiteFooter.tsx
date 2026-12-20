import { Link } from "@tanstack/react-router";

import { BRAND, NAV } from "@/content/site";
import { sources } from "@/content/sources";
import type { To } from "@/lib/paths";
import { Logo } from "./Logo";

const practice: { label: string; to: To }[] = [
  { label: "Patient journey", to: "/patient-journey" },
  { label: "Request care", to: "/request-care" },
  { label: "Contact", to: "/contact" },
  { label: "Referring clinicians", to: "/referring-clinicians" },
  { label: "Questions & answers", to: "/faq" },
];

const legal: { label: string; to: To }[] = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Medical disclaimer", to: "/medical-disclaimer" },
];

const footerSources = [sources.niams, sources.nidcr, sources.sjfSymptoms, sources.acr, sources.medline];

export function SiteFooter() {
  const columns = [
    { label: "Conditions", links: NAV[0]?.links ?? [] },
    { label: "Care", links: (NAV[1]?.links ?? []).slice(0, 5) },
    { label: "Learn", links: [...(NAV[3]?.links ?? []).slice(0, 4), ...(NAV[2]?.links ?? [])] },
    { label: "Next steps", links: practice },
  ];

  return (
    <footer className="bg-evergreen-deep text-primary-foreground print:hidden">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <div>
            <Link to="/" className="inline-block rounded-md">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-xs font-serif text-lg text-primary-foreground/85">{BRAND.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {columns.map((col) => (
              <div key={col.label}>
                <h2 className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/60">{col.label}</h2>
                <ul className="mt-4 space-y-2.5 text-[0.93rem]">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-primary-foreground/85 hover:text-primary-foreground hover:underline hover:underline-offset-4">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 grid gap-8 border-t border-primary-foreground/15 pt-10 text-[0.88rem] leading-relaxed text-primary-foreground/75 md:grid-cols-2">
          <div className="space-y-3">
            <p>
              <strong className="font-medium text-primary-foreground">Medical disclaimer.</strong> The information on this website is for
              general education. It is not medical advice, does not diagnose any condition and does not create a physician-patient
              relationship. Always speak with a qualified clinician about your own health.
            </p>
            <p>
              <strong className="font-medium text-primary-foreground">In an emergency,</strong> call your local emergency number. Do not
              use this website to seek urgent help.
            </p>
          </div>
          <div className="space-y-3">
            <p>
              <strong className="font-medium text-primary-foreground">Patient education sources.</strong>{" "}
              {footerSources.map((s, i) => (
                <span key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-primary-foreground/40 underline-offset-2 hover:decoration-primary-foreground">
                    {s.short}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {i < footerSources.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
            <p>
              {BRAND.conceptNote} Nature photography from Unsplash. The clinician portrait is by{" "}
              <a
                href="https://unsplash.com/photos/man-in-white-dress-shirt-wearing-black-framed-eyeglasses-pTrhfmj2jDA"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-primary-foreground/40 underline-offset-2 hover:decoration-primary-foreground"
              >
                Usman Yousaf on Unsplash
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-[0.85rem] text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{BRAND.name}. A website concept.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary-foreground hover:underline hover:underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
