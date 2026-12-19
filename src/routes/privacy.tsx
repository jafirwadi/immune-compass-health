import { createFileRoute, Link } from "@tanstack/react-router";

import { ExternalLink } from "@/components/site/blocks";
import { LegalPage } from "@/components/site/LegalPage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy",
      description:
        "A draft privacy notice for the Immune Compass Health website concept: what its forms do, what visit statistics are counted, and what must be reviewed before launch.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      crumbs={[{ label: "Privacy" }]}
      title="Privacy"
      lead="How this website concept handles information today, and what will need to be decided before it becomes a live practice website."
      sections={[
        {
          heading: "Forms on this website",
          body: (
            <>
              <p>
                The request, contact and workbook forms are not connected to any system. What you type stays in your browser and
                is cleared when you close the confirmation or leave the page. Nothing is transmitted to the practice or stored.
              </p>
              <p>
                Even so, please do not enter health information in any form on this website. The forms are not a secure way to
                share medical details.
              </p>
            </>
          ),
        },
        {
          heading: "Visit statistics",
          body: (
            <>
              <p>
                This site uses Lovable’s visitor analytics. It uses no cookies, stores nothing on your device, doesn’t keep IP
                addresses and doesn’t identify visitors. Lovable collects this data for us.{" "}
                <ExternalLink href="https://lovable.dev/privacy">Lovable’s privacy policy</ExternalLink> explains how it handles it.
              </p>
              <p>It records:</p>
              <ul>
                <li>the pages visited and where visitors came from</li>
                <li>country, browser, operating system and device type</li>
                <li>how long visitors stay and how fast pages load</li>
                <li>errors, and which buttons and links are clicked</li>
              </ul>
              <p>
                We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We
                count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no
                cookies and doesn’t identify you.
              </p>
              <p>Detailed data is kept for 90 days and daily summaries for a year.</p>
            </>
          ),
        },
        {
          heading: "Cookies",
          body: (
            <p>
              Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version
              of the site. It holds no information about you and expires within 7 days.
            </p>
          ),
        },
        {
          heading: "Fonts and links to other websites",
          body: (
            <>
              <p>
                The typefaces on this site are loaded from Google Fonts, so your browser requests font files from Google’s servers
                when a page loads. Google’s own privacy policy describes how it handles those requests.
              </p>
              <p>
                Educational pages link to external sources such as NIH institutes and patient organisations. Those websites have
                their own privacy practices.
              </p>
            </>
          ),
        },
        {
          heading: "Before this becomes a live website",
          body: (
            <>
              <p>The practice and its advisers will need to decide and document, among other things:</p>
              <ul>
                <li>who is responsible for personal information and how to contact them</li>
                <li>which secure systems receive enquiries and patient information</li>
                <li>how health information is protected, and which laws and standards apply</li>
                <li>how long information is kept, and how people can ask to see, correct or delete it</li>
              </ul>
              <p>No statement about regulatory compliance is made on this website until that work has been done.</p>
            </>
          ),
        },
        {
          heading: "Questions",
          body: (
            <p>
              You can send a general, non-clinical question through the <Link to="/contact" className="text-link">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
