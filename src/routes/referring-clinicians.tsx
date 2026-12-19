import { createFileRoute, Link } from "@tanstack/react-router";

import { btn, CheckList, CtaBand, Note, PageHero, Section } from "@/components/site/blocks";
import { CellCluster } from "@/components/site/Illustrations";
import { seo } from "@/lib/seo";

// TODO(owner): supply the real referral route (secure fax, portal or referral form) and any
// referral criteria. None is shown because none has been verified.

export const Route = createFileRoute("/referring-clinicians")({
  head: () =>
    seo({
      title: "For Referring Clinicians",
      description:
        "Information for clinicians considering an allergy and immunology referral to Immune Compass Health: reasons for referral, what to include, and how the process works.",
      path: "/referring-clinicians",
    }),
  component: ReferringPage,
});

const reasons = [
  "Allergic rhinitis, food, medication or insect allergy needing specialist evaluation",
  "Asthma that remains uncontrolled or needs an allergy assessment",
  "Chronic urticaria or angioedema",
  "Recurrent reactions where mast cell activation is being considered",
  "Allergy or immunology questions in patients with Sjögren’s or other autoimmune disease",
  "Recurrent infections where immune function may need assessment",
];

const include = [
  "The clinical question you would like addressed",
  "Relevant history, examination findings and working diagnoses",
  "Current medicines and known allergies",
  "Recent relevant results",
  "Other clinicians involved in the patient’s care",
  "Whether the patient is aware of and agrees to the referral",
];

const process = [
  { title: "Start with a non-clinical enquiry", text: "Use the request form and choose “I’m a clinician making a referral”. Do not include patient-identifying or clinical information." },
  { title: "Receive the secure referral route", text: "The practice replies with how to send referral documents securely and confirms current scope and eligibility." },
  { title: "Evaluation and communication", text: "With the patient’s consent, findings and recommendations are shared with the referring clinician." },
];

function ReferringPage() {
  return (
    <>
      <PageHero
        tone="sand"
        crumbs={[{ label: "Care & Services", to: "/care" }, { label: "Referring clinicians" }]}
        title="For referring clinicians"
        lead="Immune Compass Health welcomes collaboration with primary care, rheumatology and other specialties. The aim is to add allergy and immunology expertise to a patient’s existing care."
        aside={<CellCluster className="ml-auto size-72" />}
      >
        <Link to="/request-care" className={btn.primary}>
          Start a referral enquiry
        </Link>
      </PageHero>

      <Section className="!pt-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">Common reasons for referral</h2>
            <CheckList items={reasons} className="mt-6" />
          </div>
          <div className="rounded-3xl bg-secondary/70 p-7 sm:p-9">
            <h2 className="text-2xl">What a referral should include</h2>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">Sent only through the secure route the practice provides.</p>
            <CheckList items={include} className="mt-5" />
          </div>
        </div>
        <Note tone="outline" className="mt-10">
          For patients with known or suspected Sjögren’s disease, rheumatology retains primary responsibility for diagnosis and
          management, with ophthalmology and dental or oral medicine input. An allergy and immunology referral complements that
          care. Current scope and eligibility must be confirmed with the practice.
        </Note>
      </Section>

      <Section tone="tint" title="How the referral process works">
        <ol className="grid gap-8 md:grid-cols-3">
          {process.map((p, i) => (
            <li key={p.title} className="border-t border-primary/20 pt-5">
              <span className="font-serif text-4xl italic text-sage-deep/70" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-2 text-xl">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
        <Note tone="sand" className="mt-10">
          Please do not send patient information through this website. Its forms are not secure. Referral contact details will be
          published here once the practice has confirmed them. For urgent clinical concerns, use your usual urgent or emergency
          pathways.
        </Note>
      </Section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Considering a referral?"
          text="Send a short enquiry without patient details and the practice will explain the secure referral route."
          primary={{ label: "Start a referral enquiry", to: "/request-care" }}
          secondary={{ label: "Care overview", to: "/care" }}
        />
      </div>
    </>
  );
}
