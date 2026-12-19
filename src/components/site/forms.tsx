import { useId, type ReactNode } from "react";
import { ShieldAlert } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";
import { btn } from "./blocks";

export const inputClass =
  "block w-full rounded-xl border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive";

/** Label, hint and error wired to one control. `children` receives the ids to spread onto it. */
export function Field({
  label,
  hint,
  error,
  optional,
  children,
  className,
}: {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode;
  className?: string | undefined;
}) {
  const id = useId();
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-medium text-foreground">
        {label} {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Consent({
  checked,
  onChange,
  error,
  children,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string | undefined;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 shrink-0 rounded border-input accent-[var(--color-primary)]"
        />
        <label htmlFor={id} className="text-[0.95rem] text-foreground/90">
          {children}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The no-health-information warning shown on every form. */
export function NoHealthInfoNotice({ className }: { className?: string | undefined }) {
  return (
    <div role="note" className={cn("flex gap-3.5 rounded-2xl border border-clay/40 bg-sand/60 p-5", className)}>
      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
      <div className="text-[0.95rem]">
        <p className="font-medium text-foreground">Please do not include any health information.</p>
        <p className="mt-1 text-foreground/80">
          This form is not secure. Leave out symptoms, diagnoses, medications, medical history, records and anything urgent.
        </p>
      </div>
    </div>
  );
}

// TODO(owner): replace the placeholder with the real patient portal URL.
export function CareNotes({ className }: { className?: string | undefined }) {
  return (
    <ul className={cn("space-y-3 text-[0.95rem] text-foreground/85", className)}>
      <li className="rounded-2xl bg-secondary p-5">
        <strong className="font-medium text-foreground">For medical emergencies, call local emergency services.</strong> Do not use
        this website for urgent concerns.
      </li>
      <li className="rounded-2xl border border-border p-5">
        <strong className="font-medium text-foreground">For existing patients, use your secure patient portal.</strong>{" "}
        <span className="text-muted-foreground">The portal link will be added here once the practice confirms it.</span>
      </li>
    </ul>
  );
}

/** Confirmation modal. Every form ends here, and it always says that nothing was sent or stored. */
export function ConceptDialog({
  open,
  onOpenChange,
  title,
  children,
  actions,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-border bg-card p-7 sm:max-w-lg sm:p-9">
        <DialogHeader className="items-start text-left">
          <span className="mb-3 flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
            <LogoMark className="size-8" />
          </span>
          <DialogTitle className="font-serif text-2xl font-medium sm:text-3xl">{title}</DialogTitle>
          <DialogDescription className="pt-1 text-base text-foreground/85">
            This is a website concept; no information has been sent or stored.
          </DialogDescription>
        </DialogHeader>
        {children ? <div className="space-y-3 text-[0.95rem] text-muted-foreground">{children}</div> : null}
        <DialogFooter className="mt-2 flex-col gap-3 sm:flex-row sm:justify-start sm:space-x-0">
          {actions}
          <button type="button" onClick={() => onOpenChange(false)} className={btn.outline}>
            Close
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
