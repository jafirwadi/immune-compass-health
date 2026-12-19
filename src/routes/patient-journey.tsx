import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowLink, btn, CheckList, CtaBand, Note, PageHero, Photo, Section } from "@/components/site/blocks";
import { CareNotes } from "@/components/site/forms";
import { CompassRose } from "@/components/site/Illustrations";
import { images } from "@/lib/images";
import type { To } from "@/lib/paths";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient-journey")({
  head: () =>
    seo({
      title: "Patient Journey: What to Expect and How to Check Fit",
      description:
        "A clear three-step path: explore, check fit, and request next steps. What to prepare, what the practice confirms, and what happens after an enquiry.",
      path: "/patient-journey",
    }),
  component: JourneyPage,
});

const steps: { name: string; title: string; text: string; points: string[]; link: { label: string; to: To } }[] = [
  {
    name: "Explore",
    title: "Learn at your own pace",
    text: "Read about the conditions and the care options. There is nothing to sign up for.",
    points: ["Condition overviews and the Sjögren’s guide", "How each care option works", "The free workbook, for your private use"],
    link: { label: "Browse conditions", to: "/conditions" },
  },
  {
    name: "Check fit",
    title: "See whether this may be the right place",
    text: "Use the lists below to judge whether an allergy and immunology practice suits your concern. The practice makes the final call on eligibility.",
    points: ["Your concern is within allergy and immunology", "You are not seeking urgent or emergency care", "You are happy for care to be coordinated with your other clinicians"],
    link: { label: "Compare care options", to: "/care" },
  },
  {
    name: "Request next steps",
    title: "Send a short, non-clinical enquiry",
    text: "Tell us the general reason for your enquiry and how to reach you. Please leave out all health details.",
    points: ["The practice confirms eligibility for your state or region", "You are told about current services, pricing and requirements", "Records are shared later, through a secure route"],
    link: { label: "Request next steps", to: "/request-care" },
  },
];

const mayFit = [
  "Allergies or asthma that need a clearer plan",
  "Allergy or immunology questions alongside Sjögren’s or another autoimmune condition",
  "Recurring reactions that have not been explained",
  "Overlapping immune symptoms where a whole-pattern view would help",
];

const notFit = [
  "Emergencies or urgent symptoms: call your local emergency services",
  "Looking for a replacement for your rheumatologist or primary care clinician",
  "Wanting a diagnosis or treatment advice by form or email",
  "Concerns that sit mainly with another specialty, which the practice can point out",
];

const prepare = [
  "A short timeline of your main symptoms",
  "A list of current medicines, including over-the-counter products and supplements",
  "The names of your other clinicians",
  "Your state or region, so eligibility can be checked",
  "Your most important questions, in order",
];

function JourneyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Patient journey" }]}
        title="Explore, check fit, request next steps"
        lead="Three unhurried stages, so you know what to expect before you share anything with anyone."
        aside={<CompassRose className="ml-auto size-64" />}
      >
        <a href="#fit" className={btn.primary}>
          Check fit
        </a>
        <Link to="/request-care" className={btn.outline}>
          Request next steps
        </Link>
      </PageHero>

      <Section className="!pt-10">
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.name} className="grid gap-6 rounded-3xl border border-border bg-card p-7 sm:p-10 lg:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
              <div>
                <span className="font-serif text-6xl italic text-sage" aria-hidden="true">{i + 1}</span>
                <p className="mt-1 font-serif text-2xl text-primary">{s.name}</p>
              </div>
              <div>
                <h2 className="text-2xl">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.text}</p>
                <div className="mt-5"><ArrowLink to={s.link.to}>{s.link.label}</ArrowLink></div>
              </div>
              <CheckList items={s.points} />
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint" id="fit" className="scroll-mt-32" title="Is this likely to be a fit?" intro="A guide only. Scope, eligibility and availability are confirmed by the practice.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-card p-7 sm:p-9">
            <h3 className="text-2xl">It may be a fit if you have</h3>
            <CheckList items={mayFit} className="mt-5" />
          </div>
          <div className="rounded-3xl border border-primary/20 p-7 sm:p-9">
            <h3 className="text-2xl">It is not the right route for</h3>
            <ul className="mt-5 space-y-3">
              {notFit.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-[0.7rem] h-px w-4 shrink-0 bg-primary/50" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Note tone="outline" className="mt-6">
          Sjögren’s disease is usually diagnosed and managed by a rheumatologist, with eye and dental care alongside. An
          allergist/immunologist can contribute to that team but does not replace it.
        </Note>
      </Section>

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">What to have ready</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Keep these for yourself for now. You will be told how to share them securely if you become a patient.
            </p>
            <CheckList items={prepare} className="mt-6" />
            <div className="mt-7"><ArrowLink to="/resources/immune-confident-workbook">Use the free workbook</ArrowLink></div>
          </div>
          <Photo image={images.forestPath} className="aspect-[4/3]" />
        </div>
      </Section>

      <Section tone="sand" title="What to expect after an enquiry">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <dl className="space-y-6">
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">An enquiry is not a booking</dt>
              <dd className="mt-2 text-muted-foreground">It is a request for information. No appointment exists until the practice confirms one with you.</dd>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">Details are confirmed, not assumed</dt>
              <dd className="mt-2 text-muted-foreground">Confirm current pricing and eligibility with the practice, including insurance, referral and primary care requirements.</dd>
            </div>
            <div className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">No outcome is promised</dt>
              <dd className="mt-2 text-muted-foreground">An evaluation may clarify a great deal, or it may point to further tests or another specialist.</dd>
            </div>
          </dl>
          <CareNotes />
        </div>
      </Section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Ready for the third step?"
          text="The enquiry takes a couple of minutes and asks for no health information."
          primary={{ label: "Request next steps", to: "/request-care" }}
          secondary={{ label: "Read common questions", to: "/faq" }}
        />
      </div>
    </>
  );
}
