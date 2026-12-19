import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { ArrowLink, btn, Container, CtaBand, FaqList, Photo, Section } from "@/components/site/blocks";
import { CellCluster, Curve, Sprig } from "@/components/site/Illustrations";
import { ArticleCard } from "@/components/site/templates";
import { articles } from "@/content/articles";
import { conditions } from "@/content/conditions";
import { homeFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { BRAND } from "@/content/site";
import { images } from "@/lib/images";
import type { To } from "@/lib/paths";
import { seo } from "@/lib/seo";

// No og:image here: hosting supplies the project's social preview for the home route.
export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Immune Compass Health | Sjögren’s, Allergy & Immune Health Care",
      description:
        "Thoughtful, evidence-informed immune health care for people navigating Sjögren’s, allergies and complex immune concerns. A website concept.",
      path: "/",
    }),
  component: Home,
});

const chips: { label: string; to: To }[] = [
  { label: "Dry eyes", to: "/conditions/sjogrens-disease" },
  { label: "Dry mouth", to: "/conditions/sjogrens-disease" },
  { label: "Fatigue", to: "/conditions/chronic-inflammation-fatigue" },
  { label: "Joint pain", to: "/resources/articles/sjogrens-symptoms-beyond-dryness" },
  { label: "Brain fog", to: "/resources/articles/fatigue-and-brain-fog" },
  { label: "Recurring reactions", to: "/conditions/mcas" },
];

const principles = [
  {
    title: "Listen to your story",
    text: "Your account of what has happened, in the order it happened, is where a good evaluation begins.",
  },
  {
    title: "Connect the clinical details",
    text: "History, examination and results are read together, alongside what your other clinicians have found.",
  },
  {
    title: "Plan the next step together",
    text: "You leave knowing what is recommended, why, and who else should be involved.",
  },
];

