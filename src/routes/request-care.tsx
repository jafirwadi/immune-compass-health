import { useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { btn, Container, PageHero } from "@/components/site/blocks";
import { CareNotes, ConceptDialog, Field, inputClass, NoHealthInfoNotice } from "@/components/site/forms";
import {
  contactStepSchema,
  detailsStepSchema,
  enquiryReasons,
  fieldErrors,
  reasonStepSchema,
  requestCareSchema,
  type RequestCareValues,
} from "@/lib/enquiry";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/request-care")({
  head: () =>
    seo({
      title: "Request Next Steps",
      description:
        "Send a short, non-clinical enquiry about care at Immune Compass Health. Four quick steps, no health information, and no booking is made.",
      path: "/request-care",
    }),
  component: RequestCarePage,
});

const stepNames = ["Reason", "Your details", "Contact preference", "Review"];
const blank = { reason: "", firstName: "", lastName: "", email: "", phone: "", region: "", contactMethod: "", note: "" };

function RequestCarePage() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const set = (key: keyof typeof blank) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  function go(next: number) {
    setErrors({});
    setStep(next);
    window.requestAnimationFrame(() => heading.current?.focus());
  }

  function validateStep(): Record<string, string> {
    if (step === 0) {
      const r = reasonStepSchema.safeParse(values);
      return r.success ? {} : fieldErrors(r.error);
    }
    if (step === 1) {
      const r = detailsStepSchema.safeParse(values);
      return r.success ? {} : fieldErrors(r.error);
    }
    const r = contactStepSchema.safeParse(values);
    const found = r.success ? {} : fieldErrors(r.error);
    // A phone number is only needed when phone is the chosen contact method.
    const whole = requestCareSchema.safeParse(values as RequestCareValues);
    if (!whole.success) {
      const all = fieldErrors(whole.error);
      if (all["phone"] && !found["contactMethod"]) found["contactMethod"] = all["phone"];
    }
    return found;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 3) {
      const found = validateStep();
      if (Object.keys(found).length > 0) {
        setErrors(found);
        return;
      }
      go(step + 1);
      return;
    }
    const whole = requestCareSchema.safeParse(values as RequestCareValues);
    if (!whole.success) {
      setErrors(fieldErrors(whole.error));
      return;
    }
    setDone(true);
  }

  function closeDialog(open: boolean) {
    setDone(open);
    if (!open) {
      setValues(blank);
      go(0);
    }
  }

  const reasonLabel = enquiryReasons.find((r) => r.value === values.reason)?.label ?? "";
  const review: [string, string][] = [
    ["Reason", reasonLabel],
    ["Name", `${values.firstName} ${values.lastName}`.trim()],
    ["Email", values.email],
    ["Phone", values.phone || "Not provided"],
    ["State or region", values.region],
    ["Preferred contact", values.contactMethod === "phone" ? "Phone" : "Email"],
    ["Note", values.note || "None"],
  ];

  return (
    <>
      <PageHero
        tone="sand"
        crumbs={[{ label: "Request next steps" }]}
        title="Request next steps"
        lead="A short, non-clinical enquiry. It does not book an appointment, and it should not contain any health information."
      />

      <Container className="grid gap-12 pb-20 pt-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <form noValidate onSubmit={onSubmit} aria-label="Request next steps" className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <div aria-hidden="true" className="flex gap-2">
            {stepNames.map((n, i) => (
              <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-border"}`} />
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground" role="status">
            Step {step + 1} of 4: {stepNames[step]}
          </p>

          <h2 ref={heading} tabIndex={-1} className="mt-3 text-2xl outline-hidden sm:text-3xl">
            {step === 0 && "What best describes the reason for your enquiry?"}
            {step === 1 && "How can the practice reach you?"}
            {step === 2 && "How would you like to be contacted?"}
            {step === 3 && "Check your enquiry"}
          </h2>

          <div className="mt-7 space-y-5">
            {step === 0 ? (
              <fieldset aria-describedby={errors["reason"] ? "reason-error" : undefined}>
                <legend className="sr-only">Reason for enquiry</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {enquiryReasons.map((r) => (
                    <label
                      key={r.value}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border px-4 py-3.5 transition-colors hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring"
                    >
                      <input
                        type="radio"
                        name="reason"
                        value={r.value}
                        checked={values.reason === r.value}
                        onChange={() => set("reason")(r.value)}
                        className="size-4 accent-[var(--color-primary)]"
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
                {errors["reason"] ? (
                  <p id="reason-error" role="alert" className="mt-3 text-sm font-medium text-destructive">{errors["reason"]}</p>
                ) : null}
                <p className="mt-4 text-sm text-muted-foreground">Choose the closest option. You do not need to explain further.</p>
              </fieldset>
            ) : null}

            {step === 1 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="First name" error={errors["firstName"]}>
                    {(p) => <input {...p} type="text" autoComplete="given-name" className={inputClass} value={values.firstName} onChange={(e) => set("firstName")(e.target.value)} />}
                  </Field>
                  <Field label="Last name" error={errors["lastName"]}>
                    {(p) => <input {...p} type="text" autoComplete="family-name" className={inputClass} value={values.lastName} onChange={(e) => set("lastName")(e.target.value)} />}
                  </Field>
                </div>
                <Field label="Email" error={errors["email"]}>
                  {(p) => <input {...p} type="email" autoComplete="email" className={inputClass} value={values.email} onChange={(e) => set("email")(e.target.value)} />}
                </Field>
                <Field label="Phone" optional error={errors["phone"]}>
                  {(p) => <input {...p} type="tel" autoComplete="tel" className={inputClass} value={values.phone} onChange={(e) => set("phone")(e.target.value)} />}
                </Field>
                <Field label="State or region" error={errors["region"]} hint="Eligibility for your location will be confirmed by the practice.">
                  {(p) => <input {...p} type="text" autoComplete="address-level1" className={inputClass} value={values.region} onChange={(e) => set("region")(e.target.value)} />}
                </Field>
              </>
            ) : null}

            {step === 2 ? (
              <>
                <fieldset aria-describedby={errors["contactMethod"] ? "method-error" : undefined}>
                  <legend className="mb-2 text-[0.95rem] font-medium">Preferred contact method</legend>
                  <div className="flex flex-wrap gap-3">
                    {(["email", "phone"] as const).map((m) => (
                      <label key={m} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border px-5 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring">
                        <input type="radio" name="contactMethod" value={m} checked={values.contactMethod === m} onChange={() => set("contactMethod")(m)} className="size-4 accent-[var(--color-primary)]" />
                        {m === "email" ? "Email" : "Phone"}
                      </label>
                    ))}
                  </div>
                  {errors["contactMethod"] ? (
                    <p id="method-error" role="alert" className="mt-3 text-sm font-medium text-destructive">{errors["contactMethod"]}</p>
                  ) : null}
                </fieldset>
                <NoHealthInfoNotice />
                <Field label="Brief note" optional error={errors["note"]} hint={`For example, the best time to reach you. ${values.note.length}/300 characters.`}>
                  {(p) => <textarea {...p} rows={3} maxLength={300} className={inputClass} value={values.note} onChange={(e) => set("note")(e.target.value)} />}
                </Field>
              </>
            ) : null}

            {step === 3 ? (
              <>
                <dl className="divide-y divide-border rounded-2xl border border-border">
                  {review.map(([k, v]) => (
                    <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                      <dt className="text-sm text-muted-foreground">{k}</dt>
                      <dd className="break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
                {Object.keys(errors).length > 0 ? (
                  <p role="alert" className="text-sm font-medium text-destructive">Something needs correcting. Go back to check your details.</p>
                ) : null}
                <p className="text-sm text-muted-foreground">
                  Submitting does not book an appointment or create a physician-patient relationship.
                </p>
              </>
            ) : null}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className={btn.outline}>
                Back
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className={btn.primary}>
              {step === 3 ? "Submit enquiry" : "Continue"}
            </button>
          </div>
        </form>

        <aside className="space-y-5">
          <NoHealthInfoNotice />
          <CareNotes />
          <p className="text-[0.95rem] text-muted-foreground">
            Not sure this is the right route?{" "}
            <Link to="/patient-journey" className="text-link">Read the patient journey</Link> or{" "}
            <Link to="/contact" className="text-link">ask a general question</Link>.
          </p>
        </aside>
      </Container>

      <ConceptDialog
        open={done}
        onOpenChange={closeDialog}
        title="Your enquiry has been prepared"
        actions={
          <Link to="/patient-journey" className={btn.primary}>
            What happens next
          </Link>
        }
      >
        <p>No appointment has been booked. When this site is connected to the practice, enquiries like this one would be reviewed and eligibility confirmed before anything is arranged.</p>
      </ConceptDialog>
    </>
  );
}
