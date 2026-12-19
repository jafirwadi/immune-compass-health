import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "@/components/site/templates";
import { services } from "@/content/services";
import { seo } from "@/lib/seo";

const item = services.find((x) => x.to === "/care/continuing-care")!;

export const Route = createFileRoute("/care/continuing-care")({
  head: () => seo({ title: item.metaTitle, description: item.metaDescription, path: item.to, type: "article" }),
  component: Page,
});

function Page() {
  return <ServicePage service={item} />;
}
