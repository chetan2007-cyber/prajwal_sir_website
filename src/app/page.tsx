import { ArrowRight, Leaf, Shield, Sun } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { Surface } from "@/components/ui/Surface";
import { CLIENT_PLACEHOLDERS, SITE_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      {/* Asymmetric Editorial Hero (Phase 3 will mount the continuous 3D living tree here) */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <Badge tone="sand">
            <Sun className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
            Online-only sessions · Adults 18+
          </Badge>

          <h1 className="font-serif text-4xl font-normal tracking-tight text-moss sm:text-5xl lg:text-[3.4rem]">
            A quiet clearing to slow down, reflect, and begin again.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-canopy/90 sm:text-lg">
            Private, unhurried online care with{" "}
            <span className="font-medium text-moss">
              {SITE_CONFIG.practitionerName}
            </span>
            . Rooted in steady presence, clear guidance, and deep respect for
            your pace.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <ButtonLink href="/request-session" variant="primary" size="lg">
              Request a session
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/how-it-works" variant="secondary" size="lg">
              How online sessions work
            </ButtonLink>
            <ButtonLink href="/design-system" variant="ghost" size="md">
              View design system
            </ButtonLink>
          </div>
        </div>

        {/* Breathing Organic Botanical Placeholder Frame until Phase 3 3D Tree */}
        <div className="lg:col-span-5">
          <Surface
            tone="sand"
            className="relative overflow-hidden p-8 sm:p-10"
          >
            <div
              className="animate-breathe mx-auto flex aspect-[4/5] max-w-xs flex-col items-center justify-center rounded-full border border-moss/20 bg-gradient-to-b from-sky/55 via-mist to-sand/70 p-8 text-center"
            >
              <Leaf className="mb-4 h-10 w-10 text-moss" aria-hidden="true" />
              <p className="font-serif text-xl text-moss">
                Living Tree Canopy
              </p>
              <p className="mt-2 text-xs leading-relaxed text-canopy/80">
                Phase 3 will render the interactive 3D sprouting tree, dawn-to-golden-hour
                light shift, and guided breathing here.
              </p>
            </div>
          </Surface>
        </div>
      </section>

      <OrganicDivider className="my-12" />

      {/* Asymmetric Editorial Introduction */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-moss/75">
            Practice Overview
          </p>
          <h2 className="font-serif text-3xl text-moss">
            Grounded care, without noise or hurry.
          </h2>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <Surface tone="bright" className="space-y-4 p-7 sm:p-8">
            <div className="flex items-start gap-3">
              <Shield className="mt-1 h-5 w-5 shrink-0 text-moss" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-moss">
                  Client Details Pending (Phase 1 Placeholders)
                </h3>
                <p className="text-sm leading-relaxed text-canopy/85">
                  No credentials, statistics, or medical claims are invented.
                  Once you supply your practice details, they populate cleanly
                  across the entire site from a single configuration.
                </p>
              </div>
            </div>

            <dl className="grid gap-3 border-t border-moss/12 pt-4 text-sm sm:grid-cols-2">
              {CLIENT_PLACEHOLDERS.map((item) => (
                <div key={item.key} className="space-y-0.5">
                  <dt className="text-xs font-semibold text-moss/80">
                    {item.label}
                  </dt>
                  <dd className="text-canopy/90">{item.placeholder}</dd>
                </div>
              ))}
            </dl>
          </Surface>
        </div>
      </section>
    </div>
  );
}
