import type { To } from "@/lib/paths";
import type { SourceKey } from "./sources";

export type Faq = { q: string; a: string };

export type Service = {
  to: To;
  name: string;
  short: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  suits: string[];
  involvesTitle: string;
  involves: { title: string; text: string }[];
  /** Things the practice must confirm. Shown to visitors as questions to ask, never as facts. */
  confirm: string[];
  firstSteps: string[];
  faqs: Faq[];
  note?: string;
  sources?: SourceKey[];
};

// TODO(owner): every service description below is a general outline drawn from the
// original project brief.
// Visit lengths, prices, inclusions, exclusions, insurance and PCP requirements were deliberately
// left out and must be supplied and approved by the practice before launch.
export const services: Service[] = [
  {
    to: "/care/new-patient-evaluation",
    name: "New patient evaluation",
    short: "A comprehensive allergy and immunology evaluation that begins with your story.",
    title: "New patient evaluation",
    lead: "A first evaluation is unhurried by design. Its purpose is to understand what has been happening, review what is already known, and agree a sensible next step.",
    metaTitle: "New Patient Allergy & Immunology Evaluation",
    metaDescription:
      "What a comprehensive new patient allergy and immunology evaluation may involve, who it may suit, and how to ask about next steps.",
    suits: [
      "People with allergy, asthma or immune symptoms who want a thorough first assessment",
      "People living with Sjögren’s or another autoimmune condition who have allergy or immunology questions alongside their existing care",
      "People with overlapping symptoms who would value one clinician looking at the whole pattern",
    ],
    involvesTitle: "What an evaluation generally involves",
    involves: [
      {
        title: "Your history, in your words",
        text: "Time to describe your symptoms, their timeline, and what has helped or made things worse.",
      },
      {
        title: "Review of existing information",
        text: "Previous results and treatments are considered so that testing is not repeated without reason.",
      },
      {
        title: "Examination and selective testing",
        text: "Any testing is chosen because the result would inform the plan.",
      },
      {
        title: "A written next step",
        text: "A summary of what was discussed, what is recommended, and who else should be involved.",
      },
    ],
    confirm: [
      "Whether care is offered in your state or region, in person or by telehealth",
      "Current visit format, length and pricing",
      "Insurance, out-of-network and payment arrangements",
      "Whether you need an established primary care clinician or a referral",
    ],
    firstSteps: [
      "Read the patient journey so you know what to expect",
      "Send a short, non-clinical enquiry",
      "The practice confirms eligibility and explains how to share records securely",
    ],
    faqs: [
      {
        q: "Will I get a diagnosis at the first visit?",
        a: "Not necessarily. Some concerns can be clarified quickly; others, including suspected Sjögren’s disease, need several tests and often input from more than one specialist.",
      },
      {
        q: "Should I send my records with my enquiry?",
        a: "No. Please do not send medical records or health details through this website. The practice will explain a secure way to share them if you become a patient.",
      },
      {
        q: "Does an evaluation replace my rheumatologist or primary care clinician?",
        a: "No. It is intended to work alongside your existing care team.",
      },
    ],
  },
  {
    to: "/care/continuing-care",
    name: "Continuing care",
    short: "Follow-up visits that keep a plan current as your health and life change.",
    title: "Continuing care",
    lead: "Immune conditions change over time. Follow-up visits are a chance to review how things are going, adjust the plan, and keep your wider care team informed.",
    metaTitle: "Continuing Care and Follow-Up Visits",
    metaDescription:
      "How continuing allergy and immunology care may work after a first evaluation: reviewing progress, adjusting plans and coordinating with your other clinicians.",
    suits: [
      "People who have completed a new patient evaluation with the practice",
      "People managing a long-term allergic or immune condition that benefits from regular review",
      "People whose symptoms, medicines or life stage have changed",
    ],
    involvesTitle: "What follow-up is for",
    involves: [
      {
        title: "Reviewing what has changed",
        text: "Symptoms, results and how treatments are being tolerated since the last visit.",
      },
      {
        title: "Adjusting the plan",
        text: "Changes are made together, with the reasons explained.",
      },
      {
        title: "Keeping everyone connected",
        text: "Updates for your other clinicians where that is helpful and you agree to it.",
      },
    ],
    confirm: [
      "Whether continuing care is available without a prior evaluation at the practice",
      "How often follow-up is recommended and how visits are scheduled",
      "Current pricing, insurance and out-of-network arrangements",
      "How to reach the practice between visits",
    ],
    firstSteps: [
      "Existing patients: use the secure patient portal provided by the practice",
      "New to the practice: start with the new patient evaluation",
      "Unsure which applies: send a short, non-clinical enquiry",
    ],
    faqs: [
      {
        q: "I am already a patient. Should I use the form on this website?",
        a: "No. Existing patients should use the secure patient portal or contact details given to them by the practice.",
      },
      {
        q: "Can follow-up be done remotely?",
        a: "Telehealth depends on where you live and on current regulations. The practice will confirm what is available for you.",
      },
    ],
  },
  {
    to: "/care/membership",
    name: "Membership",
    short: "A direct care arrangement for people who value continuity and time with their physician.",
    title: "Membership and direct care",
    lead: "In a direct care model, patients have an ongoing relationship with the practice rather than paying visit by visit. It is one way to make room for longer conversations and continuity.",
    metaTitle: "Membership and Direct Care",
    metaDescription:
      "An outline of how a direct care membership with an allergy and immunology practice may work, who it may suit, and what to confirm before joining.",
    suits: [
      "People with ongoing or complex needs who expect regular contact",
      "People who value continuity with the same physician",
      "People who have understood the costs and how membership relates to their insurance",
    ],
    involvesTitle: "How direct care generally works",
    involves: [
      {
        title: "An ongoing relationship",
        text: "Membership is built around continuity rather than one-off appointments.",
      },
      {
        title: "Time to talk",
        text: "Direct care practices typically structure visits to allow for fuller conversations.",
      },
      {
        title: "Clear terms",
        text: "What is and is not included should be set out in writing before you join.",
      },
    ],
    confirm: [
      "Exactly what membership includes and excludes",
      "Current membership options and pricing",
      "How membership works with insurance, including laboratory tests, medicines and other services billed separately",
      "Whether a separate primary care clinician is required",
      "How to pause or cancel",
    ],
    firstSteps: [
      "Read the care overview to compare options",
      "Send a short, non-clinical enquiry asking for current membership information",
      "Review the written terms before making any commitment",
    ],
    note: "Confirm current pricing and eligibility with the practice. No membership can be purchased through this website.",
    faqs: [
      {
        q: "Is membership a form of health insurance?",
        a: "No. A membership with a medical practice is not insurance and does not replace it.",
      },
      {
        q: "Do I have to become a member to be seen?",
        a: "Please confirm this with the practice, as care options may change.",
      },
    ],
  },
  {
    to: "/care/ilit-immunotherapy",
    name: "ILIT immunotherapy",
    short: "A careful explanation of intralymphatic immunotherapy and how it compares with established options.",
    title: "Intralymphatic immunotherapy (ILIT)",
    lead: "Allergen immunotherapy aims to make the immune system less reactive to specific allergens over time. ILIT is a newer way of giving it, and it deserves a clear, measured explanation.",
    metaTitle: "ILIT: Intralymphatic Immunotherapy Explained",
    metaDescription:
      "A measured overview of intralymphatic immunotherapy (ILIT) for allergies: what it is, how it differs from allergy shots, what is still being studied, and what to ask.",
    suits: [
      "People with confirmed allergies who are considering immunotherapy and want to understand all their options",
      "People who have discussed standard allergy shots or under-the-tongue treatment and want to know how ILIT differs",
      "People prepared to talk through evidence, uncertainty and alternatives before deciding",
    ],
    involvesTitle: "What to understand first",
    involves: [
      {
        title: "Established immunotherapy",
        text: "Allergy shots involve regular injections of gradually increasing allergen doses, usually over several years, and have long experience behind them. [[aaaaiShots]]",
      },
      {
        title: "How ILIT differs",
        text: "In ILIT, a small amount of allergen is injected into a lymph node under ultrasound guidance, typically in a short series of injections rather than a multi-year course.",
      },
      {
        title: "What the evidence shows so far",
        text: "ILIT has been studied in clinical trials, mainly for pollen allergy. The body of research is smaller than for established routes, and long-term results are still being studied. [[pubmedIlit]]",
      },
      {
        title: "A shared decision",
        text: "Suitability depends on your allergies, your health and your preferences. Benefits cannot be guaranteed for any individual.",
      },
    ],
    confirm: [
      "Whether ILIT is currently offered, and for which allergens",
      "Who is and is not eligible",
      "The regulatory status of the treatment as offered, and the evidence the practice relies on",
      "Possible risks and how reactions are monitored and managed",
      "Current pricing and whether any part is covered by insurance",
    ],
    firstSteps: [
      "Have your allergies confirmed through an evaluation",
      "Discuss established immunotherapy and ILIT side by side",
      "Take time to decide; there is no need to rush",
    ],
    note: "This page is general education. It is not a recommendation that ILIT is right for you.",
    sources: ["aaaaiShots", "pubmedIlit"],
    faqs: [
      {
        q: "Is ILIT better than allergy shots?",
        a: "It is different rather than proven better. Allergy shots have a much longer track record. ILIT involves fewer injections, but there is less long-term evidence. Your clinician can help you weigh these.",
      },
      {
        q: "Will ILIT cure my allergies?",
        a: "No treatment can promise that. Immunotherapy aims to reduce symptoms and reactivity, and results vary from person to person.",
      },
      {
        q: "Can I request ILIT without an evaluation?",
        a: "Immunotherapy decisions depend on confirmed allergies and your overall health, so an evaluation comes first. Please confirm the process with the practice.",
      },
    ],
  },
];
