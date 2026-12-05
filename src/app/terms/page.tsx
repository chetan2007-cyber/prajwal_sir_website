import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms covering online-only sessions, 18+ eligibility, and non-emergency boundaries.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Practice Terms"
        title="Terms of Service"
        description="Clear, plain expectations for using this website and requesting online sessions."
        aside={
          <Badge tone="sand" className="text-xs font-semibold">
            DRAFT — NEEDS LEGAL REVIEW
          </Badge>
        }
      />

      <Surface tone="bright" className="space-y-7 p-7 text-sm leading-relaxed text-canopy/90 sm:p-10 sm:text-base">
        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            1. Online-Only Scope & No Guarantees
          </h2>
          <p>
            {SITE_CONFIG.practitionerName} provides {SITE_CONFIG.serviceType} via
            online video sessions only. Requesting a session does not establish a
            practitioner-client relationship until a session is confirmed. No
            outcomes or cures are promised or implied.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            2. Not an Emergency Service
          </h2>
          <p>
            {SITE_CONFIG.helpline.note} Call Tele-MANAS at{" "}
            {SITE_CONFIG.helpline.number} (or{" "}
            {SITE_CONFIG.helpline.alternateNumber}) for free 24/7 support in
            India.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">3. Eligibility (18+)</h2>
          <p>
            By creating an account or submitting a session request, you confirm
            that you are at least {SITE_CONFIG.minimumAge} years old.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl text-moss">
            4. Fees & Scheduling Changes
          </h2>
          <p>
            Session length: {SITE_CONFIG.sessionLength}. Fees:{" "}
            {SITE_CONFIG.sessionFees}. [PLACEHOLDER: Rescheduling & cancellation
            notice window, e.g., 24 hours in advance].
          </p>
        </section>
      </Surface>
    </div>
  );
}
