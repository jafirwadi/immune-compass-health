import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer } from "lucide-react";

import { btn, CheckList, Container, CtaBand, PageHero, Photo, Section } from "@/components/site/blocks";
import { ConceptDialog, Consent, Field, inputClass } from "@/components/site/forms";
import { LogoMark } from "@/components/site/Logo";
import { fieldErrors, workbookSchema } from "@/lib/enquiry";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

// TODO(owner): this printable workbook is an original layout written for this concept.
// It needs clinical approval before launch.

export const Route = createFileRoute("/resources/immune-confident-workbook")({
  head: () =>
    seo({
      title: "The Immune Compass Workbook: Free Appointment Preparation Guide",
      description:
        "A free, printable workbook for organising your symptom timeline, family history, life-stage context and questions before an appointment. For your private use.",
      path: "/resources/immune-confident-workbook",
    }),
  component: WorkbookPage,
});

const helps = [
  "Set out a timeline of when things began and how they changed",
  "Notice patterns in your own private copy",
  "Record family history and life-stage context",
  "Note what improves or worsens how you feel",
  "List the questions you most want answered",
];

const pages = [
  { title: "My timeline", hint: "Key moments, in order. Month and year are enough.", rows: ["When it began", "What changed next", "Diagnoses I have been given, and by whom", "Treatments tried and how they went"] },
  { title: "Patterns I notice", hint: "For your eyes only. Look for what repeats.", rows: ["Times of day or month", "Activities, foods or settings", "A good day looks like", "A difficult day looks like"] },
  { title: "Family history and life stages", hint: "Share what you know. Gaps are fine.", rows: ["Autoimmune or allergic conditions in relatives", "Life stages or transitions that seemed to matter", "Where I have lived and worked"] },
  { title: "What helps, what makes it worse", hint: "Two short lists are plenty.", rows: ["Things that help", "Things that make it worse", "Things I have stopped doing"] },
  { title: "Questions for my clinician", hint: "Put the most important first.", rows: ["1", "2", "3", "4", "5"] },
];

function Lines({ n = 3 }: { n?: number }) {
  return (
    <div className="mt-3 space-y-7 pb-2">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="h-px bg-border" />
      ))}
    </div>
  );
}

