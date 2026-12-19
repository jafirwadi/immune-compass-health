import type { To } from "@/lib/paths";

export const BRAND = {
  name: "Immune Compass Health",
  tagline: "A clearer path through complex immune health.",
  clinician: "Dr. Morgan Ellis",
  clinicianRole: "Allergy & Immunology Specialist",
  clinicianNote: "Illustrative clinician profile",
  conceptNote:
    "A website concept, not an operating practice. The featured clinician is an illustrative profile, and forms are not connected.",
} as const;

export type NavLink = { label: string; to: To; note?: string };
export type NavGroup = { label: string; links: NavLink[] };

export const NAV: NavGroup[] = [
  {
    label: "Conditions",
    links: [
      { label: "All conditions", to: "/conditions", note: "An overview of what we look at" },
      { label: "Sjögren’s disease", to: "/conditions/sjogrens-disease", note: "Our in-depth patient guide" },
      { label: "Mast cell activation (MCAS)", to: "/conditions/mcas" },
      { label: "Allergies & asthma", to: "/conditions/allergies-asthma" },
      { label: "Autoimmune & immune dysregulation", to: "/conditions/autoimmune-immune-dysregulation" },
      { label: "Chronic inflammation & fatigue", to: "/conditions/chronic-inflammation-fatigue" },
    ],
  },
  {
    label: "Care & Services",
    links: [
      { label: "Care overview", to: "/care", note: "How the options fit together" },
      { label: "New patient evaluation", to: "/care/new-patient-evaluation" },
      { label: "Continuing care", to: "/care/continuing-care" },
      { label: "Membership", to: "/care/membership" },
      { label: "ILIT immunotherapy", to: "/care/ilit-immunotherapy" },
      { label: "Patient journey", to: "/patient-journey", note: "What to expect, step by step" },
      { label: "Referring clinicians", to: "/referring-clinicians" },
    ],
  },
  {
    label: "Meet Dr. Ellis",
    links: [
      { label: "About Dr. Ellis", to: "/about" },
      { label: "Our approach", to: "/approach" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Resource hub", to: "/resources" },
      { label: "Immune Compass Workbook", to: "/resources/immune-confident-workbook", note: "Free, printable" },
      { label: "Blueprint Checkup", to: "/resources/blueprint-checkup" },
      { label: "Articles", to: "/resources/articles" },
      { label: "Questions & answers", to: "/faq" },
    ],
  },
];
