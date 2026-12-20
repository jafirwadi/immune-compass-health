import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowLink, btn, Container, CtaBand, Note, Photo, Section } from "@/components/site/blocks";
import { Curve, Sprig } from "@/components/site/Illustrations";
import { BRAND } from "@/content/site";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

/*
 * ILLUSTRATIVE PROFILE (pitch version)
 * Dr. Morgan Ellis is a fictional clinician. No qualifications, certifications, employment
 * history, awards, outcomes or personal history are stated, and none may be added here.
 * TODO(owner): replace this page with the real clinician's approved biography, verified
 * credentials and an authorized portrait before launch.
 */

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "Meet Dr. Morgan Ellis, Allergy & Immunology Specialist",
      description:
        "An illustrative clinician profile for Immune Compass Health, showing the educational, team-based approach to complex immune health that this website concept is built around.",
      path: "/about",
    }),
  component: AboutPage,
});

const commitments = [
  {
    title: "Plain-language education",
    text: "Conditions, tests and options are explained in everyday words, so that people can take part in decisions about their own care.",
  },
  {
    title: "Sourced, not speculative",
    text: "Educational pages link to recognised patient-information sources, and say clearly where the evidence is limited.",
  },
  {
    title: "Part of a team",
    text: "Allergy and immunology sits alongside rheumatology, eye care, dental care and primary care. It adds to that team and does not replace it.",
  },
  {
    title: "Honest about limits",
    text: "Reading a page cannot diagnose anything. The site says so, and points people back to clinicians who know their history.",
  },
];

function AboutPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-secondary/70">
        <Container className="grid items-end gap-10 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="rise-in pb-10 lg:pb-20">
            <p className="inline-flex rounded-full border border-primary/20 bg-card px-3.5 py-1 text-sm text-muted-foreground">
              {BRAND.clinicianNote}
            </p>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">{BRAND.clinician}</h1>
            <p className="mt-3 font-serif text-xl italic text-sage-deep">{BRAND.clinicianRole}</p>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              This profile shows how a featured clinician could be introduced on Immune Compass Health. It centres on the site’s
              educational approach to allergies, asthma and complex immune health.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/approach" className={btn.primary}>
                How care is approached
              </Link>
              <Link to="/care" className={btn.outline}>
                Explore care
              </Link>
            </div>
          </div>
          <div className="relative">
            <Sprig className="absolute -left-12 bottom-10 hidden h-56 lg:block" />
            <Photo image={images.portrait} priority className="aspect-[5/4] rounded-b-none rounded-t-[12rem]" imgClassName="object-[50%_25%]" />
          </div>
        </Container>
        <Curve className="absolute inset-x-0 bottom-0 text-background" />
      </header>

      <Section width="text" className="!pb-8">
        <div className="space-y-6 text-lg">
          <p className="font-serif text-2xl leading-snug text-primary sm:text-[1.7rem]">
            Immune conditions are often invisible, slow to be named, and easy to dismiss. Good care begins with taking the whole
            story seriously.
          </p>
          <p>
            Allergy and immunology is the study of how the immune system protects the body, and what happens when it over-reacts,
            under-reacts or turns on healthy tissue. It spans allergy and asthma through to symptoms that cross several
            specialties.
          </p>
          <p>
            The approach presented here puts education alongside care: explaining what is known, what is uncertain, and what a
            sensible next step looks like, so that appointments become clearer conversations.
          </p>
          <p>
            It is also collaborative. For people with Sjögren’s and other autoimmune conditions, rheumatologists usually lead care,
            with eye, dental and other specialists involved as needed. An allergy and immunology specialist is one part of that
            team.
          </p>
        </div>
        <Note tone="outline" className="mt-10">
          Dr. Morgan Ellis is a fictional clinician created for this website concept. The name and
          profile do not describe a real person or operating practice. The stock photograph by Usman
          Yousaf is licensed through Unsplash and does not depict Dr. Ellis. No qualifications or
          professional history are stated; a real clinician’s verified details would appear here.
        </Note>
      </Section>

      <Section title="What this profile stands for">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {commitments.map((r) => (
            <div key={r.title} className="bg-card p-7 sm:p-9">
              <h3 className="text-2xl">{r.title}</h3>
              <p className="mt-3 text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Photo image={images.journal} className="aspect-[3/2]" />
          <div>
            <h2 className="text-3xl">Education is part of care</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The resources on this site are written to help patients prepare for better conversations with their clinicians.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink to="/resources/immune-confident-workbook">The Immune Compass Workbook</ArrowLink>
              <ArrowLink to="/resources/articles">Educational articles</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Wondering whether care may be a fit?"
          text="Start with the patient journey. Eligibility and current services are confirmed by the practice."
          primary={{ label: "See the patient journey", to: "/patient-journey" }}
          secondary={{ label: "Explore care options", to: "/care" }}
        />
      </div>
    </>
  );
}
