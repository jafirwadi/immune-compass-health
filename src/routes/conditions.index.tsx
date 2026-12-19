import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArrowLink, btn, Container, CtaBand, EducationNote, PageHero, Photo, Section } from "@/components/site/blocks";
import { conditions, SJOGRENS_SUMMARY } from "@/content/conditions";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/conditions/")({
  head: () =>
    seo({
      title: "Conditions: Sjögren’s, Allergies, Asthma and Immune Health",
      description:
        "Evidence-informed overviews of Sjögren’s disease, MCAS, allergies and asthma, autoimmune conditions and chronic inflammation, written for patients and families.",
      path: "/conditions",
    }),
  component: ConditionsPage,
});

function ConditionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Conditions" }]}
        title="Conditions we help people understand"
        lead="Immune conditions rarely arrive one at a time. These overviews explain what is known, how each is evaluated, and where an allergist/immunologist fits alongside your other clinicians."
      />

      <Section className="!pt-8">
        <Link
          to={SJOGRENS_SUMMARY.to}
          className="group grid overflow-hidden rounded-[2rem] bg-primary text-primary-foreground transition-colors hover:bg-evergreen-deep lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
        >
          <div className="p-8 sm:p-12">
            <p className="text-sm text-primary-foreground/70">Our most detailed guide</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{SJOGRENS_SUMMARY.name}</h2>
            <p className="mt-4 max-w-lg text-lg text-primary-foreground/85">{SJOGRENS_SUMMARY.short}</p>
            <span className="mt-8 inline-flex items-center gap-2 font-medium">
              Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </div>
          <Photo image={images.eucalyptusSprigs} priority className="aspect-[16/9] rounded-none lg:aspect-auto lg:h-full" />
        </Link>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {conditions.map((c, i) => (
            <li key={c.to}>
              <Link
                to={c.to}
                className={`group flex h-full flex-col justify-between rounded-3xl p-8 transition-colors ${
                  i % 3 === 0 ? "bg-secondary hover:bg-secondary/70" : i % 3 === 1 ? "border border-border bg-card hover:border-primary/40" : "bg-sand/60 hover:bg-sand"
                }`}
              >
                <span>
                  <span className="block font-serif text-2xl">{c.name}</span>
                  <span className="mt-3 block text-muted-foreground">{c.short}</span>
                </span>
                <span className="mt-8 inline-flex items-center gap-2 font-medium text-primary">
                  Overview <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">Symptoms overlap. Care should connect.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Fatigue, pain, dryness and reactions can each have several explanations, and more than one may apply. Most people
              with complex immune conditions are cared for by a team.
            </p>
          </div>
          <div className="space-y-4">
            <p>
              Rheumatologists usually lead the diagnosis and management of conditions such as Sjögren’s disease. An
              allergist/immunologist adds expertise in allergy, asthma and immune function, and works alongside them.
            </p>
            <p>
              People often ask about related concerns, such as dysautonomia, that are usually assessed by other specialists. Part
              of a good evaluation is working out who is best placed to help with each question.
            </p>
            <ArrowLink to="/approach">How we approach care</ArrowLink>
          </div>
        </div>
      </Section>

      <Container className="py-12">
        <EducationNote>
          These pages are general education. They cannot diagnose a condition, and reading about a condition does not mean you have
          it. The conditions the practice currently evaluates and manages must be confirmed with the practice.
        </EducationNote>
      </Container>

      <CtaBand
        title="Not sure where your concern fits?"
        text="The patient journey explains how to check fit before you send an enquiry."
        primary={{ label: "See the patient journey", to: "/patient-journey" }}
        secondary={{ label: "Explore care options", to: "/care" }}
      />
    </>
  );
}
