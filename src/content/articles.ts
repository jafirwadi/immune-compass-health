import type { To } from "@/lib/paths";
import type { SourceKey } from "./sources";

export const topics = [
  { id: "sjogrens", label: "Sjögren’s" },
  { id: "symptoms", label: "Symptoms" },
  { id: "testing", label: "Testing & diagnosis" },
  { id: "preparing", label: "Appointment prep" },
  { id: "immune-health", label: "Immune health" },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export type Article = {
  to: To;
  title: string;
  summary: string;
  metaDescription: string;
  topics: TopicId[];
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  takeaways: string[];
  sources: SourceKey[];
  next: { label: string; to: To };
};

// TODO(owner): replace with a real date once the articles have been clinically reviewed.
export const REVIEW_DATE = "Editorial review date to be confirmed";

export const articles: Article[] = [
  {
    to: "/resources/articles/sjogrens-symptoms-beyond-dryness",
    title: "Sjögren’s symptoms beyond dryness",
    summary: "Dry eyes and dry mouth are the best-known signs, but Sjögren’s can be felt throughout the body.",
    metaDescription:
      "Sjögren’s disease can cause more than dry eyes and dry mouth. A sourced overview of fatigue, joint pain and other systemic symptoms, and why they vary.",
    topics: ["sjogrens", "symptoms"],
    intro:
      "Sjögren’s disease is often introduced as a condition of dry eyes and dry mouth. That is accurate, but incomplete. It is a systemic autoimmune condition, and for many people the less visible symptoms have the greater effect on daily life.",
    sections: [
      {
        heading: "The symptoms most people know",
        paragraphs: [
          "In Sjögren’s disease, the immune system attacks the glands that make moisture, particularly tears and saliva. Dry eyes may feel gritty or burning. A dry mouth can make it harder to chew, swallow or speak, and raises the risk of tooth decay and oral infections. [[niams]] [[nidcr]]",
        ],
      },
      {
        heading: "Symptoms elsewhere in the body",
        paragraphs: [
          "Sjögren’s can also affect other parts of the body, including the joints, skin, lungs, kidneys and nerves. [[niams]] The Sjögren’s Foundation describes a wide range of possible symptoms, including:",
        ],
        list: [
          "Fatigue that is not relieved by rest",
          "Joint and muscle pain",
          "Dry skin, and dryness of the nose and vagina",
          "A persistent dry cough",
          "Numbness or tingling in the hands and feet (peripheral neuropathy)",
          "Difficulty with concentration and memory, often called brain fog",
        ],
      },
      {
        heading: "Why symptoms vary so much",
        paragraphs: [
          "No two people experience Sjögren’s in quite the same way. Symptoms are not all present at once, they can come and go, and they overlap with other conditions and with medication side effects. This is part of why the condition can be difficult to recognise. [[sjfDx]] [[sjfSymptoms]]",
          "Every symptom on this page also has other possible causes. Reading a list cannot tell you whether you have Sjögren’s; it can help you describe what you are experiencing more completely.",
        ],
      },
      {
        heading: "Making symptoms easier to discuss",
        paragraphs: [
          "Because symptoms can involve several parts of the body, they are often raised with different clinicians at different times. Keeping a private record of what you notice, when it began and what affects it can help your clinician see the whole pattern.",
        ],
      },
    ],
    takeaways: [
      "Sjögren’s is a systemic condition, not only a dryness condition.",
      "Symptoms vary between people and over time.",
      "The same symptoms have many other causes, so assessment by a clinician matters.",
    ],
    sources: ["niams", "nidcr", "sjfSymptoms", "sjfDx"],
    next: { label: "Read the full Sjögren’s guide", to: "/conditions/sjogrens-disease" },
  },
  {
    to: "/resources/articles/understanding-sjogrens-testing",
    title: "Understanding Sjögren’s testing",
    summary: "Why diagnosis rests on several pieces of evidence, and what each kind of test contributes.",
    metaDescription:
      "There is no single test for Sjögren’s disease. Learn how history, examination, blood tests, eye tests, salivary tests and biopsy fit together.",
    topics: ["sjogrens", "testing"],
    intro:
      "People are often surprised to learn that there is no single test for Sjögren’s disease. Diagnosis is a clinical judgement that draws on your history, an examination and several kinds of test. [[niamsDx]] [[sjfDx]]",
    sections: [
      {
        heading: "It starts with your history",
        paragraphs: [
          "A clinician will ask about your symptoms, including dryness of the eyes and mouth: when it started, how often you notice it and how it affects you. They will also ask about your wider health and the medicines you take, because some medicines can cause or worsen dryness. [[niamsDx]]",
        ],
      },
      {
        heading: "What each type of test adds",
        list: [
          "Blood tests look for antibodies that are often present in Sjögren’s and other autoimmune conditions, such as SS-A (Ro) and SS-B (La).",
          "Eye tests measure tear production and check the surface of the eye for dryness-related changes.",
          "Salivary tests measure how much saliva is produced; ultrasound can show changes in the salivary glands.",
          "A biopsy of the small salivary glands, usually from the inner lower lip, is sometimes used to look for a characteristic pattern of inflammation.",
        ],
      },
      {
        heading: "Why blood tests alone are not enough",
        paragraphs: [
          "Antibody results help, but they cannot make the diagnosis by themselves. These antibodies may be present in healthy people and in people with other conditions. [[niamsDx]] Equally, not everyone with Sjögren’s has them: the Sjögren’s Foundation notes that SS-A is found in about 70 percent of patients and SS-B in about 40 percent. [[sjfDx]]",
          "In other words, a positive result does not confirm Sjögren’s and a negative result does not exclude it. Results are weighed together with everything else.",
        ],
      },
      {
        heading: "Who is involved",
        paragraphs: [
          "Rheumatologists have primary responsibility for diagnosing and managing Sjögren’s. An eye doctor, dentist or oral medicine specialist may carry out some of the tests. [[sjfDx]] [[niamsDx]] Other clinicians may be involved depending on your symptoms.",
        ],
      },
    ],
    takeaways: [
      "No single test confirms or rules out Sjögren’s.",
      "Diagnosis combines history, examination and several tests.",
      "Ask what each test is for and how the result will be used.",
    ],
    sources: ["niamsDx", "sjfDx", "acr", "medline"],
    next: { label: "See who is involved in Sjögren’s care", to: "/conditions/sjogrens-disease" },
  },
  {
    to: "/resources/articles/fatigue-and-brain-fog",
    title: "Fatigue and brain fog",
    summary: "Common, real and hard to measure. How to think about them and how to raise them with your clinician.",
    metaDescription:
      "Fatigue and brain fog are common in immune conditions but have many causes. A sourced guide to what they are and how to discuss them with a clinician.",
    topics: ["symptoms", "immune-health"],
    intro:
      "Fatigue and brain fog are among the most frequently described symptoms in autoimmune and inflammatory conditions. They are also difficult to measure, which can make them feel hard to explain.",
    sections: [
      {
        heading: "What fatigue is, and is not",
        paragraphs: [
          "Fatigue is a feeling of weariness, tiredness or lack of energy. It is different from drowsiness, and it does not always improve with sleep. [[medlineFatigue]]",
          "Brain fog is not a medical diagnosis. People use it to describe trouble concentrating, finding words or remembering things. The Sjögren’s Foundation lists difficulty with concentration and memory among the symptoms people with Sjögren’s report. [[sjfSymptoms]]",
        ],
      },
      {
        heading: "Many possible contributors",
        paragraphs: ["Fatigue can be linked to a wide range of causes, and more than one may be present: [[medlineFatigue]]"],
        list: [
          "Medical conditions such as anemia, thyroid disease, infections and autoimmune disease",
          "Sleep problems, including sleep apnea and insomnia",
          "Some medicines",
          "Depression, anxiety and prolonged stress",
          "Pain, and the effort of living with a long-term condition",
        ],
      },
      {
        heading: "Raising it at an appointment",
        paragraphs: [
          "Fatigue is easier to assess when it is described concretely. It can help to note when it started, what a typical day looks like, what you have had to stop doing, and whether anything reliably makes it better or worse. Keep these notes for yourself and bring them with you.",
          "Fatigue that has lasted for several weeks without an obvious reason is worth discussing with a clinician. [[medlineFatigue]]",
        ],
      },
      {
        heading: "Everyday foundations",
        paragraphs: [
          "Sleep, regular movement and balanced nutrition support general health and are reasonable topics to discuss with your clinician. They are not treatments for an underlying autoimmune disease, and no supplement or product should be assumed to treat one.",
        ],
      },
    ],
    takeaways: [
      "Fatigue is common in immune conditions and is taken seriously in good care.",
      "It often has more than one contributor, some of which are treatable.",
      "Concrete examples help your clinician understand its effect on you.",
    ],
    sources: ["medlineFatigue", "sjfSymptoms"],
    next: { label: "Read about chronic inflammation and fatigue", to: "/conditions/chronic-inflammation-fatigue" },
  },
  {
    to: "/resources/articles/preparing-for-an-immunology-visit",
    title: "Preparing for an immunology visit",
    summary: "A short, practical way to organise your history and questions before an appointment.",
    metaDescription:
      "How to prepare for an allergy or immunology appointment: organising your timeline, medicines, records and questions so the visit is as useful as possible.",
    topics: ["preparing"],
    intro:
      "Appointments are more useful when the important information is easy to find. A little preparation helps you say what matters most and helps your clinician see the pattern.",
    sections: [
      {
        heading: "Write down what you want from the visit",
        paragraphs: [
          "Health agencies recommend making a list of your concerns and putting the most important first, in case there is not time for everything. [[niaPrepare]] [[medlineTalk]]",
        ],
      },
      {
        heading: "Build a simple timeline",
        paragraphs: [
          "Complex immune symptoms often develop over years. A one-page timeline is usually more helpful than a long narrative. Useful things to include:",
        ],
        list: [
          "When each main symptom began and how it has changed",
          "What seems to make symptoms better or worse",
          "Diagnoses you have been given, and by whom",
          "Treatments tried and how you responded",
          "Relevant family history, such as autoimmune or allergic conditions",
          "Major life events or changes, such as pregnancy, menopause, infections or moves",
        ],
      },
      {
        heading: "Bring the practical details",
        list: [
          "A current list of medicines, including over-the-counter products and supplements [[niaPrepare]]",
          "Copies or a summary of relevant results, shared through the secure route your clinic gives you",
          "Names of your other clinicians",
          "Someone to accompany you, if that would help",
        ],
      },
      {
        heading: "Questions worth asking",
        list: [
          "What do you think could be going on, and what else is possible?",
          "What is each test for, and what will we do with the result?",
          "Who should lead each part of my care?",
          "What should prompt me to get in touch sooner?",
        ],
      },
      {
        heading: "Keep your notes private",
        paragraphs: [
          "Your notes are for you and your clinician. Please do not send health information through this website’s forms.",
        ],
      },
    ],
    takeaways: [
      "Lead with your most important concern.",
      "A one-page timeline is more useful than a long history.",
      "Bring your medicines list and your questions.",
    ],
    sources: ["niaPrepare", "medlineTalk"],
    next: { label: "Get the free workbook", to: "/resources/immune-confident-workbook" },
  },
  {
    to: "/resources/articles/immune-health-and-the-bigger-picture",
    title: "Immune health and the bigger picture",
    summary: "Family history, life stages and environment are part of the context clinicians consider.",
    metaDescription:
      "How family history, life stages and environment form part of the context for immune conditions, and why your own account of your symptoms matters.",
    topics: ["immune-health"],
    intro:
      "Test results matter, but they are read in context. Your family history, the stage of life you are in, your environment and your own account of your symptoms all help a clinician interpret what they find.",
    sections: [
      {
        heading: "Family history and genetics",
        paragraphs: [
          "Autoimmune diseases tend to run in families. [[medlineAutoimmune]] Sharing what you know about relatives’ health gives your clinician useful background. It does not determine what will happen to you.",
        ],
      },
      {
        heading: "Life stages",
        paragraphs: [
          "Sjögren’s disease is much more common in women than in men and is most often diagnosed in midlife. [[niams]] Its symptoms can resemble those of menopause, which is one reason it can be overlooked. [[sjfDx]] Telling your clinician about changes around pregnancy, perimenopause or other transitions helps them put symptoms in context.",
        ],
      },
      {
        heading: "Environment",
        paragraphs: [
          "Researchers think environmental exposures interact with genes in the development of autoimmune disease, and this is an active area of study. [[niehsAutoimmune]] For allergic conditions, exposures such as pollen, dust mites and animal dander are well-established triggers of symptoms. [[medlineAllergy]]",
        ],
      },
      {
        heading: "Your own observations",
        paragraphs: [
          "You are the only person who has seen every day of your condition. A clear account of when symptoms started, what worsens them and what helps is one of the most valuable things you can bring to an appointment.",
          "Context informs clinical judgement. It does not replace examination or testing, and it cannot diagnose a condition.",
        ],
      },
    ],
    takeaways: [
      "Results are interpreted alongside history, life stage and environment.",
      "Your own timeline is valuable clinical information.",
      "Context guides evaluation; it does not replace it.",
    ],
    sources: ["medlineAutoimmune", "niams", "sjfDx", "niehsAutoimmune", "medlineAllergy"],
    next: { label: "See how we approach care", to: "/approach" },
  },
];
