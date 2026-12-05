"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxField, TextAreaField, TextField } from "@/components/ui/FormField";
import { Surface } from "@/components/ui/Surface";
import { contactFormSchema } from "@/lib/validations";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = contactFormSchema.safeParse({
      fullName,
      email,
      subject,
      message,
      consentAccepted,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setServerError(json.error ?? "Unable to send your message right now.");
        return;
      }
      setSent(true);
    } catch {
      setServerError("Network error while sending message.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <Surface tone="sand" className="space-y-3 p-8">
        <div className="flex items-center gap-2 text-moss">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-serif text-2xl">Message received</h2>
        </div>
        <p className="text-sm text-canopy/88">
          Thank you for writing. We will reply to <strong>{email}</strong> as
          soon as possible.
        </p>
      </Surface>
    );
  }

  return (
    <Surface tone="bright" className="p-7 sm:p-9">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {serverError ? (
          <div
            role="alert"
            className="rounded-xl border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            {serverError}
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="contact-name"
            label="Your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            autoComplete="name"
            required
          />
          <TextField
            id="contact-email"
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
            required
          />
        </div>

        <TextField
          id="contact-subject"
          label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          error={errors.subject}
          required
        />

        <TextAreaField
          id="contact-message"
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={errors.message}
          hint="For session bookings, you may prefer the Request a Session page. Do not send emergency messages here."
          required
        />

        <CheckboxField
          id="contact-consent"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          error={errors.consentAccepted}
          label={
            <>
              I consent to having my message stored solely to reply, per the{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-moss underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </>
          }
        />

        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? "Sending..." : "Send message"}
        </Button>
      </form>
    </Surface>
  );
}
