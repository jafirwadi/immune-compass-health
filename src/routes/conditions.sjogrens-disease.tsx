import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowLink, btn, CheckList, Container, CtaBand, FaqList, Note, PageHero, Photo, Rich, SourceList } from "@/components/site/blocks";
import { OnThisPage } from "@/components/site/OnThisPage";
import { faqGroups } from "@/content/faqs";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/conditions/sjogrens-disease")({
  head: () =>
    seo({
      title: "Sjögren’s Disease: Symptoms, Diagnosis and Care Team Guide",
      description:
        "A clear, sourced patient guide to Sjögren’s disease: symptoms beyond dry eyes and dry mouth, how it is investigated, who is involved in care, and questions to ask.",
      path: "/conditions/sjogrens-disease",
      type: "article",
    }),
  component: SjogrensPage,
});

const toc = [
  { id: "what-it-is", label: "What it is" },
  { id: "symptoms", label: "Common symptoms" },
  { id: "recognition", label: "Why it can be hard to recognise" },
  { id: "investigation", label: "How it is investigated" },
  { id: "care-team", label: "Who may be involved" },
  { id: "management", label: "Treatment and management" },
  { id: "questions", label: "Questions to ask" },
  { id: "prompt-care", label: "When to seek prompt care" },
  { id: "faqs", label: "Common questions" },
];

const glance = [
  { k: "A systemic condition", v: "It can affect many parts of the body, not only the eyes and mouth." },
  { k: "No single test", v: "Diagnosis combines history, examination and several tests." },
  { k: "No cure at present", v: "Care focuses on symptoms and preventing complications." },
  { k: "A team approach", v: "Rheumatology usually leads, with other specialists as needed." },
];

const symptomGroups = [
  {
    title: "Dryness",
    items: ["Dry, gritty or burning eyes", "Dry mouth, with difficulty chewing, swallowing or speaking", "Dry skin", "Nasal dryness", "Vaginal dryness", "A persistent dry cough"],
  },
  {
    title: "Throughout the body",
    items: ["Fatigue", "Joint pain and stiffness", "Muscle pain", "Swelling of the salivary glands"],
  },
  {
    title: "Nerves and thinking",
    items: ["Numbness or tingling in the hands or feet", "Difficulty with concentration and memory, often called brain fog"],
  },
];

const steps = [
  { title: "History", text: "Your symptoms, their timing, your wider health and your medicines." },
  { title: "Examination", text: "Including the eyes, mouth, glands, joints and skin." },
  { title: "Blood tests", text: "Antibodies such as SS-A (Ro) and SS-B (La), and other markers." },
  { title: "Eye and salivary tests", text: "Tear production, the eye surface, saliva flow and gland imaging." },
  { title: "Sometimes a biopsy", text: "A small sample of salivary gland tissue, usually from the inner lip." },
];

const team = [
  { role: "Rheumatologist", text: "Has primary responsibility for diagnosing and managing Sjögren’s.", lead: true },
  { role: "Eye care clinician", text: "Assesses and treats dry eye and protects the surface of the eye." },
  { role: "Dentist or oral medicine specialist", text: "Looks after dry mouth, teeth and oral health." },
  { role: "Allergist/immunologist", text: "May help where allergy, asthma or immune function questions overlap." },
  { role: "Primary care clinician", text: "Coordinates your overall health and routine care." },
  { role: "Other specialists", text: "Such as lung, nerve, kidney, skin or gynecology specialists, according to symptoms." },
];

const questions = [
  "Which of my symptoms could be related, and what else might explain them?",
  "Which tests do you recommend, and what will each one tell us?",
  "If my blood tests are negative, what happens next?",
  "Who will lead my care, and who else should I see?",
  "What can be done for the symptoms that affect me most?",
  "Could any of my current medicines be making dryness worse?",
  "How often should I be reviewed, and what should prompt an earlier visit?",
];

function H2({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="scroll-mt-40 text-3xl sm:text-[2.2rem]">
      {children}
    </h2>
  );
}

function SjogrensPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient guide"
        crumbs={[{ label: "Conditions", to: "/conditions" }, { label: "Sjögren’s disease" }]}
        title="Sjögren’s disease: a clear, careful guide"
        lead="Sjögren’s is a long-term autoimmune condition best known for dry eyes and a dry mouth. For many people it involves much more, and it can take time to be recognised."
        aside={<Photo image={images.eucalyptusLight} priority className="aspect-[4/3] rounded-t-[10rem]" />}
      >
        <a href="#investigation" className={btn.primary}>
          How it is investigated
        </a>
        <Link to="/resources/immune-confident-workbook" className={btn.outline}>
          Prepare for an appointment
        </Link>
      </PageHero>

      <Container className="py-6">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {glance.map((g) => (
            <div key={g.k} className="bg-card p-6">
              <dt className="font-serif text-xl text-primary">{g.k}</dt>
              <dd className="mt-2 text-[0.95rem] text-muted-foreground">{g.v}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <OnThisPage items={toc} />

        <div className="min-w-0 space-y-16 sm:space-y-20">
          <Note tone="outline">
            This guide is general education. It cannot diagnose Sjögren’s disease or tell you what your symptoms mean. The practice’s scope and availability for people with Sjögren’s must be confirmed with the practice.
          </Note>

          <section className="space-y-5 text-lg">
            <H2 id="what-it-is">What Sjögren’s disease is</H2>
            <p>
              <Rich text="Sjögren’s disease is a chronic autoimmune condition. The immune system, which normally protects the body, attacks the glands that produce moisture, especially those that make tears and saliva. [[niams]] [[medline]]" />
            </p>
            <p>
              <Rich text="It is a systemic condition, meaning it can affect other parts of the body as well, including the joints, skin, lungs, kidneys and nerves. [[niams]] [[nidcr]]" />
            </p>
            <p>
              <Rich text="Sjögren’s can occur on its own or alongside other autoimmune conditions such as rheumatoid arthritis or lupus. It is much more common in women than in men, and is most often identified in midlife, although it can occur at any age. [[niams]]" />
            </p>
          </section>

          <section>
            <H2 id="symptoms">Common symptoms</H2>
            <p className="mt-5 text-lg">
              <Rich text="Symptoms differ from person to person and can change over time. Some people have mainly dryness; others are more affected by fatigue or pain. [[sjfSymptoms]] [[acr]]" />
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {symptomGroups.map((g, i) => (
                <div key={g.title} className={`rounded-3xl p-7 ${i === 0 ? "bg-secondary" : i === 1 ? "bg-sand/60" : "border border-border bg-card"}`}>
                  <h3 className="text-xl">{g.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-[0.97rem]">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span className="mt-[0.62rem] size-1.5 shrink-0 rounded-full bg-sage-deep" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground">
              <Rich text="Symptom groups are drawn from patient information published by the Sjögren’s Foundation and NIAMS. [[sjfSymptoms]] [[niams]] Each of these symptoms has many other possible causes, so this is not a checklist for self-diagnosis." />
            </p>
            <div className="mt-5">
              <ArrowLink to="/resources/articles/sjogrens-symptoms-beyond-dryness">Read more about symptoms beyond dryness</ArrowLink>
            </div>
          </section>

          <section className="space-y-5 text-lg">
            <H2 id="recognition">Why it can be hard to recognise</H2>
            <p>
              <Rich text="Sjögren’s symptoms can resemble those of menopause, medication side effects and other conditions, including lupus, rheumatoid arthritis and fibromyalgia. [[sjfDx]]" />
            </p>
            <p>
              <Rich text="Symptoms are not always present at the same time, and they are often raised with different clinicians. An eye doctor may be treating dry eye while a primary care clinician is treating joint pain, without the two being connected. [[sjfDx]]" />
            </p>
            <p>This is one reason a clear, complete account of your symptoms over time is so useful.</p>
          </section>

          <section>
            <H2 id="investigation">How clinicians investigate</H2>
            <p className="mt-5 text-lg">
              <Rich text="There is no single test for Sjögren’s disease. Clinicians ask about your symptoms, examine you and use a series of tests, then weigh the findings together. [[niamsDx]] [[sjfDx]]" />
            </p>

            {/* Original diagram: evidence that feeds a clinical judgement */}
            <figure className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-9">
              <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
                <span className="absolute left-[1.05rem] top-4 h-[calc(100%-2rem)] w-px bg-sage md:left-[10%] md:top-[1.05rem] md:h-px md:w-[80%]" aria-hidden="true" />
                {steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:gap-3 md:text-center">
                    <span className="relative z-10 flex size-[2.15rem] shrink-0 items-center justify-center rounded-full border border-sage-deep bg-background font-serif text-primary">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-serif text-lg leading-snug">{s.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-2xl bg-primary px-6 py-5 text-center text-primary-foreground">
                <p className="font-serif text-xl">Considered together, as a clinical judgement</p>
                <p className="mt-1 text-sm text-primary-foreground/80">No one result confirms or excludes the diagnosis on its own.</p>
              </div>
              <figcaption className="sr-only">
                Diagram showing five kinds of evidence, history, examination, blood tests, eye and salivary tests and sometimes a
                biopsy, feeding into one clinical judgement.
              </figcaption>
            </figure>

            <div className="mt-8 space-y-5 text-lg">
              <p>
                <Rich text="Blood tests look for antibodies often found in Sjögren’s. They are helpful, but they cannot make the diagnosis alone, because the same antibodies can be present in healthy people and in other conditions. [[niamsDx]]" />
              </p>
              <p>
                <Rich text="Not everyone with Sjögren’s has these antibodies either, so a negative antibody result does not by itself mean a person does not have the condition. [[sjfDx]]" />
              </p>
            </div>
            <div className="mt-5">
              <ArrowLink to="/resources/articles/understanding-sjogrens-testing">Understanding Sjögren’s testing</ArrowLink>
            </div>
          </section>

          <section>
            <H2 id="care-team">Who may be involved in care</H2>
            <p className="mt-5 text-lg">
              <Rich text="Rheumatologists have primary responsibility for diagnosing and managing Sjögren’s. Other clinicians are involved according to the symptoms and complications a person has. [[sjfDx]] [[acr]]" />
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {team.map((t) => (
                <li key={t.role} className={`rounded-2xl p-6 ${t.lead ? "bg-primary text-primary-foreground sm:col-span-2" : "border border-border bg-card"}`}>
                  <p className="font-serif text-xl">{t.role}</p>
                  <p className={`mt-1.5 text-[0.97rem] ${t.lead ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{t.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">
              Care works best when these clinicians share information. An allergist/immunologist contributes as
              part of that team and does not replace your rheumatologist.
            </p>
          </section>

          <section className="space-y-5 text-lg">
            <H2 id="management">Treatment and management</H2>
            <p>
              <Rich text="There is currently no cure for Sjögren’s disease. Treatment aims to relieve symptoms and prevent complications, and it differs for each person depending on which parts of the body are affected. [[niamsDx]]" />
            </p>
            <p>
              <Rich text="Plans commonly combine self-management with over-the-counter and prescription treatments. Examples include treatments for dry eyes and dry mouth, attention to dental health, and medicines for joint pain or for other organs if they are involved. [[niamsDx]] [[nidcr]]" />
            </p>
            <p>
              Decisions about treatment are made with your treating clinicians. Nothing on this page is a recommendation for you,
              and no supplement or lifestyle product should be assumed to treat Sjögren’s.
            </p>
            <p>
              <Rich text="Regular follow-up matters, because the condition can change over time and your clinicians will want to watch for complications. [[niams]]" />
            </p>
          </section>

          <section>
            <H2 id="questions">Questions to take to an appointment</H2>
            <div className="mt-7 rounded-3xl bg-secondary/70 p-7 sm:p-9">
              <CheckList items={questions} className="text-lg" />
              <div className="mt-7">
                <ArrowLink to="/resources/immune-confident-workbook">Organise your history with the free workbook</ArrowLink>
              </div>
            </div>
          </section>

          <section>
            <H2 id="prompt-care">When to seek prompt medical attention</H2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Note title="Contact a clinician promptly" tone="sand">
                If you notice new or worsening symptoms, such as eye pain or a change in vision, a swollen gland that does not
                settle, persistent fever, or new numbness or weakness, contact your own clinician without delay.
              </Note>
              <Note title="In an emergency" tone="outline">
                If you have difficulty breathing, chest pain, signs of a severe allergic reaction, or any symptom that feels like an
                emergency, call your local emergency services. Do not use this website to seek urgent help.
              </Note>
            </div>
          </section>

          <section>
            <H2 id="faqs">Common questions</H2>
            <FaqList items={faqGroups[0]?.items ?? []} className="mt-6" />
          </section>

          <section className="space-y-6">
            <SourceList keys={["niams", "niamsDx", "nidcr", "sjfSymptoms", "sjfDx", "sjfFaq", "acr", "medline"]} title="Authoritative sources" />
            <div className="rounded-2xl border border-border p-6 sm:p-8">
              <h2 className="text-xl">Related care and reading</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                <li><ArrowLink to="/care/new-patient-evaluation">New patient evaluation</ArrowLink></li>
                <li><ArrowLink to="/care/continuing-care">Continuing care</ArrowLink></li>
                <li><ArrowLink to="/conditions/autoimmune-immune-dysregulation">Autoimmune & immune dysregulation</ArrowLink></li>
                <li><ArrowLink to="/resources/articles/fatigue-and-brain-fog">Fatigue and brain fog</ArrowLink></li>
              </ul>
            </div>
          </section>
        </div>
      </Container>

      <CtaBand
        title="Living with Sjögren’s, or wondering about it?"
        text="See how care works and whether it may be a fit. Eligibility and the current scope of care are confirmed by the practice."
        primary={{ label: "See the patient journey", to: "/patient-journey" }}
        secondary={{ label: "Explore care options", to: "/care" }}
      />
    </>
  );
}
