import { createFileRoute } from "@tanstack/react-router";

import { Container, CtaBand, EducationNote, FaqList, PageHero } from "@/components/site/blocks";
import { faqGroups } from "@/content/faqs";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () =>
    seo({
      title: "Questions & Answers",
      description:
        "Plain answers to common questions about Sjögren’s disease, testing, who manages it, care eligibility, insurance, referrals and the Blueprint Checkup.",
      path: "/faq",
    }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Questions & answers" }]}
        title="Questions & answers"
        lead="Straightforward answers, with sources where they help. Where something depends on the practice, we say so rather than guess."
      />
      <Container className="grid gap-12 pb-20 pt-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Question topics" className="h-fit lg:sticky lg:top-36">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1 lg:border-l lg:border-border">
            {faqGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="block rounded-full border border-border px-4 py-2 text-[0.95rem] hover:border-primary/40 hover:text-primary lg:-ml-px lg:rounded-none lg:border-0 lg:border-l lg:border-transparent lg:py-1.5 lg:hover:border-primary">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-16">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-40">
              <h2 className="mb-6 text-3xl">{g.title}</h2>
              <FaqList items={g.items} />
            </section>
          ))}
          <EducationNote />
        </div>
      </Container>
      <CtaBand
        title="Still have a question?"
        text="Send a general, non-clinical question and it can be passed to the practice."
        primary={{ label: "Contact", to: "/contact" }}
        secondary={{ label: "See the patient journey", to: "/patient-journey" }}
      />
    </>
  );
}
