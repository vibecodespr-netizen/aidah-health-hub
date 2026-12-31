import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Notice } from "@/components/site/parts";
import {
  contactSchema,
  enquirySchema,
  questionSchema,
  reportSchema,
  subscriberSchema,
  EVIDENCE_MAX_BYTES,
  EVIDENCE_TYPES,
} from "@/lib/schemas";
import { checkEvidence, submitToTable, type SubmitResult } from "@/lib/submit";
import { cn } from "@/lib/utils";
import { services } from "@/config/site";

function Field({
  id,
  label,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[0.95rem] font-semibold">
        {label}{" "}
        {required ? (
          <span className="text-coral-deep">*</span>
        ) : (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </Label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
      <label htmlFor="website">Website</label>
      <input
        id="website"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Consent({
  id,
  children,
  checked,
  onChange,
}: {
  id: string;
  children: ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-4 shrink-0 accent-[var(--primary)]"
      />
      <span>{children}</span>
    </label>
  );
}

function Status({ result }: { result: SubmitResult | null }) {
  if (!result) return null;
  if (result.ok) {
    return (
      <div
        className="flex items-start gap-3 rounded-xl border border-primary/25 bg-secondary p-4 text-sm"
        role="status"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="font-semibold">Thank you — it has been received.</p>
          <p className="mt-1 text-muted-foreground">
            We will review it privately. You will only be contacted if you asked to be and it is
            appropriate.
          </p>
        </div>
      </div>
    );
  }
  return (
    <Notice tone="warn" title="It was not sent">
      {result.message}
    </Notice>
  );
}

function firstError(err: { issues: { message: string }[] }): string {
  return err.issues[0]?.message ?? "Please check the form and try again.";
}

function useFormState() {
  const startedAt = useRef(Date.now());
  const [hp, setHp] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const reset = () => {
    startedAt.current = Date.now();
    setHp("");
    setResult(null);
  };
  return { startedAt, hp, setHp, busy, setBusy, result, setResult, reset };
}

const inputCls = "h-12 rounded-xl bg-background";

export function EnquiryForm() {
  const f = useFormState();
  const [consent, setConsent] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    f.setResult(null);
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get("name") ?? ""),
      organisation: String(fd.get("organisation") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      proposed_date: String(fd.get("proposed_date") ?? ""),
      location: String(fd.get("location") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: consent ? "on" : "",
    };
    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) {
      f.setResult({ ok: false, message: firstError(parsed.error) });
      return;
    }
    f.setBusy(true);
    const res = await submitToTable("enquiries", parsed.data, {
      honeypot: f.hp,
      startedAt: f.startedAt.current,
    });
    f.setBusy(false);
    f.setResult(res);
    if (res.ok) {
      (e.target as HTMLFormElement).reset();
      setConsent(false);
      f.reset();
    }
  }
  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      <Honeypot value={f.hp} onChange={f.setHp} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enq-name" label="Your name" required>
          <Input
            id="enq-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={inputCls}
          />
        </Field>
        <Field id="enq-org" label="Organisation" required>
          <Input
            id="enq-org"
            name="organisation"
            required
            maxLength={150}
            autoComplete="organization"
            className={inputCls}
          />
        </Field>
        <Field id="enq-email" label="Email address" required>
          <Input
            id="enq-email"
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            className={inputCls}
          />
        </Field>
        <Field id="enq-phone" label="Phone number">
          <Input
            id="enq-phone"
            name="phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            className={inputCls}
          />
        </Field>
        <Field id="enq-service" label="Service required" required>
          <select
            id="enq-service"
            name="service"
            required
            defaultValue=""
            className={cn(inputCls, "w-full border border-input px-3 text-base")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field id="enq-date" label="Proposed date">
          <Input id="enq-date" name="proposed_date" type="date" className={inputCls} />
        </Field>
        <Field id="enq-location" label="Location">
          <Input
            id="enq-location"
            name="location"
            maxLength={150}
            className={inputCls}
            placeholder="City / venue / online"
          />
        </Field>
        <Field id="enq-budget" label="Estimated budget">
          <Input
            id="enq-budget"
            name="budget"
            maxLength={100}
            className={inputCls}
            placeholder="Optional"
          />
        </Field>
      </div>
      <Field id="enq-message" label="Tell us about the work" required>
        <Textarea
          id="enq-message"
          name="message"
          required
          maxLength={2000}
          rows={6}
          className="rounded-xl bg-background"
          placeholder="What do you need, who is the audience, and what would a good outcome look like?"
        />
      </Field>
      <Consent id="enq-consent" checked={consent} onChange={setConsent}>
        I agree that Aidah Munzatsi may use these details to respond to this enquiry. This
        information is handled privately and is not medical advice.
      </Consent>
      <Status result={f.result} />
      <Button type="submit" size="lg" disabled={f.busy}>
        {f.busy ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </Button>
    </form>
  );
}

export function ContactForm() {
  const f = useFormState();
  const [consent, setConsent] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    f.setResult(null);
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: consent ? "on" : "",
    });
    if (!parsed.success) {
      f.setResult({ ok: false, message: firstError(parsed.error) });
      return;
    }
    f.setBusy(true);
    const res = await submitToTable("contact_messages", parsed.data, {
      honeypot: f.hp,
      startedAt: f.startedAt.current,
    });
    f.setBusy(false);
    f.setResult(res);
    if (res.ok) {
      (e.target as HTMLFormElement).reset();
      setConsent(false);
      f.reset();
    }
  }
  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      <Honeypot value={f.hp} onChange={f.setHp} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="ct-name" label="Your name" required>
          <Input
            id="ct-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={inputCls}
          />
        </Field>
        <Field id="ct-email" label="Email address" required>
          <Input
            id="ct-email"
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            className={inputCls}
          />
        </Field>
      </div>
      <Field id="ct-subject" label="Subject" required>
        <Input id="ct-subject" name="subject" required maxLength={150} className={inputCls} />
      </Field>
      <Field id="ct-message" label="Message" required>
        <Textarea
          id="ct-message"
          name="message"
          required
          maxLength={2000}
          rows={6}
          className="rounded-xl bg-background"
        />
      </Field>
      <Consent id="ct-consent" checked={consent} onChange={setConsent}>
        I agree that these details may be used to respond to this message. Please do not include
        personal medical details.
      </Consent>
      <Status result={f.result} />
      <Button type="submit" size="lg" disabled={f.busy}>
        {f.busy ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}

export function QuestionForm() {
  const f = useFormState();
  const [consent, setConsent] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    f.setResult(null);
    const fd = new FormData(e.currentTarget);
    const parsed = questionSchema.safeParse({
      topic: String(fd.get("topic") ?? ""),
      question: String(fd.get("question") ?? ""),
      email: String(fd.get("email") ?? ""),
      consent: consent ? "on" : "",
    });
    if (!parsed.success) {
      f.setResult({ ok: false, message: firstError(parsed.error) });
      return;
    }
    f.setBusy(true);
    const res = await submitToTable("questions", parsed.data, {
      honeypot: f.hp,
      startedAt: f.startedAt.current,
    });
    f.setBusy(false);
    f.setResult(res);
    if (res.ok) {
      (e.target as HTMLFormElement).reset();
      setConsent(false);
      f.reset();
    }
  }
  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      <Honeypot value={f.hp} onChange={f.setHp} />
      <Field id="q-topic" label="Topic" required>
        <select
          id="q-topic"
          name="topic"
          required
          defaultValue=""
          className={cn(inputCls, "w-full border border-input px-3 text-base")}
        >
          <option value="" disabled>
            Choose a topic
          </option>
          {[
            "Sexual and Reproductive Health",
            "Menstrual Health",
            "HIV Prevention and Awareness",
            "Contraception",
            "Maternal and Child Health",
            "Mental Health",
            "Nutrition and Wellness",
            "Non-communicable Diseases",
            "Other",
          ].map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field
        id="q-question"
        label="Your question"
        required
        hint="Do not include personal medical details or names. You can ask anonymously."
      >
        <Textarea
          id="q-question"
          name="question"
          required
          maxLength={1500}
          rows={6}
          className="rounded-xl bg-background"
          placeholder="What would you like Aidah to explain?"
        />
      </Field>
      <Field
        id="q-email"
        label="Email address"
        hint="Only if you want a reply when a relevant resource is published. Never required."
      >
        <Input
          id="q-email"
          name="email"
          type="email"
          maxLength={255}
          autoComplete="email"
          className={inputCls}
        />
      </Field>
      <Consent id="q-consent" checked={consent} onChange={setConsent}>
        I understand this is not a medical consultation, my question will be reviewed privately, and
        it may be used (anonymously) to shape future educational content.
      </Consent>
      <Status result={f.result} />
      <Button type="submit" size="lg" disabled={f.busy}>
        {f.busy ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Send question"
        )}
      </Button>
    </form>
  );
}

