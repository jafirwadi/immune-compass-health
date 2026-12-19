import { BRAND } from "@/content/site";

/** Per-route head() metadata: title, description, self-referencing canonical and og tags. */
export function seo(opts: {
  title: string;
  description: string;
  path: string;
  type?: string;
  noindex?: boolean;
}) {
  const title = opts.path === "/" ? opts.title : `${opts.title} | ${BRAND.name}`;
  const publicPath = `${import.meta.env.BASE_URL}${opts.path.slice(1)}`;
  return {
    meta: [
      { title },
      { name: "description", content: opts.description },
      { property: "og:title", content: title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: opts.type ?? "website" },
      { property: "og:url", content: publicPath },
      { name: "twitter:card", content: "summary_large_image" },
      ...(opts.noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: publicPath }],
  };
}
