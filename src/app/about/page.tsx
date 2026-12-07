import type { Metadata } from "next";
import { Award, Sprout, UserRound } from "lucide-react";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "The person, quiet nature-grounded temperament, and training behind each online session.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="His Story & Grounding"
        title="A gentle presence, rooted in stillness and care."
        description={`Meet ${SITE_CONFIG.practitionerName} — his background, training, and the unhurried, nature-loving spirit he brings into every conversation.`}
        aside={<BotanicalOrnament variant="sprig" className="hidden h-16 w-28 lg:block" />}
      />

      <section className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Surface tone="sand" className="p-7 sm:p-9">
            <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border border-dashed border-moss/30 bg-mist-bright/85 p-6 text-center">
              <UserRound className="mb-3 h-10 w-10 text-moss" aria-hidden="true" />
              <p className="font-serif text-lg text-moss">
                Portrait Frame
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
              Walking gently beside you
            </h2>
            <p className="text-base leading-relaxed text-canopy/90">
              [PLACEHOLDER: Personal story — his journey into{" "}
              {SITE_CONFIG.serviceType}, his quiet love for nature, and how
              serene, unhurried presence shapes the way he holds space.]
            </p>
            <p className="text-base leading-relaxed text-canopy/90">
              Every session takes place online in a quiet, private setting—where
              there is no pressure to rush, perform, or fit a checklist. Conversations
              unfold with warmth, honesty, and deep respect for your own rhythm.
            </p>
          </Surface>

          <div className="grid gap-5 sm:grid-cols-2">
            <Surface tone="mist" className="space-y-2.5 p-6">
              <div className="flex items-center gap-2 text-moss">
                <Award className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-serif text-lg">Training & Background</h3>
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
            Would you like to share a first conversation?
          </h2>
          <p className="text-sm leading-relaxed text-mist/88">
            Send a brief note with times that suit your week—no lengthy
            questionnaires or medical history requested upfront.
          </p>
        </div>
        <ButtonLink href="/request-session" variant="dawn" size="lg">
          Request a session
        </ButtonLink>
      </Surface>
    </div>
  );
}
