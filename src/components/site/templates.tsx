import { Link } from "@tanstack/react-router";

import { articles, REVIEW_DATE, topics, type Article } from "@/content/articles";
import type { Condition } from "@/content/conditions";
import type { Service } from "@/content/services";
import { NAV } from "@/content/site";
import type { To } from "@/lib/paths";
import { ArrowLink, btn, CheckList, Container, CtaBand, EducationNote, FaqList, Note, PageHero, Rich, Section, SourceList } from "./blocks";
import { CellCluster, Sprig } from "./Illustrations";

const labels = new Map<To, string>([
  ...NAV.flatMap((g) => g.links.map((l) => [l.to, l.label] as [To, string])),
  ...articles.map((a) => [a.to, a.title] as [To, string]),
]);
export const labelFor = (to: To) => labels.get(to) ?? to;

/* ---------- Condition overview ---------- */

export function ConditionPage({ condition }: { condition: Condition }) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Conditions", to: "/conditions" }, { label: condition.name }]}
        title={condition.title}
        lead={condition.lead}
        aside={<CellCluster className="ml-auto size-72" />}
      />

      <Section className="!pt-10 sm:!pt-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl">An overview</h2>
            <div className="mt-6 space-y-5 text-lg text-foreground/90">
              {condition.overview.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-border bg-card p-7 shadow-soft lg:sticky lg:top-36">
            <h2 className="text-2xl">Questions to discuss with a clinician</h2>
            <ol className="mt-5 space-y-4">
              {condition.discuss.map((q, i) => (
                <li key={q} className="flex gap-4">
                  <span className="font-serif text-xl italic text-sage-deep">{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>

      <Section tone="tint" title={condition.concernsTitle}>
        <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {condition.concerns.map((c) => (
            <div key={c.title} className="border-t border-primary/20 pt-5">
              <dt className="font-serif text-xl">{c.title}</dt>
              <dd className="mt-2 text-muted-foreground">{c.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl">How an evaluation approaches it</h2>
            <CheckList items={condition.approach} className="mt-6" />
          </div>
          <div className="space-y-5">
            <Note title="Scope and limits" tone="sand">
              {condition.scope}
            </Note>
            <div className="rounded-2xl border border-border p-6">
              <h3 className="text-xl">Related pages</h3>
              <ul className="mt-4 space-y-3">
                {condition.related.map((to) => (
                  <li key={to}>
                    <ArrowLink to={to}>{labelFor(to)}</ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14">
          <SourceList keys={condition.sources} />
        </div>
      </Section>

      <CtaBand
        title="Wondering whether this is the right place to start?"
        text="The patient journey explains how to check fit and what happens after an enquiry."
        primary={{ label: "See the patient journey", to: "/patient-journey" }}
        secondary={{ label: "Explore care options", to: "/care" }}
      />
    </>
  );
}

/* ---------- Service detail ---------- */

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <PageHero
        tone="sand"
        crumbs={[{ label: "Care & Services", to: "/care" }, { label: service.name }]}
        title={service.title}
        lead={service.lead}
        aside={<Sprig className="ml-auto h-72" />}
      >
        <Link to="/request-care" className={btn.primary}>
          Ask about next steps
        </Link>
        <Link to="/patient-journey" className={btn.outline}>
          What to expect
        </Link>
      </PageHero>

      <Section className="!pt-10 sm:!pt-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl">Who this may suit</h2>
            <CheckList items={service.suits} className="mt-6 text-lg" />
          </div>
          <div className="rounded-3xl bg-secondary/70 p-7 sm:p-9">
            <h2 className="text-2xl">First steps</h2>
            <ol className="mt-6 space-y-0">
              {service.firstSteps.map((s, i) => (
                <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < service.firstSteps.length - 1 ? <span className="absolute left-[0.93rem] top-8 h-[calc(100%-2rem)] w-px bg-primary/25" aria-hidden="true" /> : null}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="plain" className="!pt-0" title={service.involvesTitle}>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {service.involves.map((item, i) => (
            <div key={item.title} className="bg-card p-7 sm:p-9">
              <p className="font-serif text-3xl italic text-sage" aria-hidden="true">
                0{i + 1}
              </p>
              <h3 className="mt-3 text-xl">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">
                <Rich text={item.text} />
              </p>
            </div>
          ))}
        </div>
        {service.note ? <Note className="mt-8" tone="tint">{service.note}</Note> : null}
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl">Details to confirm with the practice</h2>
            <p className="mt-4 text-muted-foreground">
              Arrangements can change, so this website does not state them. Confirm current pricing and eligibility with the practice.
            </p>
          </div>
          <ul className="divide-y divide-primary/15 border-y border-primary/15">
            {service.confirm.map((c) => (
              <li key={c} className="py-4">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Common questions" width="text">
        <FaqList items={service.faqs} />
        {service.sources ? (
          <div className="mt-12">
            <SourceList keys={service.sources} />
          </div>
        ) : null}
        <div className="mt-8">
          <EducationNote />
        </div>
      </Section>

      <CtaBand
        title="Ready to ask about next steps?"
        text="Send a short, non-clinical enquiry. Eligibility and current arrangements are confirmed before anything is arranged."
        primary={{ label: "Request next steps", to: "/request-care" }}
        secondary={{ label: "Compare care options", to: "/care" }}
      />
    </>
  );
}

/* ---------- Article ---------- */

export function ArticleCard({ article, className }: { article: Article; className?: string | undefined }) {
  return (
    <article className={className}>
      <p className="text-sm text-sage-deep">
        {article.topics.map((t) => topics.find((x) => x.id === t)?.label).join(" · ")}
      </p>
      <h3 className="mt-2 text-2xl">
        <Link to={article.to} className="decoration-primary/30 underline-offset-4 hover:underline">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted-foreground">{article.summary}</p>
    </article>
  );
}

export function ArticlePage({ article }: { article: Article }) {
  const others = articles.filter((a) => a.to !== article.to).slice(0, 3);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources", to: "/resources" }, { label: "Articles", to: "/resources/articles" }, { label: article.title }]}
        title={article.title}
        lead={<Rich text={article.intro} />}
      />
      <article className="pb-16 pt-6 sm:pb-24">
        <Container width="text">
          <p className="border-b border-border pb-6 text-sm text-muted-foreground">
            {article.topics.map((t) => topics.find((x) => x.id === t)?.label).join(" · ")} · {REVIEW_DATE}
          </p>
          <div className="mt-10 space-y-12">
            {article.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-2xl sm:text-3xl">{s.heading}</h2>
                <div className="mt-4 space-y-4 text-lg text-foreground/90">
                  {s.paragraphs?.map((p) => (
                    <p key={p}>
                      <Rich text={p} />
                    </p>
                  ))}
                  {s.list ? (
                    <ul className="space-y-2.5 pl-1">
                      {s.list.map((li) => (
                        <li key={li} className="flex gap-3">
                          <span className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-sage-deep" aria-hidden="true" />
                          <span>
                            <Rich text={li} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-secondary p-7 sm:p-9">
            <h2 className="text-2xl">In brief</h2>
            <CheckList items={article.takeaways} className="mt-5" />
            <div className="mt-6">
              <ArrowLink to={article.next.to}>{article.next.label}</ArrowLink>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            <SourceList keys={article.sources} title="References" />
            <EducationNote />
          </div>
        </Container>
      </article>

      <Section tone="sand" title="Keep reading">
        <div className="grid gap-10 md:grid-cols-3">
          {others.map((a) => (
            <ArticleCard key={a.to} article={a} className="border-t border-primary/20 pt-5" />
          ))}
        </div>
      </Section>
    </>
  );
}