export function ReportForm() {
  const f = useFormState();
  const [consent, setConsent] = useState(false);
  const [fileErr, setFileErr] = useState<string | null>(null);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    f.setResult(null);
    setFileErr(null);
    const fd = new FormData(e.currentTarget);
    const evidence = fd.get("evidence");
    const file = evidence instanceof File && evidence.size > 0 ? evidence : null;
    if (file) {
      const err = checkEvidence(file);
      if (err) {
        setFileErr(err);
        return;
      }
    }
    const parsed = reportSchema.safeParse({
      platform: String(fd.get("platform") ?? ""),
      account: String(fd.get("account") ?? ""),
      description: String(fd.get("description") ?? ""),
      reporter_name: String(fd.get("reporter_name") ?? ""),
      reporter_contact: String(fd.get("reporter_contact") ?? ""),
      consent: consent ? "on" : "",
    });
    if (!parsed.success) {
      f.setResult({ ok: false, message: firstError(parsed.error) });
      return;
    }
    f.setBusy(true);
    const res = await submitToTable("scam_reports", parsed.data, {
      honeypot: f.hp,
      startedAt: f.startedAt.current,
      evidence: file,
    });
    f.setBusy(false);
    f.setResult(res);
    if (res.ok) {
      (e.target as HTMLFormElement).reset();
      setConsent(false);
      f.reset();
    }
  }
  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      <Honeypot value={f.hp} onChange={f.setHp} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="rp-platform" label="Platform" required>
          <select
            id="rp-platform"
            name="platform"
            required
            defaultValue=""
            className={cn(inputCls, "w-full border border-input px-3 text-base")}
          >
            <option value="" disabled>
              Select platform
            </option>
            {[
              "Facebook",
              "Instagram",
              "TikTok",
              "YouTube",
              "X (Twitter)",
              "WhatsApp",
              "Website",
              "Other",
            ].map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>
        <Field id="rp-account" label="Suspicious account name or link" required>
          <Input
            id="rp-account"
            name="account"
            required
            maxLength={300}
            className={inputCls}
            placeholder="@name or https://..."
          />
        </Field>
      </div>
      <Field
        id="rp-desc"
        label="What happened?"
        required
        hint="Describe the concern in your own words. Do not include passwords or financial details."
      >
        <Textarea
          id="rp-desc"
          name="description"
          required
          maxLength={2000}
          rows={6}
          className="rounded-xl bg-background"
        />
      </Field>
      <Field
        id="rp-evidence"
        label="Screenshot or evidence"
        hint={`JPG, PNG, WebP or PDF, up to ${EVIDENCE_MAX_BYTES / (1024 * 1024)} MB.`}
      >
        <Input
          id="rp-evidence"
          name="evidence"
          type="file"
          accept={EVIDENCE_TYPES.join(",")}
          className="h-auto rounded-xl bg-background py-2.5"
        />
      </Field>
      {fileErr ? <p className="text-sm font-medium text-destructive">{fileErr}</p> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="rp-rname" label="Your name">
          <Input
            id="rp-rname"
            name="reporter_name"
            maxLength={100}
            autoComplete="name"
            className={inputCls}
          />
        </Field>
        <Field id="rp-rcontact" label="Your contact (email or phone)">
          <Input id="rp-rcontact" name="reporter_contact" maxLength={255} className={inputCls} />
        </Field>
      </div>
      <Consent id="rp-consent" checked={consent} onChange={setConsent}>
        I understand this report will be reviewed privately by a person. No account will be labelled
        as fraudulent automatically, and this form is not for emergencies.
      </Consent>
      <Status result={f.result} />
      <Button type="submit" size="lg" disabled={f.busy}>
        {f.busy ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Send report"
        )}
      </Button>
    </form>
  );
}

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const f = useFormState();
  const [consent, setConsent] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    f.setResult(null);
    const fd = new FormData(e.currentTarget);
    const parsed = subscriberSchema.safeParse({
      email: String(fd.get("email") ?? ""),
      consent: consent ? "on" : "",
    });
    if (!parsed.success) {
      f.setResult({ ok: false, message: firstError(parsed.error) });
      return;
    }
    f.setBusy(true);
    const res = await submitToTable("newsletter_subscribers", parsed.data, {
      honeypot: f.hp,
      startedAt: f.startedAt.current,
    });
    f.setBusy(false);
    f.setResult(res);
    if (res.ok) {
      (e.target as HTMLFormElement).reset();
      setConsent(false);
      f.reset();
    }
  }
  return (
    <form onSubmit={onSubmit} className={cn("relative space-y-4", !compact && "max-w-xl")}>
      <Honeypot value={f.hp} onChange={f.setHp} />
      <div className={cn("flex flex-col gap-3", !compact && "sm:flex-row")}>
        <div className="flex-1">
          <Label htmlFor="nl-email" className="sr-only">
            Email address
          </Label>
          <Input
            id="nl-email"
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            placeholder="you@example.com"
            className={inputCls}
          />
        </div>
        <Button type="submit" size="lg" disabled={f.busy} className="shrink-0">
          {f.busy ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Joining…
            </>
          ) : (
            "Subscribe"
          )}
        </Button>
      </div>
      <Consent id="nl-consent" checked={consent} onChange={setConsent}>
        I agree to receive occasional health education updates by email. You can unsubscribe at any
        time by replying to any message.
      </Consent>
      <Status result={f.result} />
    </form>
  );
}
