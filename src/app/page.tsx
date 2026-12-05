import { Shield, Sprout } from "lucide-react";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { Surface } from "@/components/ui/Surface";
import { LivingTreeExperience } from "@/components/three/LivingTreeExperience";
import { CLIENT_PLACEHOLDERS } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div>
      <LivingTreeExperience />

      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <OrganicDivider className="my-10" />

        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-moss/75">
              <Sprout className="h-4 w-4" aria-hidden="true" />
              Practice Details
            </div>
            <h2 className="font-serif text-3xl text-moss">
              Honest placeholders until your details are confirmed.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <Surface tone="bright" className="space-y-4 p-7 sm:p-8">
              <div className="flex items-start gap-3">
                <Shield
                  className="mt-1 h-5 w-5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-canopy/85">
                  Every missing practitioner detail is clearly marked below so
                  no credentials, statistics, or claims are ever fabricated.
                </p>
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
    </div>
  );
}
