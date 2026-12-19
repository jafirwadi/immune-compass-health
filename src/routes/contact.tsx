import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowLink, btn, Container, PageHero } from "@/components/site/blocks";
import { CareNotes, ConceptDialog, Consent, Field, inputClass, NoHealthInfoNotice } from "@/components/site/forms";
import { contactReasons, contactSchema, fieldErrors } from "@/lib/enquiry";
import { seo } from "@/lib/seo";

// TODO(owner): no phone, email or address is shown because none has been verified. Add real
// contact details here and in the footer before launch.

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact",
      description:
        "Send a general, non-clinical question to Immune Compass Health. Please do not include health information. For emergencies, call local emergency services.",
      path: "/contact",
    }),
  component: ContactPage,
});

const blank = { name: "", email: "", reason: "", note: "", consent: false };

function ContactPage() {
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    setOpen(true);
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Get in touch"
        lead="For general questions about the practice and its resources. To ask about becoming a patient, use the request form instead."
      />
      <Container className="grid gap-12 pb-20 pt-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <form noValidate onSubmit={submit} aria-label="General enquiry" className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <h2 className="text-2xl sm:text-3xl">Send a general enquiry</h2>
          <NoHealthInfoNotice />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" error={errors["name"]}>
              {(p) => <input {...p} type="text" autoComplete="name" className={inputClass} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />}
            </Field>
            <Field label="Email" error={errors["email"]}>
              {(p) => <input {...p} type="email" autoComplete="email" className={inputClass} value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />}
            </Field>
          </div>
          <Field label="Reason" error={errors["reason"]}>
            {(p) => (
              <select {...p} className={inputClass} value={values.reason} onChange={(e) => setValues({ ...values, reason: e.target.value })}>
                <option value="">Choose a reason</option>
                {contactReasons.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Short note" error={errors["note"]} hint={`Non-clinical only. ${values.note.length}/300 characters.`}>
            {(p) => <textarea {...p} rows={4} maxLength={300} className={inputClass} value={values.note} onChange={(e) => setValues({ ...values, note: e.target.value })} />}
          </Field>
          <Consent checked={values.consent} onChange={(consent) => setValues({ ...values, consent })} error={errors["consent"]}>
            I confirm my note contains no health information, and I understand this form does not create a physician-patient
            relationship.
          </Consent>
          <button type="submit" className={btn.primary}>
            Send enquiry
          </button>
        </form>

        <aside className="space-y-6">
          <CareNotes />
          <div className="rounded-2xl border border-border p-6">
            <h2 className="text-xl">Looking for something else?</h2>
            <ul className="mt-4 space-y-3">
              <li><ArrowLink to="/request-care">Ask about becoming a patient</ArrowLink></li>
              <li><ArrowLink to="/referring-clinicians">Refer a patient</ArrowLink></li>
              <li><ArrowLink to="/faq">Read common questions</ArrowLink></li>
            </ul>
          </div>
          <p className="text-[0.95rem] text-muted-foreground">
            Practice phone, email and address details will be published here once they have been confirmed.
          </p>
        </aside>
      </Container>

      <ConceptDialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) setValues(blank);
        }}
        title="Your message has been prepared"
        actions={
          <Link to="/resources" className={btn.primary}>
            Browse resources
          </Link>
        }
      >
        <p>When this site is connected to the practice, general enquiries would be answered by the practice team.</p>
      </ConceptDialog>
    </>
  );
}
