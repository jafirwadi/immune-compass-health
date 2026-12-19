import { createFileRoute } from "@tanstack/react-router";

import { ConditionPage } from "@/components/site/templates";
import { conditions } from "@/content/conditions";
import { seo } from "@/lib/seo";

const item = conditions.find((x) => x.to === "/conditions/allergies-asthma")!;

export const Route = createFileRoute("/conditions/allergies-asthma")({
  head: () => seo({ title: item.metaTitle, description: item.metaDescription, path: item.to, type: "article" }),
  component: Page,
});

function Page() {
  return <ConditionPage condition={item} />;
}
