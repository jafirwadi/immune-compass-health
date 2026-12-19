import type { Faq } from "./services";

export type FaqGroup = { title: string; id: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "About Sjögren’s disease",
    id: "sjogrens",
    items: [
      {
        q: "Is Sjögren’s curable?",
        a: "There is currently no cure for Sjögren’s disease. Treatment focuses on relieving symptoms and preventing complications, and it is tailored to each person and to the parts of the body affected. [[niamsDx]]",
      },
      {
        q: "Can symptoms occur without dry eyes or dry mouth?",
        a: "Dry eyes and dry mouth are the most recognised symptoms, but Sjögren’s is a systemic condition and symptoms vary from person to person. Fatigue, joint and muscle pain, and dryness elsewhere can be prominent, and not every symptom is present at the same time. Only a clinician who has assessed you can say what your symptoms mean. [[sjfSymptoms]] [[sjfDx]]",
      },
      {
        q: "Is there one definitive test?",
        a: "No. There is no single test for Sjögren’s disease. Clinicians combine your history and examination with a series of tests, which may include blood tests, eye tests, salivary gland tests and sometimes a biopsy. [[niamsDx]] [[sjfDx]]",
      },
      {
        q: "Who typically diagnoses and manages it?",
        a: "Rheumatologists have primary responsibility for diagnosing and managing Sjögren’s. Eye care clinicians, dentists or oral medicine specialists and others are involved according to your symptoms. An allergist/immunologist may contribute where allergy or immune questions overlap. [[sjfDx]] [[acr]]",
      },
      {
        q: "Can labs be normal?",
        a: "Blood tests are one part of the picture. Antibodies associated with Sjögren’s are not found in everyone who has the condition, and they can also be found in people who do not have it. This is why results are interpreted alongside symptoms, examination and other tests rather than on their own. [[sjfDx]] [[niamsDx]]",
      },
    ],
  },
  {
    title: "Care and eligibility",
    id: "care",
    items: [
      {
        q: "Does the practice accept insurance?",
        a: "Insurance, out-of-network and payment arrangements need to be confirmed directly with the practice. This website does not publish or assume them.",
      },
      {
        q: "Can I book from my state?",
        a: "Eligibility depends on where you live and on current licensing and telehealth rules. It must be confirmed by the practice before any appointment is arranged.",
      },
      {
        q: "Do I need a referral?",
        a: "Please confirm with the practice. Referral and primary care requirements can change, so they are not stated here.",
      },
      {
        q: "Does sending an enquiry book an appointment?",
        a: "No. An enquiry is a request for information about next steps. It does not create a booking or a physician-patient relationship.",
      },
    ],
  },
  {
    title: "Resources",
    id: "resources",
    items: [
      {
        q: "Is the Blueprint Checkup diagnostic?",
        a: "No. It is not a diagnostic service and does not create a physician-patient relationship. It cannot diagnose Sjögren’s disease or any other condition, and it does not replace evaluation by your own clinician.",
      },
      {
        q: "Do I send my completed workbook to the practice?",
        a: "No. The workbook is for your own private use. Keep your copy, and bring it to an appointment if you find it helpful.",
      },
      {
        q: "Is the information on this website medical advice?",
        a: "No. It is general education and cannot take account of your individual circumstances. Please speak with a qualified clinician about your own health.",
      },
    ],
  },
];

export const homeFaqs: Faq[] = [
  faqGroups[0]!.items[2]!,
  faqGroups[0]!.items[3]!,
  faqGroups[1]!.items[1]!,
  faqGroups[1]!.items[3]!,
];
