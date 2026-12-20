import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    seo({
      title: "Terms of Use",
      description:
        "Draft terms of use for the Immune Compass Health website concept, covering educational content, forms, external links and what requires legal review.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      crumbs={[{ label: "Terms" }]}
      title="Terms of use"
      lead="A plain-language draft of the terms that apply to using this website concept."
      sections={[
        {
          heading: "About this website",
          body: (
            <p>
              Immune Compass Health is a website concept prepared to present a proposed redesign. It does not represent an operating clinic, and the featured clinician, Dr. Morgan Ellis, is an illustrative profile rather than a real person. Services are described in general terms and may not reflect what is currently
              offered.
            </p>
          ),
        },
        {
          heading: "Educational content only",
          body: (
            <p>
              Everything on this website is general education. It is not medical advice, diagnosis or treatment. Please read the{" "}
              <Link to="/medical-disclaimer" className="text-link">medical disclaimer</Link>.
            </p>
          ),
        },
        {
          heading: "No physician-patient relationship",
          body: (
            <p>
              Reading this website, using its workbook or submitting a form does not create a physician-patient relationship, and
              does not book or confirm an appointment.
            </p>
          ),
        },
        {
          heading: "Forms and enquiries",
          body: (
            <ul>
              <li>Forms on this website are not connected and do not send or store information.</li>
              <li>Do not enter health information, and do not use the forms for urgent matters.</li>
              <li>No goods, services, memberships or tests can be purchased through this website.</li>
            </ul>
          ),
        },
        {
          heading: "Accuracy and external links",
          body: (
            <p>
              Care has been taken to base educational content on authoritative sources, which are linked. Medical knowledge changes,
              content awaits clinical review, and no guarantee is given that it is complete or current. External websites are not
              under our control.
            </p>
          ),
        },
        {
          heading: "Content and images",
          body: (
            <p>
              Text and illustrations were created for this concept. Dr. Morgan Ellis is fictional;
              the stock portrait by{" "}
              <a
                href="https://unsplash.com/photos/man-in-white-dress-shirt-wearing-black-framed-eyeglasses-pTrhfmj2jDA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Usman Yousaf on Unsplash
              </a>{" "}
              is not a photograph of Dr. Ellis and is used under the{" "}
              <a
                href="https://unsplash.com/license"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Unsplash License
              </a>
              . Nature photographs are also from Unsplash.
            </p>
          ),
        },
        {
          heading: "Matters for legal review",
          body: (
            <p>
              Final terms, including the responsible legal entity, limitations of liability, governing law and how changes are
              notified, must be drafted and approved by the practice’s legal counsel before launch.
            </p>
          ),
        },
      ]}
    />
  );
}
