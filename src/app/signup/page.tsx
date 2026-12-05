"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { CheckboxField, TextField } from "@/components/ui/FormField";
import { signupSchema } from "@/lib/validations";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const googleEnabled = process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setStatusMessage("");

    const parsed = signupSchema.safeParse({
      fullName,
      email,
      password,
      isAdultConfirmed,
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
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        setStatusMessage(
          json.error ?? "Unable to create account right now."
        );
        return;
      }
      setStatusMessage(
        json.message ??
          "Please check your inbox for a verification link to activate your account."
      );
    } catch {
      setStatusMessage("Network error while creating account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      eyebrow="Private Account"
      title="Create an account"
      subtitle="Only your name and email are needed—we never collect medical history at sign-up."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {statusMessage ? (
          <div
            role="status"
            className="rounded-xl border border-moss/25 bg-sand/60 px-4 py-3 text-sm text-canopy"
          >
            {statusMessage}
          </div>
        ) : null}

        <TextField
          id="signup-name"
          label="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          autoComplete="name"
          required
        />

        <TextField
          id="signup-email"
          type="email"
          label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
          required
        />

        <TextField
          id="signup-password"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          hint="Minimum 8 characters."
          autoComplete="new-password"
          required
        />

        <div className="space-y-3 border-t border-moss/12 pt-3">
          <CheckboxField
            id="signup-adult"
            checked={isAdultConfirmed}
            onChange={(e) => setIsAdultConfirmed(e.target.checked)}
            error={errors.isAdultConfirmed}
            label="I confirm that I am 18 years of age or older."
          />
          <CheckboxField
            id="signup-consent"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            error={errors.consentAccepted}
            label={
              <>
                I agree to the{" "}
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
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? "Creating account..." : "Create account"}
        </Button>

        {googleEnabled ? (
          <a
            href="/api/auth/google"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-moss/25 bg-sand/80 px-7 py-3.5 text-base font-medium tracking-wide text-canopy transition-colors duration-300 ease-out hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
          >
            Continue with Google
          </a>
        ) : null}

        <p className="pt-2 text-center text-sm text-canopy/80">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-moss underline underline-offset-4"
          >
            Log in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
