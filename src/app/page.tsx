import { ArrowRight, Globe2, Clock, Sparkles } from "lucide-react";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { Surface } from "@/components/ui/Surface";
import { LivingTreeExperience } from "@/components/three/LivingTreeExperience";
import { SITE_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div>
      <LivingTreeExperience />

      {/* Calm Editorial Closing Sanctuary Section */}
      <section className="relative z-10 bg-mist/95 px-5 pb-20 pt-10 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <OrganicDivider />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <BotanicalOrnament variant="sprig" className="h-14 w-24" />
              <h2 className="font-serif text-3xl text-moss sm:text-4xl">
                A quiet place to arrive as you are.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-canopy/88">
                Every session takes place online in a calm, private room—no
                hurry, no pressure, and no sensitive intake history asked when
                you sign up.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink href="/request-session" variant="primary" size="lg">
                  Request a session
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/about" variant="secondary" size="lg">
                  Meet {SITE_CONFIG.practitionerName}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Surface tone="sand" className="space-y-6 p-7 sm:p-9">
                <div className="flex items-start gap-3">
                  <Sparkles
                    className="mt-1 h-5 w-5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl text-moss">
                      Online sessions at a glance
                    </h3>
                    <p className="text-sm text-canopy/85">
                      {SITE_CONFIG.serviceType}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 border-t border-moss/15 pt-4 text-sm text-canopy/90">
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-moss">Rhythm:</strong>{" "}
                      {SITE_CONFIG.sessionLength} · {SITE_CONFIG.sessionFees}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Globe2
                      className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-moss">Languages:</strong>{" "}
                      {SITE_CONFIG.languages} · {SITE_CONFIG.audience}
                    </span>
                  </li>
                </ul>
              </Surface>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
