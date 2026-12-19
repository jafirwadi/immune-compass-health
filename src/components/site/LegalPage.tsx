import type { ReactNode } from "react";

import { Container, Note, PageHero, type Crumb } from "./blocks";

export type LegalSection = { heading: string; body: ReactNode };

/** Shared layout for the draft privacy, terms and medical disclaimer pages. */
export function LegalPage({ title, lead, crumbs, sections }: { title: string; lead: string; crumbs: Crumb[]; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={crumbs} title={title} lead={lead} />
      <Container width="text" className="pb-20 pt-4">
        <Note tone="outline" title="Draft for review">
          This page is a draft written for a website concept. It has not been reviewed by the practice or by legal counsel, names no
          legal entity, and must be replaced with approved wording before any launch.
        </Note>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl sm:text-[1.7rem]">{s.heading}</h2>
              <div className="mt-3 space-y-4 text-foreground/90 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{s.body}</div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
