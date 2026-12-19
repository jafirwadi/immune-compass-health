import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/site/templates";
import { articles } from "@/content/articles";
import { seo } from "@/lib/seo";

const item = articles.find((x) => x.to === "/resources/articles/immune-health-and-the-bigger-picture")!;

export const Route = createFileRoute("/resources/articles/immune-health-and-the-bigger-picture")({
  head: () => seo({ title: item.title, description: item.metaDescription, path: item.to, type: "article" }),
  component: Page,
});

function Page() {
  return <ArticlePage article={item} />;
}
