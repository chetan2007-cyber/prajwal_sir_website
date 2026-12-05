import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "DPDP-aligned privacy notice emphasizing data minimization, consent, and account deletion.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Privacy & Data Protection"
        title="Privacy Policy"
        description="Drafted with India's Digital Personal Data Protection (DPDP) Act principles in mind: clear purpose, minimum data, explicit consent, and straightforward deletion."
        aside={
          <Badge tone="gold" className="text-xs font-semibold">
            DRAFT — NEEDS LEGAL REVIEW
          </Badge>
        }
      />

      <Surface tone="bright" className="space-y-8 p-7 text-sm leading-relaxed text-canopy/90 sm:p-10 sm:text-base">
        <div className="rounded-xl border border-moss/25 bg-gold/25 p-4 text-sm text-canopy">
          <strong className="text-moss">Legal review notice:</strong> This
          privacy policy is a structured DPDP-aligned draft provided for
          transparency during development and{" "}
          <strong>needs legal review</strong> by qualified counsel before
          accepting live patient or client data.
        </div>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            1. Data Fiduciary & Contact
          </h2>
          <p>
            Practice / Practitioner: {SITE_CONFIG.practitionerName} (Registration:{" "}
            {SITE_CONFIG.registrationNo}). Contact for privacy requests:{" "}
            {SITE_CONFIG.email}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            2. Minimum Personal Data Collected
          </h2>
          <p>
            We collect only the personal data strictly necessary to create your
            account and respond to your session or contact request: your name,
            email address, preferred language, preferred scheduling window, and a
            brief introductory topic note.{" "}
            <strong>
              We do not collect medical history, diagnoses, or clinical records
              at sign-up.
            </strong>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            3. Purpose & Explicit Consent
          </h2>
          <p>
            Your data is processed solely to authenticate your account, manage
            your session requests, and communicate with you regarding scheduling.
            Processing occurs on the basis of your explicit, affirmative consent
            at sign-up or submission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            4. Age Eligibility (18+)
          </h2>
          <p>
            This service is intended exclusively for adults aged{" "}
            {SITE_CONFIG.minimumAge} and above unless a formal guardian consent
            process is explicitly implemented.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            5. Access, Correction & Account Deletion
          </h2>
          <p>
            Signed-in users can view their requests, update profile details, and
            permanently delete their account and associated request records from
            the User Dashboard. Database Row Level Security (RLS) restricts
            access so only you (and the verified practitioner administrator for
            scheduling review) can view your entries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            6. Retention & Grievance Redressal
          </h2>
          <p>
            Personal data is retained only as long as your account remains active
            or as required by applicable professional/legal obligations. For
            corrections or grievances, write to {SITE_CONFIG.email}.
          </p>
        </section>
      </Surface>
    </div>
  );
}
