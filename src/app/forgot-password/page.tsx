"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/FormField";
import { forgotPasswordSchema } from "@/lib/validations";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatusMessage("");

    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setError(json.error ?? "Unable to send reset link right now.");
        return;
      }
      setStatusMessage(
        json.message ??
          "If an account exists for that email, a password reset link has been sent."
      );
    } catch {
      setError("Network error while requesting password reset.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      eyebrow="Account Recovery"
      title="Forgot password"
      subtitle="Enter your email address and we will send a quiet link to choose a new password."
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
          id="forgot-email"
          type="email"
          label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          autoComplete="email"
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? "Sending link..." : "Send reset link"}
        </Button>

        <p className="pt-2 text-center text-sm text-canopy/80">
          Remembered it?{" "}
          <Link
            href="/login"
            className="font-semibold text-moss underline underline-offset-4"
          >
            Back to log in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
