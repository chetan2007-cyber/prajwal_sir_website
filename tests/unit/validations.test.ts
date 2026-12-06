import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import {
  contactFormSchema,
  loginSchema,
  profileUpdateSchema,
  sessionRequestSchema,
  sessionStatusUpdateSchema,
  signupSchema,
} from "@/lib/validations";

describe("Validation schemas & security helpers", () => {
  it("accepts a valid session request with 18+ and DPDP consents", () => {
    const res = sessionRequestSchema.safeParse({
      fullName: "Ananya Rao",
      email: "ananya@example.com",
      preferredLanguage: "English",
      preferredWindow: "Weekday evenings IST",
      briefTopic: "Looking for steady support navigating a life transition.",
      isAdultConfirmed: true,
      consentAccepted: true,
      nonEmergencyAcknowledged: true,
    });
    expect(res.success).toBe(true);
  });

  it("rejects session request when 18+ or consent checkboxes are false", () => {
    const res = sessionRequestSchema.safeParse({
      fullName: "Ananya Rao",
      email: "ananya@example.com",
      preferredLanguage: "English",
      preferredWindow: "Weekday evenings",
      briefTopic: "Looking for calm support.",
      isAdultConfirmed: false,
      consentAccepted: true,
      nonEmergencyAcknowledged: true,
    });
    expect(res.success).toBe(false);
  });

  it("rejects sign-up without 18+ confirmation or short password", () => {
    const res = signupSchema.safeParse({
      fullName: "Test User",
      email: "user@example.com",
      password: "123",
      isAdultConfirmed: false,
      consentAccepted: true,
    });
    expect(res.success).toBe(false);
  });

  it("validates login, contact, profile update, and admin status update", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "password123" })
        .success
    ).toBe(true);
    expect(
      contactFormSchema.safeParse({
        fullName: "Rohan",
        email: "rohan@example.com",
        subject: "Question",
        message: "Do you offer morning slots on Tuesday?",
        consentAccepted: true,
      }).success
    ).toBe(true);
    expect(
      profileUpdateSchema.safeParse({
        fullName: "Rohan K",
        preferredLanguage: "Hindi",
      }).success
    ).toBe(true);
    expect(
      sessionStatusUpdateSchema.safeParse({
        status: "scheduled",
        practitionerNote: "Sent Tuesday video link.",
      }).success
    ).toBe(true);
    expect(
      sessionStatusUpdateSchema.safeParse({
        status: "invalid_status",
      }).success
    ).toBe(false);
  });

  it("blocks open-redirect payloads in safe redirect helper", () => {
    expect(getSafeRedirectPath("/dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("/reset-password")).toBe("/reset-password");
    expect(getSafeRedirectPath("https://evil.example.com")).toBe("/dashboard");
    expect(getSafeRedirectPath("//evil.example.com")).toBe("/dashboard");
    expect(getSafeRedirectPath("/\\evil.example.com")).toBe("/dashboard");
    expect(getSafeRedirectPath(null)).toBe("/dashboard");
  });
});
