import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { Container, CtaBand, PageHero } from "@/components/site/blocks";
import { ArticleCard } from "@/components/site/templates";
import { articles, REVIEW_DATE, topics } from "@/content/articles";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/resources/articles/")({
  validateSearch: z.object({ topic: z.string().optional() }),
  head: () =>
    seo({
      title: "Articles on Sjögren’s, Symptoms and Immune Health",
      description:
        "A sourced educational library for patients and families: Sjögren’s symptoms and testing, fatigue and brain fog, preparing for an immunology visit, and the bigger picture.",
      path: "/resources/articles",
    }),
  component: ArticlesPage,
});

const chip =
  "inline-flex min-h-11 items-center rounded-full border px-5 text-[0.95rem] font-medium transition-colors";

function ArticlesPage() {
  const { topic } = Route.useSearch();
  const active = topics.find((t) => t.id === topic);
  const shown = active ? articles.filter((a) => a.topics.includes(active.id)) : articles;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources", to: "/resources" }, { label: "Articles" }]}
        title="Educational library"
        lead="Short, sourced articles for patients and families. Each one lists its references so you can read the original guidance."
      />
      <Container className="pb-20 pt-4">
        <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2.5">
          <Link
            to="/resources/articles"
            aria-current={active ? undefined : "true"}
            className={`${chip} ${active ? "border-border bg-card text-foreground hover:border-primary/40" : "border-primary bg-primary text-primary-foreground"}`}
          >
            All topics
          </Link>
          {topics.map((t) => {
            const on = active?.id === t.id;
            return (
              <Link
                key={t.id}
                to="/resources/articles"
                search={{ topic: t.id }}
                aria-current={on ? "true" : undefined}
                className={`${chip} ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40"}`}
              >
                {t.label}
              </Link>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "article" : "articles"}
          {active ? ` in ${active.label}` : ""}. {REVIEW_DATE}.
        </p>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {shown.map((a, i) => (
            <li key={a.to} className={i === 0 && !active ? "md:col-span-2" : ""}>
              <ArticleCard
                article={a}
                className={`h-full rounded-3xl p-8 ${i === 0 && !active ? "bg-secondary sm:p-10" : "border border-border bg-card"}`}
              />
            </li>
          ))}
        </ul>
      </Container>

      <CtaBand
        title="Turn reading into preparation"
        text="The free workbook helps you set out your own history and questions, privately."
        primary={{ label: "Get the free workbook", to: "/resources/immune-confident-workbook" }}
        secondary={{ label: "Explore care options", to: "/care" }}
      />
    </>
  );
}
