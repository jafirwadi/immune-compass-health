import { createFileRoute } from "@tanstack/react-router";

import { ConditionPage } from "@/components/site/templates";
import { conditions } from "@/content/conditions";
import { seo } from "@/lib/seo";

const item = conditions.find((x) => x.to === "/conditions/chronic-inflammation-fatigue")!;

export const Route = createFileRoute("/conditions/chronic-inflammation-fatigue")({
  head: () => seo({ title: item.metaTitle, description: item.metaDescription, path: item.to, type: "article" }),
  component: Page,
});

function Page() {
  return <ConditionPage condition={item} />;
}
