"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/FormField";
import { resetPasswordSchema } from "@/lib/validations";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setStatusMessage("");

    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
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
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: parsed.data.password }),
      });
      const json = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setStatusMessage(
          json.error ?? "Unable to update password. Please request a fresh reset link."
        );
        return;
      }
      setStatusMessage(
        json.message ?? "Your password has been updated. You can now log in."
      );
    } catch {
      setStatusMessage("Network error while updating password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      eyebrow="Account Recovery"
      title="Choose a new password"
      subtitle="Pick a strong password of at least 8 characters."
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
          id="reset-password"
          type="password"
          label="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
          required
        />

        <TextField
          id="reset-confirm"
          type="password"
          label="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? "Updating..." : "Update password"}
        </Button>

        <p className="pt-2 text-center text-sm text-canopy/80">
          <Link
            href="/login"
            className="font-semibold text-moss underline underline-offset-4"
          >
            Return to log in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
