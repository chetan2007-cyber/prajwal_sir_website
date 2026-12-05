"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/FormField";
import { loginSchema } from "@/lib/validations";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const googleEnabled = process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = loginSchema.safeParse({ email, password });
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
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        error?: string;
        redirectTo?: string;
      };
      if (!res.ok) {
        setServerError(json.error ?? "Invalid email or password.");
        return;
      }
      router.push(json.redirectTo ?? "/dashboard");
      router.refresh();
    } catch {
      setServerError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      eyebrow="Welcome Back"
      title="Log in"
      subtitle="Access your session requests, update your profile, or manage your data."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError ? (
          <div
            role="alert"
            className="rounded-xl border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            {serverError}
          </div>
        ) : null}

        <TextField
          id="login-email"
          type="email"
          label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
          required
        />

        <TextField
          id="login-password"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
          required
        />

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-moss underline underline-offset-4"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? "Signing in..." : "Log in"}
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
          New here?{" "}
          <Link
            href="/signup"
            className="font-semibold text-moss underline underline-offset-4"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