function WorkbookPage() {
  const [values, setValues] = useState({ name: "", email: "", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const result = workbookSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    setOpen(true);
  }

  function printWorkbook() {
    setOpen(false);
    // Let the dialog close before the print view is captured.
    window.setTimeout(() => window.print(), 250);
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources", to: "/resources" }, { label: "Workbook" }]}
        title="The Immune Compass Workbook"
        lead="A free, printable guide for bringing your story to an appointment in a form that is easy to follow. It is yours to keep; nothing you write in it is sent to us."
        aside={<Photo image={images.journal} priority className="aspect-[4/3]" />}
      >
        <a href="#get-workbook" className={btn.primary}>
          Get the workbook
        </a>
        <a href="#preview" className={btn.outline}>
          Preview the pages
        </a>
      </PageHero>

      <Section className="!pt-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">What it helps you do</h2>
            <CheckList items={helps} className="mt-6 text-lg" />
            <p className="mt-8 text-muted-foreground">
              The workbook does not diagnose anything and cannot predict an outcome. It is a way to organise what you already
              know so that an appointment can focus on what matters.
            </p>
          </div>

          <form id="get-workbook" noValidate onSubmit={submit} className="scroll-mt-40 rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9">
            <h2 className="text-2xl">Get your copy</h2>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">
              Name and email only. Please do not add any health information. This form is illustrative: nothing you enter is
              transmitted or stored.
            </p>
            <div className="mt-6 space-y-5">
              <Field label="Name" error={errors["name"]}>
                {(p) => <input {...p} type="text" autoComplete="name" className={inputClass} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />}
              </Field>
              <Field label="Email" error={errors["email"]}>
                {(p) => <input {...p} type="email" autoComplete="email" className={inputClass} value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />}
              </Field>
              <Consent checked={values.consent} onChange={(consent) => setValues({ ...values, consent })} error={errors["consent"]}>
                I understand this is a website concept, and that the workbook is general education rather than medical advice.
              </Consent>
              <button type="submit" className={`${btn.primary} w-full`}>
                Continue to the workbook
              </button>
              <button type="button" onClick={() => window.print()} className="mx-auto flex items-center gap-2 text-[0.95rem] text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                <Printer className="size-4" aria-hidden="true" /> Or print it now without entering anything
              </button>
            </div>
          </form>
        </div>
      </Section>

      {/* Printable workbook. Everything else on the page is hidden when printing. */}
      <section id="preview" className="scroll-mt-32 bg-sand/45 py-16 sm:py-24 print:bg-transparent print:py-0">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 print:hidden">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-[2.35rem]">Preview the pages</h2>
              <p className="mt-3 text-lg text-muted-foreground">Six pages. Print them, or save as a PDF from your browser’s print window.</p>
            </div>
            <button type="button" onClick={() => window.print()} className={btn.primary}>
              <Printer className="size-4" aria-hidden="true" /> Print or save as PDF
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 print:block">
            <div className="flex min-h-[26rem] flex-col justify-between rounded-2xl bg-primary p-8 text-primary-foreground shadow-soft print:min-h-[250mm] print:break-after-page print:rounded-none print:border print:border-primary print:bg-transparent print:text-foreground print:shadow-none">
              <LogoMark className="size-12" />
              <div>
                <p className="font-serif text-4xl leading-tight">The Immune Compass Workbook</p>
                <p className="mt-4 opacity-80">A private place to organise your story before an appointment.</p>
              </div>
              <p className="text-sm opacity-75">
                For your personal use. General education only; not medical advice and not a diagnostic tool. Keep your completed
                copy private and share it only with your own clinicians.
              </p>
            </div>
            {pages.map((page, i) => (
              <div key={page.title} className="rounded-2xl border border-border bg-card p-8 shadow-soft print:min-h-[250mm] print:break-after-page print:rounded-none print:border-0 print:p-0 print:shadow-none last:print:break-after-auto">
                <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Page {i + 2}</p>
                <p className="mt-2 font-serif text-2xl print:text-3xl">{page.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{page.hint}</p>
                <div className="mt-6 space-y-5 print:space-y-8">
                  {page.rows.map((row) => (
                    <div key={row}>
                      <p className="text-sm font-medium">{row}</p>
                      <div className="print:hidden"><Lines n={2} /></div>
                      <div className="hidden print:block"><Lines n={4} /></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Prepared, and wondering what comes next?"
          text="See how care works and how to ask about next steps. Please keep your completed workbook private; do not send it through this website."
          primary={{ label: "Explore care", to: "/care" }}
          secondary={{ label: "How to prepare for a visit", to: "/resources/articles/preparing-for-an-immunology-visit" }}
        />
      </div>

      <ConceptDialog
        open={open}
        onOpenChange={setOpen}
        title="Your workbook is ready"
        actions={
          <button type="button" onClick={printWorkbook} className={btn.primary}>
            <Printer className="size-4" aria-hidden="true" /> Print or save as PDF
          </button>
        }
      >
        <p>No email has been sent. You can print the workbook or save it as a PDF straight from this page.</p>
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4" aria-label="Workbook preview">
          <span className="flex h-20 w-16 shrink-0 flex-col justify-between rounded-md bg-primary p-2 text-primary-foreground">
            <LogoMark className="size-5" />
            <span className="font-serif text-[0.5rem] leading-tight">The Immune Compass Workbook</span>
          </span>
          <span>
            <span className="block font-medium text-foreground">The Immune Compass Workbook</span>
            <span className="block text-sm">6 printable pages</span>
          </span>
        </div>
      </ConceptDialog>
    </>
  );
}
