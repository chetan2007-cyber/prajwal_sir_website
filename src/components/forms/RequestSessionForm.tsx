"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxField, TextAreaField, TextField } from "@/components/ui/FormField";
import { Surface } from "@/components/ui/Surface";
import { sessionRequestSchema } from "@/lib/validations";

interface RequestSessionFormProps {
  defaultName?: string;
  defaultEmail?: string;
}

export function RequestSessionForm({
  defaultName = "",
  defaultEmail = "",
}: RequestSessionFormProps) {
  const [fullName, setFullName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [preferredLanguage, setPreferredLanguage] = useState("English");
  const [preferredWindow, setPreferredWindow] = useState("");
  const [briefTopic, setBriefTopic] = useState("");
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [nonEmergencyAcknowledged, setNonEmergencyAcknowledged] =
    useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = sessionRequestSchema.safeParse({
      fullName,
      email,
      preferredLanguage,
      preferredWindow,
      briefTopic,
      isAdultConfirmed,
      consentAccepted,
      nonEmergencyAcknowledged,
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
      const res = await fetch("/api/session-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        requestId?: string;
      };
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setServerError(
          json.error ?? "Unable to submit right now. Please try again shortly."
        );
        return;
      }
      setSubmittedId(json.requestId ?? "received");
    } catch {
      setServerError("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <Surface tone="sand" className="space-y-4 p-8">
        <div className="flex items-center gap-2.5 text-moss">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <h2 className="font-serif text-2xl">Your request has been received</h2>
        </div>
        <p className="text-sm leading-relaxed text-canopy/90">
          Thank you, {fullName}. Reference:{" "}
          <code className="rounded bg-mist px-2 py-0.5 text-xs">{submittedId}</code>.
          We will review your preferred window and reply to{" "}
          <strong>{email}</strong>.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-moss underline underline-offset-4"
          >
            View my dashboard
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedId(null);
              setBriefTopic("");
            }}
            className="text-sm text-canopy/80 underline underline-offset-4"
          >
            Submit another request
          </button>
        </div>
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
            id="req-fullName"
            label="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            autoComplete="name"
            required
          />
          <TextField
            id="req-email"
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="req-language"
            label="Preferred language"
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value)}
            error={errors.preferredLanguage}
            placeholder="e.g., English, Hindi, Kannada"
            required
          />
          <TextField
            id="req-window"
            label="Preferred days & time window"
            value={preferredWindow}
            onChange={(e) => setPreferredWindow(e.target.value)}
            error={errors.preferredWindow}
            placeholder="e.g., Weekday mornings (IST)"
            required
          />
        </div>

        <TextAreaField
          id="req-topic"
          label="Brief note on what brings you here"
          value={briefTopic}
          onChange={(e) => setBriefTopic(e.target.value)}
          error={errors.briefTopic}
          hint="Please share a short overview only. Do not include detailed medical history or urgent crisis information here."
          required
        />

        <div className="space-y-3 border-t border-moss/12 pt-4">
          <CheckboxField
            id="req-adult"
            checked={isAdultConfirmed}
            onChange={(e) => setIsAdultConfirmed(e.target.checked)}
            error={errors.isAdultConfirmed}
            label="I confirm that I am 18 years of age or older."
          />
          <CheckboxField
            id="req-consent"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            error={errors.consentAccepted}
            label={
              <>
                I consent to the processing of this minimal request data in
                accordance with the{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-moss underline underline-offset-4"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms"
                  className="font-medium text-moss underline underline-offset-4"
                >
                  Terms
                </Link>
                .
              </>
            }
          />
          <CheckboxField
            id="req-emergency"
            checked={nonEmergencyAcknowledged}
            onChange={(e) => setNonEmergencyAcknowledged(e.target.checked)}
            error={errors.nonEmergencyAcknowledged}
            label="I understand this practice is not an emergency service (for urgent help in India, call Tele-MANAS at 14416)."
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Sending request..." : "Send session request"}
        </Button>
      </form>
    </Surface>
  );
}
