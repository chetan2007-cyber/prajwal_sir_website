import { ArrowRight, Leaf, Shield, Sprout, Sun, TreePine } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { Surface } from "@/components/ui/Surface";
import { CLIENT_PLACEHOLDERS, SITE_CONFIG } from "@/lib/site-config";

const TREE_CHAPTERS = [
  {
    id: "roots",
    stage: "Roots · Background",
    title: "Grounded training and quiet steadiness",
    body: `${SITE_CONFIG.practitionerName} (${SITE_CONFIG.qualifications}) brings a calm, attentive temperament rooted in listening without judgment. Registration: ${SITE_CONFIG.registrationNo}.`,
    ctaHref: "/about",
    ctaLabel: "Read his background",
  },
  {
    id: "trunk",
    stage: "Trunk · Approach",
    title: "Unhurried online sessions, built around your pace",
    body: "Nothing rushed or mechanical. Each online session offers steady structure, honest reflection, and gentle practical steps you can carry into daily life.",
    ctaHref: "/how-it-works",
    ctaLabel: "See how sessions work",
  },
  {
    id: "branches",
    stage: "Branches · Services",
    title: SITE_CONFIG.serviceType,
    body: `Online video consultations for adults (${SITE_CONFIG.audience}). Languages: ${SITE_CONFIG.languages}. Duration: ${SITE_CONFIG.sessionLength}. Fees: ${SITE_CONFIG.sessionFees}.`,
    ctaHref: "/services",
    ctaLabel: "Explore services",
  },
  {
    id: "blossoms",
    stage: "Blossoms · Begin",
    title: "When you feel ready, take a small first step",
    body: "Share only a brief note and preferred time window. No medical history forms at sign-up, and no pressure to commit beyond one conversation.",
    ctaHref: "/request-session",
    ctaLabel: "Request a session",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      {/* Hero Section — Phase 3 mounts the live 3D sprouting tree beside this column */}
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
          </div>
        </div>

        <div className="lg:col-span-5">
          <Surface tone="sand" className="relative overflow-hidden p-8 sm:p-10">
            <div className="animate-breathe mx-auto flex aspect-[4/5] max-w-xs flex-col items-center justify-center rounded-full border border-moss/20 bg-gradient-to-b from-sky/55 via-mist to-sand/70 p-8 text-center">
              <Leaf className="mb-4 h-10 w-10 text-moss" aria-hidden="true" />
              <p className="font-serif text-xl text-moss">
                Living Tree Canopy
              </p>
              <p className="mt-2 text-xs leading-relaxed text-canopy/80">
                Phase 3 brings the interactive 3D sprouting tree, dawn-to-golden-hour
                light shift, and guided breathing experience here.
              </p>
            </div>
          </Surface>
        </div>
      </section>

      <OrganicDivider className="my-14" />

      {/* Four-Chapter Scroll Story (Roots -> Trunk -> Branches -> Blossoms) */}
      <section aria-labelledby="story-heading" className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <Badge tone="sky">
            <TreePine className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
            From seed to dawn canopy
          </Badge>
          <h2 id="story-heading" className="font-serif text-3xl text-moss sm:text-4xl">
            Care that grows gently, chapter by chapter.
          </h2>
        </div>

        <div className="space-y-6">
          {TREE_CHAPTERS.map((chapter, idx) => (
            <Surface
              key={chapter.id}
              tone={idx % 2 === 0 ? "bright" : "sand"}
              className="grid items-center gap-6 p-7 sm:grid-cols-12 sm:p-9"
            >
              <div className="space-y-2 sm:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-moss/75">
                  {chapter.stage}
                </p>
                <h3 className="font-serif text-2xl text-moss">
                  {chapter.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-canopy/88 sm:text-base">
                  {chapter.body}
                </p>
              </div>
              <div className="flex sm:col-span-4 sm:justify-end">
                <ButtonLink href={chapter.ctaHref} variant="ghost">
                  {chapter.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Surface>
          ))}
        </div>
      </section>

      <OrganicDivider className="my-14" />

      {/* Client Placeholders Transparency Panel */}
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
              <Shield className="mt-1 h-5 w-5 shrink-0 text-moss" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-canopy/85">
                Every missing practitioner detail is clearly marked below so no
                credentials, statistics, or claims are ever fabricated.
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
  );
}
