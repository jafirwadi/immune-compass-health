import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArrowLink, btn, CtaBand, Note, PageHero, Photo, Section } from "@/components/site/blocks";
import { services } from "@/content/services";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/care/")({
  head: () =>
    seo({
      title: "Care & Services: Allergy and Immunology Care Options",
      description:
        "An overview of care options at Immune Compass Health: new patient evaluation, continuing care, membership and ILIT immunotherapy, and how to ask about next steps.",
      path: "/care",
    }),
  component: CarePage,
});

const stages = ["Start", "Continue", "Belong", "Consider"];

function CarePage() {
  return (
    <>
      <PageHero
        tone="sand"
        crumbs={[{ label: "Care & Services" }]}
        title="Care that makes time for the whole picture"
        lead="Four ways to receive care, from a first comprehensive evaluation to ongoing care. Each is explained plainly so you can see what may fit."
        aside={<Photo image={images.sageTea} priority className="ml-auto aspect-[4/5] w-72 rounded-t-[10rem]" imgClassName="object-[50%_55%]" />}
      >
        <Link to="/patient-journey" className={btn.primary}>
          See what to expect
        </Link>
        <Link to="/request-care" className={btn.outline}>
          Request next steps
        </Link>
      </PageHero>

      <Section className="!pt-8">
        <ol className="space-y-5">
          {services.map((s, i) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="group grid gap-6 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/40 sm:p-9 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-center"
              >
                <span className="font-serif text-2xl italic text-sage-deep">{stages[i]}</span>
                <span className="min-w-0">
                  <span className="block font-serif text-2xl sm:text-3xl">{s.name}</span>
                  <span className="mt-2 block text-lg text-muted-foreground">{s.short}</span>
                </span>
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Note tone="tint" className="mt-8">
          Confirm current pricing and eligibility with the practice. Visit formats, fees, insurance arrangements and the states in which
          care is offered can change, so they are not listed on this website.
        </Note>
      </Section>

      <Section tone="tint">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">What care here is, and is not</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Care here is specialist allergy and immunology care, designed to complement your existing clinicians.
            </p>
          </div>
          <dl className="space-y-6">
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">Specialist allergy and immunology care</dt>
              <dd className="mt-2 text-muted-foreground">Evaluation and ongoing care for allergic and immune concerns, including where they overlap with autoimmune disease.</dd>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">Not a replacement for your care team</dt>
              <dd className="mt-2 text-muted-foreground">Conditions such as Sjögren’s are usually led by a rheumatologist. Primary care, eye care and dental care remain essential.</dd>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">Not emergency or urgent care</dt>
              <dd className="mt-2 text-muted-foreground">For emergencies, call your local emergency services.</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <Photo image={images.forestPath} className="aspect-[3/2]" />
          <div>
            <h2 className="text-3xl">Explore, check fit, then request next steps</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              There is no pressure to decide quickly. The patient journey sets out each stage, including what the practice needs
              to confirm with you first.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink to="/patient-journey">The patient journey</ArrowLink>
              <ArrowLink to="/referring-clinicians">For referring clinicians</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Have a question about care options?"
        text="Send a short, non-clinical enquiry and the practice can explain what is currently available."
        primary={{ label: "Request next steps", to: "/request-care" }}
        secondary={{ label: "Read common questions", to: "/faq" }}
      />
    </>
  );
}
