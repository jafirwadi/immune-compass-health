/** Authoritative patient-education sources. Cite inline in copy with [[key]]. */
export const sources = {
  niams: {
    short: "NIAMS",
    org: "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
    title: "Sjögren’s Disease: Overview, Symptoms and Causes",
    url: "https://www.niams.nih.gov/health-topics/sjogrens-disease",
  },
  niamsDx: {
    short: "NIAMS",
    org: "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
    title: "Sjögren’s Disease: Diagnosis, Treatment, and Steps to Take",
    url: "https://www.niams.nih.gov/health-topics/sjogrens-disease/diagnosis-treatment-and-steps-to-take",
  },
  nidcr: {
    short: "NIDCR",
    org: "National Institute of Dental and Craniofacial Research",
    title: "Sjögren’s Disease",
    url: "https://www.nidcr.nih.gov/health-info/sjogrens-disease",
  },
  sjfDx: {
    short: "Sjögren’s Foundation",
    org: "Sjögren’s Foundation",
    title: "Diagnosis",
    url: "https://sjogrens.org/understanding-sjogrens/diagnosis",
  },
  sjfSymptoms: {
    short: "Sjögren’s Foundation",
    org: "Sjögren’s Foundation",
    title: "Sjögren’s Disease Signs and Symptoms",
    url: "https://sjogrens.org/understanding-sjogrens/sjogrens-disease-signs-and-symptoms",
  },
  sjfFaq: {
    short: "Sjögren’s Foundation",
    org: "Sjögren’s Foundation",
    title: "Frequently Asked Questions",
    url: "https://sjogrens.org/understanding-sjogrens/frequently-asked-questions",
  },
  acr: {
    short: "ACR",
    org: "American College of Rheumatology",
    title: "Sjögren’s Disease",
    url: "https://rheumatology.org/patients/sjogrens-disease",
  },
  medline: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Sjögren’s Disease",
    url: "https://medlineplus.gov/sjogrensdisease.html",
  },
  aaaaiMcas: {
    short: "AAAAI",
    org: "American Academy of Allergy, Asthma & Immunology",
    title: "Mast Cell Activation Syndrome (MCAS)",
    url: "https://www.aaaai.org/conditions-treatments/related-conditions/mcas",
  },
  aaaaiShots: {
    short: "AAAAI",
    org: "American Academy of Allergy, Asthma & Immunology",
    title: "Allergy Shots (Immunotherapy)",
    url: "https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/allergy-shots-(immunotherapy)",
  },
  nhlbiAsthma: {
    short: "NHLBI",
    org: "National Heart, Lung, and Blood Institute",
    title: "Asthma",
    url: "https://www.nhlbi.nih.gov/health/asthma",
  },
  medlineAllergy: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Allergy",
    url: "https://medlineplus.gov/allergy.html",
  },
  medlineAutoimmune: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Autoimmune Diseases",
    url: "https://medlineplus.gov/autoimmunediseases.html",
  },
  medlineImmune: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Immune System and Disorders",
    url: "https://medlineplus.gov/immunesystemanddisorders.html",
  },
  niehsAutoimmune: {
    short: "NIEHS",
    org: "National Institute of Environmental Health Sciences",
    title: "Autoimmune Diseases",
    url: "https://www.niehs.nih.gov/health/topics/conditions/autoimmune",
  },
  medlineFatigue: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Fatigue",
    url: "https://medlineplus.gov/fatigue.html",
  },
  medlineTalk: {
    short: "MedlinePlus",
    org: "MedlinePlus, U.S. National Library of Medicine",
    title: "Talking With Your Doctor",
    url: "https://medlineplus.gov/talkingwithyourdoctor.html",
  },
  niaPrepare: {
    short: "NIA",
    org: "National Institute on Aging",
    title: "How to Prepare for a Doctor’s Appointment",
    url: "https://www.nia.nih.gov/health/medical-care-and-appointments/how-prepare-doctors-appointment",
  },
  pubmedIlit: {
    short: "PubMed",
    org: "U.S. National Library of Medicine",
    title: "Published reviews of intralymphatic immunotherapy",
    url: "https://pubmed.ncbi.nlm.nih.gov/?term=intralymphatic+immunotherapy+systematic+review",
  },
} as const;

export type SourceKey = keyof typeof sources;
