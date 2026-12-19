import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/medical-disclaimer")({
  head: () =>
    seo({
      title: "Medical Disclaimer",
      description:
        "The information on this website is general education. It is not medical advice, does not diagnose, and is not a substitute for individual medical care.",
      path: "/medical-disclaimer",
    }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <LegalPage
      crumbs={[{ label: "Medical disclaimer" }]}
      title="Medical disclaimer"
      lead="This website is not a substitute for individual medical care."
      sections={[
        {
          heading: "General education, not medical advice",
          body: (
            <p>
              The content of this website is provided for general educational purposes. It does not take account of your individual
              circumstances and is not medical advice, diagnosis or treatment. Always seek the advice of a qualified clinician about
              your own health, and do not delay seeking care because of something you have read here.
            </p>
          ),
        },
        {
          heading: "This website does not diagnose",
          body: (
            <p>
              Descriptions of symptoms and conditions are there to help you understand and discuss them. Many symptoms have several
              possible causes. Nothing on this website can tell you whether you have Sjögren’s disease or any other condition.
            </p>
          ),
        },
        {
          heading: "Emergencies",
          body: <p>If you think you may have a medical emergency, call your local emergency services immediately. Do not use this website or its forms to seek urgent help.</p>,
        },
        {
          heading: "No physician-patient relationship",
          body: (
            <p>
              Using this website, its workbook or its forms does not create a physician-patient relationship with any clinician.
            </p>
          ),
        },
        {
          heading: "Care is shared between clinicians",
          body: (
            <p>
              Conditions such as Sjögren’s disease are usually diagnosed and managed by rheumatologists, with eye care, dental and
              other specialists involved according to symptoms. Information here about allergy and immunology care is not a
              suggestion that it replaces those clinicians.
            </p>
          ),
        },
        {
          heading: "Treatments, tests and products",
          body: (
            <ul>
              <li>Mention of a treatment, including immunotherapy, is not a recommendation that it is right for you, and results are never guaranteed.</li>
              <li>The Blueprint Checkup is not a diagnostic service and does not create a physician-patient relationship.</li>
              <li>Lifestyle measures and supplements are not presented as treatments for any disease.</li>
            </ul>
          ),
        },
        {
          heading: "Content review",
          body: (
            <p>
              Educational content is based on the sources linked on each page and awaits clinical review. The editorial review date
              is to be confirmed. See also the <Link to="/terms" className="text-link">terms of use</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
