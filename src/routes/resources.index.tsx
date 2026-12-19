import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArrowLink, CtaBand, EducationNote, PageHero, Photo, Section } from "@/components/site/blocks";
import { ArticleCard } from "@/components/site/templates";
import { articles } from "@/content/articles";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/resources/")({
  head: () =>
    seo({
      title: "Resources: Workbook, Articles and Patient Education",
      description:
        "Free patient education from Immune Compass Health: the printable Immune Compass Workbook, sourced articles on Sjögren’s and immune health, and the Blueprint Checkup explainer.",
      path: "/resources",
    }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        title="Resources for clearer conversations"
        lead="Practical tools and sourced reading to help you understand immune conditions and prepare for appointments. Everything here is education, not personal medical advice."
      />

      <Section className="!pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <Link
            to="/resources/immune-confident-workbook"
            className="group grid overflow-hidden rounded-[2rem] border border-border bg-card transition-colors hover:border-primary/40 sm:grid-cols-2"
          >
            <Photo image={images.journal} priority className="aspect-[4/3] rounded-none sm:aspect-auto sm:h-full" />
            <div className="flex flex-col justify-between p-8">
              <div>
                <p className="text-sm text-sage-deep">Free, printable</p>
                <h2 className="mt-2 text-3xl">The Immune Compass Workbook</h2>
                <p className="mt-3 text-muted-foreground">
                  Organise your timeline, family history and questions before an appointment.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-medium text-primary">
                Get the workbook <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link to="/resources/blueprint-checkup" className="group flex flex-col justify-between rounded-[2rem] bg-sand/60 p-8 transition-colors hover:bg-sand">
            <div>
              <p className="text-sm text-clay">Educational, not diagnostic</p>
              <h2 className="mt-2 text-3xl">Blueprint Checkup</h2>
              <p className="mt-3 text-muted-foreground">
                What the 81-marker checkup is, what it is not, and what must be confirmed before it is offered.
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 font-medium text-primary">
              Read the explainer <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </Section>

      <Section tone="tint" title="Educational articles" intro="Short pieces with their sources listed, so you can read further.">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {articles.slice(0, 4).map((a) => (
            <ArticleCard key={a.to} article={a} className="border-t border-primary/20 pt-6" />
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink to="/resources/articles">Browse all articles by topic</ArrowLink>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="border-t border-border pt-6">
            <h2 className="text-2xl">Condition guides</h2>
            <p className="mt-2 text-muted-foreground">Overviews of Sjögren’s, MCAS, allergies and asthma, and more.</p>
            <div className="mt-4"><ArrowLink to="/conditions">All conditions</ArrowLink></div>
          </div>
          <div className="border-t border-border pt-6">
            <h2 className="text-2xl">Questions & answers</h2>
            <p className="mt-2 text-muted-foreground">Plain answers about Sjögren’s, care and eligibility.</p>
            <div className="mt-4"><ArrowLink to="/faq">Read the answers</ArrowLink></div>
          </div>
          <div className="border-t border-border pt-6">
            <h2 className="text-2xl">Appointment preparation</h2>
            <p className="mt-2 text-muted-foreground">A short guide to keeping a private symptom journal and timeline.</p>
            <div className="mt-4"><ArrowLink to="/resources/articles/preparing-for-an-immunology-visit">Prepare for a visit</ArrowLink></div>
          </div>
        </div>
        <div className="mt-12">
          <EducationNote />
        </div>
      </Section>

      <CtaBand
        title="Reading is a good first step"
        text="When you are ready, the patient journey explains how to check whether care may be a fit."
        primary={{ label: "See the patient journey", to: "/patient-journey" }}
        secondary={{ label: "Explore care options", to: "/care" }}
      />
    </>
  );
}
