import type { To } from "@/lib/paths";
import type { SourceKey } from "./sources";

export type Condition = {
  to: To;
  name: string;
  short: string;
  title: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  overview: string[];
  concernsTitle: string;
  concerns: { title: string; text: string }[];
  approach: string[];
  discuss: string[];
  scope: string;
  sources: SourceKey[];
  related: To[];
};

export const SJOGRENS_SUMMARY = {
  to: "/conditions/sjogrens-disease" as To,
  name: "Sjögren’s disease",
  short:
    "A systemic autoimmune condition best known for dry eyes and dry mouth, and often much broader than that.",
};

export const conditions: Condition[] = [
  {
    to: "/conditions/mcas",
    name: "Mast cell activation (MCAS)",
    short: "Recurring, multi-system reactions and the careful work of sorting out what is driving them.",
    title: "Mast cell activation syndrome",
    lead: "Recurring reactions can be unsettling, especially when they seem to come from nowhere. A careful, criteria-based evaluation helps separate mast cell activation from the many other conditions that can look similar.",
    metaTitle: "Mast Cell Activation Syndrome (MCAS): A Patient Overview",
    metaDescription:
      "A calm, evidence-informed overview of mast cell activation syndrome: what it is, how clinicians evaluate it, and what to discuss at an appointment.",
    overview: [
      "Mast cells are immune cells that release chemical messengers such as histamine. In mast cell activation syndrome, a person has repeated episodes of symptoms caused by those messengers, such as hives, swelling, flushing, low blood pressure, difficulty breathing or severe diarrhea. [[aaaaiMcas]]",
      "Diagnosis is not based on symptoms alone. Allergy and immunology guidance describes three things clinicians look for together: episodic symptoms involving more than one body system, laboratory evidence that mast cell messengers rise during an episode, and improvement with medicines that block or reduce those messengers. [[aaaaiMcas]]",
      "Many of these symptoms are common and have other explanations. That is why evaluation usually includes looking for other causes as well.",
    ],
    concernsTitle: "What people often want to understand",
    concerns: [
      {
        title: "Reactions without a clear trigger",
        text: "Whether a pattern of episodes points toward allergy, mast cell activation, or something else entirely.",
      },
      {
        title: "Testing and timing",
        text: "Why some tests are only informative when they are collected during or shortly after an episode.",
      },
      {
        title: "Overlapping conditions",
        text: "How questions about dysautonomia, connective tissue conditions or autoimmune disease fit in, and which specialists usually assess them.",
      },
    ],
    approach: [
      "A detailed history of episodes: what happened, how quickly, and how they resolved",
      "Review of earlier results and treatments already tried",
      "Selective testing guided by published criteria rather than broad panels",
      "Coordination with other clinicians, such as cardiology or neurology, when symptoms fall outside allergy and immunology",
    ],
    discuss: [
      "What do my episodes have in common, and what else could explain them?",
      "Which tests are useful for me, and when should they be collected?",
      "What should I do if I have a severe reaction?",
      "Which of my symptoms are better assessed by another specialist?",
    ],
    scope:
      "This page is general education. It cannot tell you whether you have MCAS. Whether a concern falls within the practice’s current scope, and whether you are eligible for care, must be confirmed with the practice.",
    sources: ["aaaaiMcas", "medlineAllergy"],
    related: ["/care/new-patient-evaluation", "/conditions/allergies-asthma", "/patient-journey"],
  },
  {
    to: "/conditions/allergies-asthma",
    name: "Allergies & asthma",
    short: "Environmental, food and medication allergy questions, and asthma that needs a clearer plan.",
    title: "Allergies and asthma",
    lead: "Allergic conditions and asthma are among the most common reasons people see an allergist/immunologist. Good care starts with identifying what is actually driving symptoms.",
    metaTitle: "Allergies and Asthma: Evaluation and Care Overview",
    metaDescription:
      "An evidence-informed overview of allergies and asthma, how an allergist/immunologist evaluates them, and questions to bring to your appointment.",
    overview: [
      "An allergy is a reaction by the immune system to something that does not bother most people, such as pollen, dust mites, pet dander, foods, insect stings or medicines. Reactions range from a runny nose and itchy eyes to hives and, rarely, life-threatening anaphylaxis. [[medlineAllergy]]",
      "Asthma is a chronic condition in which the airways become inflamed and narrowed at times, causing wheezing, coughing, chest tightness and shortness of breath. It cannot be cured, but most people can manage it well with a plan agreed with their clinician. [[nhlbiAsthma]]",
      "Allergies and asthma often travel together, and both can coexist with autoimmune conditions. Treating one well sometimes makes the others easier to understand.",
    ],
    concernsTitle: "Common reasons people ask for an evaluation",
    concerns: [
      {
        title: "Seasonal or year-round nasal and eye symptoms",
        text: "Working out likely triggers and which treatments are worth trying next.",
      },
      {
        title: "Possible food or medication allergy",
        text: "Clarifying what is a true allergy, what is an intolerance, and what can safely be re-evaluated.",
      },
      {
        title: "Asthma that still interrupts daily life",
        text: "Reviewing control, triggers, inhaler technique and whether the current plan fits.",
      },
      {
        title: "Hives and swelling",
        text: "Understanding patterns, and when further investigation is and is not helpful.",
      },
    ],
    approach: [
      "History first: symptoms, timing, exposures and what has already helped",
      "Allergy testing where the result would change the plan",
      "Breathing tests when asthma is suspected or being monitored",
      "A written plan, including what to do if symptoms flare",
      "Discussion of allergen immunotherapy where appropriate [[aaaaiShots]]",
    ],
    discuss: [
      "Which of my symptoms are likely allergic, and which may not be?",
      "Is testing useful for me, and what would the results change?",
      "Is my asthma as well controlled as it could be?",
      "What are the options if medicines are not enough?",
    ],
    scope:
      "This page is general education, not personal medical advice. Services, testing and eligibility must be confirmed with the practice. Trouble breathing, throat swelling or feeling faint after an exposure is an emergency: call your local emergency number.",
    sources: ["medlineAllergy", "nhlbiAsthma", "aaaaiShots"],
    related: ["/care/new-patient-evaluation", "/care/ilit-immunotherapy", "/conditions/mcas"],
  },
  {
    to: "/conditions/autoimmune-immune-dysregulation",
    name: "Autoimmune & immune dysregulation",
    short: "When the immune system is over-reactive, under-reactive, or both, and symptoms overlap.",
    title: "Autoimmune conditions and immune dysregulation",
    lead: "The immune system can be too active, not active enough, or misdirected. When several of these overlap, it helps to have someone look at the whole pattern alongside your other specialists.",
    metaTitle: "Autoimmune Conditions and Immune Dysregulation: Overview",
    metaDescription:
      "How autoimmune disease and immune dysregulation overlap, why diagnosis can take time, and how an allergist/immunologist works alongside other specialists.",
    overview: [
      "In autoimmune disease, the immune system mistakenly attacks healthy cells and tissues. There are more than 80 recognised autoimmune diseases, and many share symptoms such as fatigue, joint pain and rashes, which is one reason they can take time to identify. [[medlineAutoimmune]]",
      "Immune dysregulation is a broader term. It includes immune responses that are overactive, as in allergy and autoimmunity, and responses that are weaker than expected, as in immune deficiency. [[medlineImmune]]",
      "Researchers believe that genes and environmental exposures both play a part in who develops autoimmune disease, although the details are still being worked out. [[niehsAutoimmune]]",
    ],
    concernsTitle: "Where an immunology perspective can add to your care",
    concerns: [
      {
        title: "Allergic symptoms alongside autoimmune disease",
        text: "Sorting out which symptoms relate to which condition, and how treatments interact.",
      },
      {
        title: "Frequent or unusual infections",
        text: "Considering whether immune function should be assessed, including in people taking immune-suppressing medicines.",
      },
      {
        title: "Results that do not fit neatly",
        text: "Putting antibody results and inflammatory markers in clinical context rather than reading them in isolation.",
      },
    ],
    approach: [
      "Review of your history, existing diagnoses and current treatments",
      "Attention to family history and how symptoms have changed over time",
      "Targeted testing, interpreted with the clinical picture",
      "Collaboration with rheumatology and your other treating clinicians, who usually lead management of autoimmune disease",
    ],
    discuss: [
      "Could more than one condition explain my symptoms?",
      "Which specialist should lead each part of my care?",
      "Do my medicines affect my infection risk or vaccine planning?",
      "What changes would mean I should be seen sooner?",
    ],
    scope:
      "This page is general education. Many autoimmune conditions are diagnosed and managed primarily by rheumatologists or other organ specialists. What the practice evaluates and manages, and for whom, must be confirmed with the practice.",
    sources: ["medlineAutoimmune", "medlineImmune", "niehsAutoimmune"],
    related: ["/conditions/sjogrens-disease", "/care/new-patient-evaluation", "/approach"],
  },
  {
    to: "/conditions/chronic-inflammation-fatigue",
    name: "Chronic inflammation & fatigue",
    short: "Persistent tiredness and brain fog deserve a thoughtful medical look, not a quick label.",
    title: "Chronic inflammation, fatigue and brain fog",
    lead: "Fatigue that does not lift with rest is one of the most common and least visible parts of living with an immune condition. It also has many possible causes, which is why it is worth looking at carefully.",
    metaTitle: "Chronic Inflammation, Fatigue and Brain Fog: Overview",
    metaDescription:
      "Why fatigue and brain fog are common in immune conditions, what else can cause them, and how to prepare for a useful conversation with your clinician.",
    overview: [
      "Fatigue is a lasting sense of tiredness or lack of energy that is different from ordinary sleepiness. It can be linked to medical conditions such as anemia, thyroid disease, sleep disorders, infections and autoimmune disease, as well as to medicines, mood and life circumstances. [[medlineFatigue]]",
      "Fatigue is one of the symptoms most often reported by people with Sjögren’s disease and other autoimmune conditions, and many also describe difficulty with concentration and memory, often called brain fog. [[sjfSymptoms]]",
      "Because the causes are so varied, a careful evaluation looks for treatable contributors before attributing fatigue to any single condition.",
    ],
    concernsTitle: "What a thoughtful evaluation considers",
    concerns: [
      {
        title: "Contributors that can be treated",
        text: "Sleep, anemia, thyroid function, medicines, pain and mood are routinely considered because they are common and often addressable.",
      },
      {
        title: "The pattern over time",
        text: "When fatigue started, what it follows, and what a good and a difficult day look like.",
      },
      {
        title: "Everyday foundations",
        text: "Sleep, movement and nutrition are discussed as supports for overall health. They are not presented as treatments for an underlying disease.",
      },
    ],
    approach: [
      "Listening to how fatigue affects your daily life",
      "Reviewing medicines and existing conditions",
      "Checking for common medical contributors",
      "Agreeing realistic next steps, and involving other clinicians where needed",
    ],
    discuss: [
      "What could be contributing to my fatigue besides my known diagnosis?",
      "Are any of my medicines likely to play a part?",
      "Which tests, if any, would be useful?",
      "What is a realistic goal for the next few months?",
    ],
    scope:
      "This page is general education. Fatigue has many causes and this information cannot identify yours. Please speak with a clinician who knows your history, and confirm with the practice whether your concern is within its current scope.",
    sources: ["medlineFatigue", "sjfSymptoms", "medlineAutoimmune"],
    related: ["/resources/articles/fatigue-and-brain-fog", "/care/new-patient-evaluation", "/resources/immune-confident-workbook"],
  },
];
