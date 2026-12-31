"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/contact.schema";
import { SITE_PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

const INITIAL_VALUES: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  topic: "Internship Opportunity",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormData>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactFormData;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setSubmittedData(null);
      return;
    }
    setErrors({});
    setSubmittedData(parsed.data);
  }

  async function copyDraft() {
    if (!submittedData) return;
    const text = [
      `To: ${SITE_PROFILE.name}`,
      `From: ${submittedData.name} <${submittedData.email}>`,
      `Topic: ${submittedData.topic}`,
      `Subject: ${submittedData.subject}`,
      "",
      submittedData.message,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref =
    submittedData && SITE_PROFILE.email
      ? `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
          `[${submittedData.topic}] ${submittedData.subject}`
        )}&body=${encodeURIComponent(
          `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
        )}`
      : null;

  return (
    <div className="rounded-[8px] border border-line bg-surface p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-[13px] font-medium text-ink"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your name"
              className={cn(
                "h-11 w-full rounded-[4px] border bg-canvas px-3 text-[15px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
                errors.name ? "border-danger" : "border-line-strong"
              )}
            />
            {errors.name ? (
              <p id="contact-name-error" role="alert" className="mt-1.5 text-[12px] text-danger">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-[13px] font-medium text-ink"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@example.com"
              className={cn(
                "h-11 w-full rounded-[4px] border bg-canvas px-3 text-[15px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
                errors.email ? "border-danger" : "border-line-strong"
              )}
            />
            {errors.email ? (
              <p id="contact-email-error" role="alert" className="mt-1.5 text-[12px] text-danger">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-topic"
              className="mb-1.5 block text-[13px] font-medium text-ink"
            >
              Topic
            </label>
            <select
              id="contact-topic"
              value={values.topic}
              onChange={(e) =>
                updateField("topic", e.target.value as ContactFormData["topic"])
              }
              className="h-11 w-full rounded-[4px] border border-line-strong bg-canvas px-3 text-[15px] text-ink focus:border-accent focus:outline-none"
            >
              <option value="Internship Opportunity">Internship Opportunity</option>
              <option value="Research Collaboration">Research Collaboration</option>
              <option value="Project Inquiry">Project Inquiry</option>
              <option value="General Message">General Message</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-[13px] font-medium text-ink"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={values.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              placeholder="Brief subject line"
              className={cn(
                "h-11 w-full rounded-[4px] border bg-canvas px-3 text-[15px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
                errors.subject ? "border-danger" : "border-line-strong"
              )}
            />
            {errors.subject ? (
              <p id="contact-subject-error" role="alert" className="mt-1.5 text-[12px] text-danger">
                {errors.subject}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-[13px] font-medium text-ink"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Share context about the role, research question, or project..."
            className={cn(
              "w-full rounded-[4px] border bg-canvas p-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
              errors.message ? "border-danger" : "border-line-strong"
            )}
          />
          {errors.message ? (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-[12px] text-danger">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-[12px] text-ink-muted">
            Validates client-side and prepares a clean message draft. Connect an email endpoint or Resend key to send directly.
          </p>
          <button
            type="submit"
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[4px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-accent-hover"
          >
            <Send className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            Prepare message
          </button>
        </div>
      </form>

      {submittedData ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-[6px] border border-accent/40 bg-accent-soft p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-2">
              <h3 className="font-heading text-xl text-ink">
                Message draft validated
              </h3>
              <p className="text-[14px] leading-relaxed text-ink-secondary">
                No email service is connected yet on this static deployment, so this message was not sent automatically. Copy the draft below{mailtoHref ? " or open it in your email client" : ""}.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={copyDraft}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[4px] border border-line-strong bg-surface px-3 text-[13px] font-medium text-ink hover:border-accent hover:text-accent"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copied ? "Copied to clipboard" : "Copy message draft"}
                </button>
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[13px] font-medium text-accent-ink hover:bg-accent-hover"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in email app
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
