import type { Metadata } from "next";
import { Award, Sprout, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, training, registration details, and approach to unhurried online care.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="About the Practitioner"
        title="Steady presence, rooted in quiet attentiveness."
        description={`An introduction to ${SITE_CONFIG.practitionerName} — training, registration details, and the calm, nature-informed steadiness behind each online session.`}
      />

      <section className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Surface tone="sand" className="p-7 sm:p-9">
            <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border border-dashed border-moss/30 bg-mist-bright/85 p-6 text-center">
              <UserRound className="mb-3 h-10 w-10 text-moss/75" aria-hidden="true" />
              <p className="font-serif text-lg text-moss">
                Practitioner Portrait
              </p>
              <p className="mt-2 text-xs leading-relaxed text-canopy/75">
                [PLACEHOLDER: Portrait photo — none provided yet. Add an
                authentic photograph here before launch.]
              </p>
            </div>
          </Surface>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <Surface tone="bright" className="space-y-4 p-7 sm:p-9">
            <h2 className="font-serif text-2xl text-moss">
              A quiet way of working together
            </h2>
            <p className="text-base leading-relaxed text-canopy/90">
              [PLACEHOLDER: Practitioner biography — how he works, what drew him
              to {SITE_CONFIG.serviceType}, and how his serene, nature-grounded
              temperament shapes the pace of every conversation.]
            </p>
            <p className="text-base leading-relaxed text-canopy/90">
              Sessions are held online only, offering a calm, private space
              where you do not need to rush or perform. The focus is on honest
              listening, practical clarity, and steady support tailored to your
              lived context.
            </p>
          </Surface>

          <div className="grid gap-5 sm:grid-cols-2">
            <Surface tone="mist" className="space-y-2.5 p-6">
              <div className="flex items-center gap-2 text-moss">
                <Award className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-serif text-lg">Qualifications</h3>
              </div>
              <p className="text-sm leading-relaxed text-canopy/85">
                {SITE_CONFIG.qualifications}
              </p>
            </Surface>

            <Surface tone="sky" className="space-y-2.5 p-6">
              <div className="flex items-center gap-2 text-moss">
                <Sprout className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-serif text-lg">Registration</h3>
              </div>
              <p className="text-sm leading-relaxed text-canopy/85">
                {SITE_CONFIG.registrationNo}
              </p>
            </Surface>
          </div>
        </div>
      </section>

      <OrganicDivider className="my-12" />

      <Surface tone="moss" className="flex flex-col justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
        <div className="max-w-xl space-y-2">
          <h2 className="font-serif text-2xl text-mist">
            Would you like to begin with an initial conversation?
          </h2>
          <p className="text-sm leading-relaxed text-mist/88">
            You can share a brief note and preferred times—no lengthy intake or
            medical records required upfront.
          </p>
        </div>
        <ButtonLink href="/request-session" variant="dawn" size="lg">
          Request a session
        </ButtonLink>
      </Surface>
    </div>
  );
}
