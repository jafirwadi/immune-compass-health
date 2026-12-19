import { createFileRoute } from "@tanstack/react-router";

import { ArrowLink, CtaBand, Note, PageHero, Photo, Section } from "@/components/site/blocks";
import { CompassRose } from "@/components/site/Illustrations";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/approach")({
  head: () =>
    seo({
      title: "Our Approach to Immune Health Care",
      description:
        "A whole-person, evidence-informed approach to allergy and immunology care: listening first, connecting the clinical details, and planning next steps together.",
      path: "/approach",
    }),
  component: ApproachPage,
});

const principles = [
  {
    title: "Listen to your story",
    text: "Most of what a clinician needs to know comes from a careful history. We make time for the timeline: what began when, what changed, and what you have already tried.",
  },
  {
    title: "Connect the clinical details",
    text: "Symptoms, examination findings and results are read together and in context, including family history, life stage and environment. A result is one piece of evidence, not the whole answer.",
  },
  {
    title: "Plan the next step together",
    text: "Recommendations are explained, including what is uncertain. You decide with full information, and your other clinicians are kept in the picture.",
  },
];

const commitments = [
  { title: "Evidence first", text: "Recommendations follow established medical evidence. Where evidence is limited, we say so." },
  { title: "Honest about uncertainty", text: "Some questions do not have a quick answer. We would rather explain that than offer false certainty." },
  { title: "Collaborative by default", text: "Complex immune conditions are cared for by teams. We work with your rheumatologist, primary care and other specialists." },
  { title: "Lifestyle as support, not cure", text: "Sleep, movement and nutrition support overall health. They are discussed as foundations, not as treatments for disease." },
];

function ApproachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our approach" }]}
        title="A whole-person view, grounded in medicine"
        lead="Complex immune symptoms rarely fit one neat explanation. Our approach is to slow down, look at everything together, and be clear about what is and is not known."
        aside={<CompassRose className="ml-auto size-64" />}
      />

      <Section className="!pt-10">
        <ol className="space-y-12">
          {principles.map((p, i) => (
            <li key={p.title} className="grid gap-4 border-t border-border pt-8 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
              <span className="font-serif text-6xl italic text-sage" aria-hidden="true">
                {i + 1}
              </span>
              <h2 className="text-3xl">{p.title}</h2>
              <p className="text-lg text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo image={images.forestPath} className="aspect-[4/3]" />
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">Context is part of the clinical picture</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Family history and genetics, the stage of life you are in, and your environment all help explain how an immune
              condition shows up. So does your own record of what makes symptoms better or worse.
            </p>
            <p className="mt-4 text-muted-foreground">
              Context guides which questions to ask and which tests are worthwhile. It informs clinical judgement; it does not
              replace examination or testing.
            </p>
            <div className="mt-6">
              <ArrowLink to="/resources/articles/immune-health-and-the-bigger-picture">Read: immune health and the bigger picture</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <Section title="What you can expect from us">
        <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {commitments.map((c) => (
            <div key={c.title} className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">{c.title}</dt>
              <dd className="mt-2 text-muted-foreground">{c.text}</dd>
            </div>
          ))}
        </dl>
        <Note tone="sand" className="mt-12">
          No approach can promise a diagnosis or a particular outcome. What we can offer is careful attention and a clear explanation
          of the reasoning behind each recommendation.
        </Note>
      </Section>

      <CtaBand
        title="See how this works in practice"
        text="The patient journey walks through each stage, from first reading to a first conversation."
        primary={{ label: "See the patient journey", to: "/patient-journey" }}
        secondary={{ label: "Meet Dr. Ellis", to: "/about" }}
      />
    </>
  );
}
