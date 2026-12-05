import type { Metadata } from "next";
import { Clock, Globe2, Laptop, ShieldAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Online-only sessions, languages, session length, fees, and scope of support.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Online Services"
        title="Thoughtful, one-to-one support held online."
        description={`${SITE_CONFIG.serviceType}. Every session is conducted privately over video—at a pace that respects your comfort and context.`}
        aside={
          <Surface tone="sand" className="space-y-2 p-5 text-sm">
            <p className="font-serif text-base font-medium text-moss">
              Online Only
            </p>
            <p className="text-canopy/85">
              Available to adults aged {SITE_CONFIG.minimumAge}+ in{" "}
              {SITE_CONFIG.audience}.
            </p>
          </Surface>
        }
      />

      <section className="grid gap-8 lg:grid-cols-12">
        <Surface tone="bright" className="space-y-5 p-7 sm:p-9 lg:col-span-7">
          <h2 className="font-serif text-2xl text-moss">
            What a session holds
          </h2>
          <p className="text-base leading-relaxed text-canopy/90">
            [PLACEHOLDER: Plain-language description of the specific sessions
            offered under {SITE_CONFIG.serviceType}, who they tend to suit, and
            what a typical first meeting focuses on.]
          </p>
          <p className="text-base leading-relaxed text-canopy/90">
            There are no guarantees of quick fixes or promises of cure. Care is
            collaborative, evidence-informed, and adapted honestly to what you
            bring into the room.
          </p>
          <div className="pt-2">
            <ButtonLink href="/request-session" variant="primary" size="lg">
              Request an online session
            </ButtonLink>
          </div>
        </Surface>

        <div className="space-y-5 lg:col-span-5">
          <Surface tone="mist" className="space-y-4 p-7">
            <h2 className="font-serif text-xl text-moss">Practical details</h2>
            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-moss">Session length</dt>
                  <dd className="text-canopy/85">{SITE_CONFIG.sessionLength}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-moss">Languages</dt>
                  <dd className="text-canopy/85">{SITE_CONFIG.languages}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-moss">Session fee</dt>
                  <dd className="text-canopy/85">{SITE_CONFIG.sessionFees}</dd>
                </div>
              </div>
            </dl>
          </Surface>

          <Surface tone="sky" className="space-y-2.5 p-6 text-sm">
            <div className="flex items-center gap-2 font-semibold text-moss">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Scope & non-emergency care</span>
            </div>
            <p className="leading-relaxed text-canopy/88">
              {SITE_CONFIG.helpline.note}
            </p>
          </Surface>
        </div>
      </section>

      <OrganicDivider className="my-12" />

      <section className="grid gap-6 md:grid-cols-2">
        <Surface tone="sand" className="space-y-3 p-7">
          <h2 className="font-serif text-xl text-moss">Who this is for</h2>
          <p className="text-sm leading-relaxed text-canopy/88">
            {SITE_CONFIG.audience}. Adults seeking calm, structured online
            support from the privacy of their own space.
          </p>
        </Surface>
        <Surface tone="bright" className="space-y-3 p-7">
          <h2 className="font-serif text-xl text-moss">
            When another service fits better
          </h2>
          <p className="text-sm leading-relaxed text-canopy/88">
            If you require urgent medical care, crisis intervention, or
            in-person physical supervision, please reach out to local emergency
            services or Tele-MANAS at {SITE_CONFIG.helpline.number}.
          </p>
        </Surface>
      </section>
    </div>
  );
}
