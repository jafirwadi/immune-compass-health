import { createFileRoute, Link } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

import { ArrowLink, btn, CheckList, Container, CtaBand, FaqList, Note, PageHero, Section } from "@/components/site/blocks";
import { CellCluster } from "@/components/site/Illustrations";
import { seo } from "@/lib/seo";

// TODO(owner): every detail on this page comes from the original project brief for an
// 81-marker educational checkup. Confirm the panel, the Quest arrangement, the review
// process, availability, price and the disclaimer wording before launch. No checkout exists.

export const Route = createFileRoute("/resources/blueprint-checkup")({
  head: () =>
    seo({
      title: "Blueprint Checkup: An 81-Marker Educational Lab Review",
      description:
        "What the Immune Compass Blueprint Checkup is and is not. An educational, self-pay review of 81 laboratory markers. It is not a diagnostic service.",
      path: "/resources/blueprint-checkup",
    }),
  component: BlueprintPage,
});

const includes = [
  { title: "81 laboratory markers", text: "A set of markers across immune, metabolic and cardiovascular health." },
  { title: "A curated lab package", text: "Described as a Quest cash-price package, paid for directly rather than through insurance." },
  { title: "Supported interpretation", text: "AI-supported interpretation that is reviewed and customised by the team before it reaches you." },
  { title: "Lifestyle-focused guidance", text: "General guidance on topics such as fiber, omega-3, B vitamins, sleep and movement." },
];

const limits = [
  "It cannot diagnose Sjögren’s disease or any other condition.",
  "It does not replace evaluation, examination or follow-up by your own clinician.",
  "Team review of an AI-supported summary is not a diagnosis, by a person or by software.",
  "Not every test is appropriate or useful for every person.",
  "Results inside a reference range do not rule out illness, and results outside it do not confirm one.",
  "It makes no promise of finding disease, preventing illness or improving your health.",
  "Lifestyle guidance is general. It is not treatment for a medical condition.",
];

const faqs = [
  { q: "Is the Blueprint Checkup diagnostic?", a: "No. It is not a diagnostic service and does not create a physician-patient relationship." },
  { q: "Can it tell me whether I have Sjögren’s?", a: "No. Diagnosing Sjögren’s requires a clinician to combine your history, an examination and several tests. No laboratory panel can do that on its own. [[niamsDx]]" },
  { q: "Should I do this instead of seeing a doctor?", a: "No. If you have symptoms or concerns, please see a clinician. This is an educational product, not a substitute for clinical evaluation." },
  { q: "How much does it cost, and can I order it here?", a: "Pricing and availability must be confirmed with the practice. Nothing can be purchased through this website." },
];

function BlueprintPage() {
  return (
    <>
      <PageHero
        tone="sand"
        crumbs={[{ label: "Resources", to: "/resources" }, { label: "Blueprint Checkup" }]}
        title="The Immune Compass Blueprint Checkup"
        lead="An educational, self-pay review of 81 laboratory markers, with lifestyle-focused guidance. It is for information only."
        aside={<CellCluster className="ml-auto size-72" />}
      />

      <Container className="pt-4">
        <div role="note" className="flex gap-4 rounded-3xl border-2 border-clay/50 bg-card p-6 sm:gap-6 sm:p-9">
          <TriangleAlert className="mt-1 size-7 shrink-0 text-clay" aria-hidden="true" />
          <div>
            <p className="font-serif text-2xl leading-snug sm:text-3xl">
              This is not a diagnostic service and does not create a physician-patient relationship.
            </p>
            <p className="mt-3 text-muted-foreground">
              It cannot diagnose any condition, including Sjögren’s disease, and it is not a substitute for standard clinical
              evaluation. If you are unwell, please see a clinician.
            </p>
          </div>
        </div>
      </Container>

      <Section title="What it is described as including">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {includes.map((item) => (
            <div key={item.title} className="bg-card p-7 sm:p-9">
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <Note tone="tint" className="mt-8">
          Package contents, availability and pricing must be confirmed with the practice. They are not guaranteed by this page.
        </Note>
      </Section>

      <Section tone="tint">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">What it cannot do</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Laboratory numbers are only meaningful alongside a person’s history and examination. Please read these limits
              before considering it.
            </p>
          </div>
          <CheckList items={limits} className="text-lg" />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">If you have symptoms, start with care</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Symptoms such as dryness, fatigue, joint pain or recurring reactions deserve a clinical evaluation. That is a
              different thing from an educational lab review.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/care/new-patient-evaluation" className={btn.primary}>
                About clinical evaluation
              </Link>
              <Link to="/contact" className={btn.outline}>
                Ask a general question
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            <ArrowLink to="/resources/articles/understanding-sjogrens-testing">Why no single test diagnoses Sjögren’s</ArrowLink>
            <br />
            <ArrowLink to="/resources/articles/immune-health-and-the-bigger-picture">Why results need context</ArrowLink>
          </div>
        </div>
      </Section>

      <Section tone="sand" title="Common questions" width="text">
        <FaqList items={faqs} className="border-primary/15" />
      </Section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Looking for clinical care instead?"
          text="See how evaluation and ongoing care work, and how to ask about next steps."
          primary={{ label: "Explore care options", to: "/care" }}
          secondary={{ label: "See the patient journey", to: "/patient-journey" }}
        />
      </div>
    </>
  );
}
