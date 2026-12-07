import type { Metadata } from "next";
import { Clock, Globe2, Laptop, ShieldAlert } from "lucide-react";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sessions",
  description:
    "Online-only 1:1 sessions, languages, session rhythm, fees, and scope.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Online Sessions"
        title="One-to-one online space, held with warmth and clarity."
        description={`${SITE_CONFIG.serviceType}. Every meeting takes place privately over video—shaped around what feels steady and helpful for you.`}
        aside={
          <Surface tone="sand" className="space-y-2 p-5 text-sm">
            <p className="font-serif text-base font-medium text-moss">
              Online Only
            </p>
            <p className="text-canopy/85">
              Open to adults aged {SITE_CONFIG.minimumAge}+ in{" "}
              {SITE_CONFIG.audience}.
            </p>
          </Surface>
        }
      />

      <section className="grid gap-8 lg:grid-cols-12">
        <Surface tone="bright" className="relative overflow-hidden space-y-5 p-7 sm:p-9 lg:col-span-7">
          <BotanicalOrnament
            variant="ripple"
            className="pointer-events-none absolute -bottom-2 right-4 h-14 w-40 opacity-60"
          />
          <h2 className="font-serif text-2xl text-moss">
            What a session holds
          </h2>
          <p className="text-base leading-relaxed text-canopy/90">
            [PLACEHOLDER: Warm, plain-language description of the 1:1 online
            sessions offered under {SITE_CONFIG.serviceType}, who they serve
            best, and what a calm first meeting feels like.]
          </p>
          <p className="text-base leading-relaxed text-canopy/90">
            There are no exaggerated promises or pressure for quick fixes. Each
            session is collaborative, grounded, and paced honestly around your
            life.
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
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-moss">Session length</p>
                  <p className="text-canopy/85">{SITE_CONFIG.sessionLength}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-moss">Languages</p>
                  <p className="text-canopy/85">{SITE_CONFIG.languages}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-moss">Contribution / fee</p>
                  <p className="text-canopy/85">{SITE_CONFIG.sessionFees}</p>
                </div>
              </li>
            </ul>
          </Surface>

          <Surface tone="sky" className="space-y-2.5 p-6 text-sm">
            <div className="flex items-center gap-2 font-semibold text-moss">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Scope & immediate help</span>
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
          <h2 className="font-serif text-xl text-moss">Who this welcomes</h2>
          <p className="text-sm leading-relaxed text-canopy/88">
            {SITE_CONFIG.audience}. Adults seeking calm, personal online
            conversations from a quiet corner of their own home.
          </p>
        </Surface>
        <Surface tone="bright" className="space-y-3 p-7">
          <h2 className="font-serif text-xl text-moss">
            When urgent support is needed
          </h2>
          <p className="text-sm leading-relaxed text-canopy/88">
            If you are navigating an urgent crisis, immediate medical need, or
            in-person emergency, please contact local emergency services or call
            Tele-MANAS at {SITE_CONFIG.helpline.number}.
          </p>
        </Surface>
      </section>
    </div>
  );
}