function Home() {
  const [firstService, ...otherServices] = services;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary/70">
        <Container className="grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="rise-in">
            <h1 className="text-[2.4rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
              When your symptoms don’t tell the whole story, start with a clearer picture.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Thoughtful, evidence-informed immune health care for people navigating Sjögren’s, allergies, and complex immune
              concerns.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/care" className={btn.primary}>
                Explore care options
              </Link>
              <Link to="/conditions/sjogrens-disease" className={btn.outline}>
                Understand Sjögren’s
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Sprig className="absolute -left-10 -top-8 hidden h-48 sm:block" />
            <div className="overflow-hidden rounded-t-[14rem] rounded-b-[2rem] bg-sand shadow-soft">
              <img
                src={images.portrait.src}
                alt={images.portrait.alt}
                width={images.portrait.width}
                height={images.portrait.height}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-[50%_30%]"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-border bg-card/95 px-5 py-4 shadow-soft backdrop-blur-sm sm:left-auto sm:right-[-1rem] sm:w-72">
              <p className="font-serif text-lg">{BRAND.clinician}</p>
              <p className="text-sm text-muted-foreground">{BRAND.clinicianRole}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{BRAND.clinicianNote}</p>
            </div>
          </div>
        </Container>
        <Curve className="-mb-px mt-6 text-background" />
      </section>

      {/* Symptom chips */}
      <section className="py-14 sm:py-20" aria-labelledby="looking-for">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <div>
            <h2 id="looking-for" className="text-3xl">
              You may be looking for answers about…
            </h2>
            <p className="mt-3 text-muted-foreground">
              These symptoms have many possible causes. The pages they lead to are for learning, not for diagnosing yourself.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {chips.map((c) => (
              <li key={c.label}>
                <Link
                  to={c.to}
                  className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-5 py-3 font-medium text-primary transition-colors hover:border-primary/50 hover:bg-secondary"
                >
                  {c.label}
                  <ArrowUpRight className="size-4 text-sage-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Principles */}
      <Section tone="sand" title="A whole-person view, grounded in medicine" align="center">
        <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
          {principles.map((p, i) => (
            <li key={p.title} className="relative md:px-8 md:first:pl-0 md:last:pr-0">
              {i > 0 ? <span className="absolute left-0 top-2 hidden h-[calc(100%-1rem)] w-px bg-primary/15 md:block" aria-hidden="true" /> : null}
              <span className="font-serif text-5xl italic text-sage-deep/70" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <ArrowLink to="/approach">Read about our approach</ArrowLink>
        </div>
      </Section>

      {/* Featured Sjögren's guide */}
      <Section>
        <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Photo image={images.waterGlass} className="aspect-[4/3] rounded-none lg:aspect-auto lg:h-full" imgClassName="object-[50%_60%]" />
          <div className="p-7 sm:p-12">
            <h2 className="text-3xl sm:text-4xl">Sjögren’s disease, explained with care</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Sjögren’s is known for dry eyes and dry mouth, but it can affect the whole body and is often slow to be recognised.
              Our guide covers what is known, how it is investigated, and who is usually involved in care.
            </p>
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {["Symptoms beyond dryness", "Why there is no single test", "Who is on the care team", "Questions for your appointment"].map((t) => (
                <li key={t} className="flex items-center gap-3 border-t border-border pt-3">
                  <span className="size-1.5 rounded-full bg-sage-deep" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/conditions/sjogrens-disease" className={`${btn.primary} mt-9`}>
              Read the Sjögren’s guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Other conditions */}
      <Section className="!pt-0">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">Broader than one diagnosis</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Allergy and immunology covers a wide range of concerns, and they frequently overlap.
            </p>
            <div className="mt-6">
              <ArrowLink to="/conditions">All conditions</ArrowLink>
            </div>
          </div>
          <ul className="border-t border-border">
            {conditions.map((c) => (
              <li key={c.to} className="border-b border-border">
                <Link to={c.to} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-6 transition-colors hover:bg-secondary/50 sm:px-4">
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl text-foreground">{c.name}</span>
                    <span className="mt-1 block text-muted-foreground">{c.short}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-sage-deep transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Services */}
      <Section tone="tint" title="Ways to receive care" intro="Four options, each explained in plain language. Current availability, pricing and eligibility are confirmed by the practice.">
        <div className="grid gap-5 lg:grid-cols-3">
          {firstService ? (
            <Link
              to={firstService.to}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground transition-colors hover:bg-evergreen-deep lg:row-span-3 lg:p-10"
            >
              <CellCluster className="pointer-events-none absolute -bottom-16 -right-16 size-72 text-primary-foreground opacity-20" />
              <div className="relative">
                <p className="text-sm text-primary-foreground/70">A good place to begin</p>
                <h3 className="mt-3 text-3xl">{firstService.name}</h3>
                <p className="mt-4 text-lg text-primary-foreground/85">{firstService.short}</p>
              </div>
              <span className="relative mt-10 inline-flex items-center gap-2 font-medium">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
          {otherServices.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/40 lg:col-span-2"
            >
              <span className="min-w-0">
                <span className="block font-serif text-2xl">{s.name}</span>
                <span className="mt-1.5 block text-muted-foreground">{s.short}</span>
              </span>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink to="/patient-journey">See what to expect, step by step</ArrowLink>
        </div>
      </Section>

      {/* Meet the clinician */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Photo image={images.eucalyptusSprigs} className="aspect-[3/2]" />
            <div className="absolute -bottom-8 -right-3 hidden w-40 rounded-2xl border border-border bg-background p-3 shadow-soft sm:block">
              <CellCluster className="w-full" />
            </div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">Education first, with a specialist’s eye for detail</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Dr. Morgan Ellis, Allergy & Immunology Specialist, is the illustrative clinician profile featured in this concept. The profile shows the approach the site is built around: clear explanations, respect for the evidence, and time to be heard.
            </p>
            <p className="mt-4 text-muted-foreground">
              That approach means working alongside rheumatologists, eye care clinicians, dentists and primary care, who each have a role in caring for people with complex immune conditions.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink to="/about">Meet Dr. Ellis</ArrowLink>
              <ArrowLink to="/approach">How care is approached</ArrowLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Workbook */}
      <Section tone="sand">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">Bring your story, organised</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              The Immune Compass Workbook is a free, printable guide for setting out your timeline, family history and
              questions before an appointment. It stays with you; nothing in it is sent to us.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/resources/immune-confident-workbook" className={btn.primary}>
                Get the free workbook
              </Link>
              <Link to="/resources/articles/preparing-for-an-immunology-visit" className={btn.outline}>
                How to prepare for a visit
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-2xl bg-sage/50" />
            <div className="relative rounded-2xl border border-border bg-card p-7 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-sage-deep">Page 2</p>
              <p className="mt-2 font-serif text-2xl">My timeline</p>
              <div className="mt-6 space-y-5">
                {["When it began", "What changed", "What helps", "What makes it worse"].map((l) => (
                  <div key={l}>
                    <p className="text-sm text-muted-foreground">{l}</p>
                    <div className="mt-3 h-px bg-border" />
                    <div className="mt-5 h-px bg-border" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Articles */}
      <Section title="From the library" intro="Short, sourced reading for patients and families.">
        <div className="grid gap-10 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.to} article={a} className="border-t border-primary/20 pt-6" />
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink to="/resources/articles">Browse all articles</ArrowLink>
        </div>
      </Section>

      {/* FAQs */}
      <Section tone="tint">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-[2.35rem]">Questions people often ask</h2>
            <div className="mt-6">
              <ArrowLink to="/faq">All questions & answers</ArrowLink>
            </div>
          </div>
          <FaqList items={homeFaqs} className="border-primary/15" />
        </div>
      </Section>

      <div className="pt-16 sm:pt-24">
        <CtaBand
          title="Take the next step when you’re ready."
          text="See how care works and whether it may be a fit. There is no obligation, and nothing is booked until the practice has confirmed the details with you."
          primary={{ label: "See the patient journey", to: "/patient-journey" }}
          secondary={{ label: "Request next steps", to: "/request-care" }}
        />
      </div>
    </>
  );
}
