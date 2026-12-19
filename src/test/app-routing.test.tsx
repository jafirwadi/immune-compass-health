import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { articles } from "@/content/articles";
import { conditions, SJOGRENS_SUMMARY } from "@/content/conditions";
import { services } from "@/content/services";
import { NAV } from "@/content/site";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
const matchesPage = (path: string) => router.matchRoutes(path).at(-1)?.routeId !== rootRouteId;

const requiredPaths = [
  "/",
  "/conditions",
  "/conditions/sjogrens-disease",
  "/conditions/mcas",
  "/conditions/allergies-asthma",
  "/conditions/autoimmune-immune-dysregulation",
  "/conditions/chronic-inflammation-fatigue",
  "/care",
  "/care/new-patient-evaluation",
  "/care/continuing-care",
  "/care/membership",
  "/care/ilit-immunotherapy",
  "/approach",
  "/about",
  "/resources",
  "/resources/immune-confident-workbook",
  "/resources/blueprint-checkup",
  "/resources/articles",
  "/resources/articles/sjogrens-symptoms-beyond-dryness",
  "/resources/articles/understanding-sjogrens-testing",
  "/resources/articles/fatigue-and-brain-fog",
  "/resources/articles/preparing-for-an-immunology-visit",
  "/resources/articles/immune-health-and-the-bigger-picture",
  "/patient-journey",
  "/contact",
  "/request-care",
  "/referring-clinicians",
  "/faq",
  "/privacy",
  "/terms",
  "/medical-disclaimer",
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(name) && !name.endsWith(".gen.ts") && !name.includes(".test.") ? [full] : [];
  });
}

describe("App routing", () => {
  it.each(requiredPaths)("matches a page for %s", (path) => {
    expect(matchesPage(path)).toBe(true);
  });

  it.each(["/care/", "/conditions/", "/resources/", "/resources/articles/"])("matches section index %s with a trailing slash", (path) => {
    expect(matchesPage(path)).toBe(true);
  });

  it("falls back to not found for an unknown path", () => {
    expect(matchesPage("/no-such-page")).toBe(false);
  });

  it("does not expose the private launch checklist", () => {
    expect(matchesPage("/launch-checklist")).toBe(false);
  });
});

describe("Link integrity", () => {
  it("every navigation and content link points at a page", () => {
    const targets = [
      ...NAV.flatMap((g) => g.links.map((l) => l.to)),
      SJOGRENS_SUMMARY.to,
      ...conditions.flatMap((c) => [c.to, ...c.related]),
      ...services.map((s) => s.to),
      ...articles.flatMap((a) => [a.to, a.next.to]),
    ];
    expect(targets.filter((t) => !matchesPage(t))).toEqual([]);
  });

  it("every internal path written in the source points at a page", () => {
    const broken: string[] = [];
    for (const file of sourceFiles(join(process.cwd(), "src"))) {
      const text = readFileSync(file, "utf8");
      // to="/x", to: "/x" and href="/x" literals; external and asset URLs never start with a single slash + letter here.
      for (const m of text.matchAll(/\b(?:to|href)\s*[:=]\s*\{?\s*["'](\/[a-z0-9\-/]*)["']/g)) {
        const path = m[1] ?? "";
        if (path.startsWith("/favicon")) continue;
        if (!matchesPage(path)) broken.push(`${file}: ${path}`);
      }
    }
    expect(broken).toEqual([]);
  });
});
