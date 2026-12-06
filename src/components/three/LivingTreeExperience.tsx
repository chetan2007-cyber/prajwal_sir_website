"use client";

import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, Sun, TreePine, Wind } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { StaticTreeFallback } from "@/components/three/StaticTreeFallback";
import { SITE_CONFIG } from "@/lib/site-config";

const LazyLivingTreeCanvas = dynamic(
  () =>
    import("@/components/three/LivingTreeCanvas").then(
      (mod) => mod.LivingTreeCanvas
    ),
  {
    ssr: false,
    loading: () => <StaticTreeFallback stageLabel="Opening clearing..." />,
  }
);

const STORY_CHAPTERS = [
  {
    id: "roots",
    stage: "Roots · His Background",
    title: "Grounded training and quiet steadiness",
    body: `${SITE_CONFIG.practitionerName} (${SITE_CONFIG.qualifications}) brings a calm, attentive presence rooted in listening without judgment. Registration: ${SITE_CONFIG.registrationNo}.`,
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
    stage: "Blossoms · Request a Session",
    title: "When you feel ready, take a small first step",
    body: "Share only a brief note and preferred time window. No medical history forms at sign-up, and no pressure to commit beyond one conversation.",
    ctaHref: "/request-session",
    ctaLabel: "Request a session",
  },
];

function getStageLabel(progress: number): string {
  if (progress < 0.2) return "Dawn Clearing · Sprouting Seed";
  if (progress < 0.45) return "Roots · Background";
  if (progress < 0.68) return "Trunk · Steady Approach";
  if (progress < 0.86) return "Branches · Services";
  return "Golden Hour · Blossoms";
}

export function LivingTreeExperience() {
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canvasMounted, setCanvasMounted] = useState(false);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathFactor, setBreathFactor] = useState(0);
  const [breathPhase, setBreathPhase] = useState("Ready when you are");

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setCanvasMounted(true), {
        timeout: 800,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setCanvasMounted(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  // GSAP ScrollTrigger tracks scroll across the continuous tree story
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = storyContainerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Optional "Breathe with the tree" cycle: 4s inhale -> 2s hold -> 6s exhale (12s total)
  useEffect(() => {
    if (!breathingActive) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const cycleMs = 12000;

    const tick = (now: number) => {
      const elapsed = (now - startTime) % cycleMs;
      if (elapsed < 4000) {
        const p = elapsed / 4000;
        setBreathFactor(0.5 - 0.5 * Math.cos(p * Math.PI));
        setBreathPhase("Breathe in slowly (4s)");
      } else if (elapsed < 6000) {
        setBreathFactor(1);
        setBreathPhase("Rest softly (2s)");
      } else {
        const p = (elapsed - 6000) / 6000;
        setBreathFactor(0.5 + 0.5 * Math.cos(p * Math.PI));
        setBreathPhase("Breathe out gently (6s)");
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [breathingActive]);

  const stageLabel = useMemo(
    () => getStageLabel(scrollProgress),
    [scrollProgress]
  );

  function toggleBreathing() {
    if (breathingActive) {
      setBreathingActive(false);
      setBreathFactor(0);
      setBreathPhase("Ready when you are");
    } else {
      setBreathingActive(true);
    }
  }

  return (
    <div
      ref={storyContainerRef}
      id="tree-story-container"
      className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left / Editorial Scroll Story Column */}
        <div className="space-y-16 lg:col-span-7">
          {/* Hero */}
          <section className="space-y-6 pt-2 lg:min-h-[62vh] lg:pt-6">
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
          </section>

          {/* Roots -> Trunk -> Branches -> Blossoms */}
          {STORY_CHAPTERS.map((chapter, idx) => (
            <section
              key={chapter.id}
              aria-labelledby={`chapter-${chapter.id}`}
              className="lg:min-h-[46vh]"
            >
              <Surface
                tone={idx % 2 === 0 ? "bright" : "sand"}
                className="space-y-4 p-7 sm:p-9"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-moss">
                  <TreePine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{chapter.stage}</span>
                </div>
                <h2
                  id={`chapter-${chapter.id}`}
                  className="font-serif text-2xl text-moss sm:text-3xl"
                >
                  {chapter.title}
                </h2>
                <p className="text-base leading-relaxed text-canopy/88">
                  {chapter.body}
                </p>
                <div className="pt-2">
                  <ButtonLink href={chapter.ctaHref} variant="ghost">
                    {chapter.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Surface>
            </section>
          ))}
        </div>

        {/* Right / Sticky 3D Living Tree & Breathing Exercise */}
        <aside className="order-first lg:sticky lg:top-24 lg:order-last lg:col-span-5">
          <div className="space-y-4">
            <div className="h-[320px] w-full sm:h-[400px] lg:h-[470px]">
              {canvasMounted ? (
                <LazyLivingTreeCanvas
                  scrollProgress={scrollProgress}
                  breathingActive={breathingActive}
                  breathFactor={breathFactor}
                  stageLabel={stageLabel}
                />
              ) : (
                <StaticTreeFallback
                  breathing={breathingActive}
                  stageLabel={stageLabel}
                />
              )}
            </div>

            <Surface tone="mist" className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-moss">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {stageLabel}
                  </p>
                  <p
                    aria-live="polite"
                    className="font-serif text-base text-moss"
                  >
                    {breathingActive ? breathPhase : "Breathe with the tree"}
                  </p>
                </div>

                <Button
                  type="button"
                  variant={breathingActive ? "dawn" : "secondary"}
                  size="md"
                  onClick={toggleBreathing}
                  aria-pressed={breathingActive}
                >
                  <Wind className="h-4 w-4" aria-hidden="true" />
                  {breathingActive ? "Pause" : "Begin"}
                </Button>
              </div>

              {breathingActive ? (
                <div className="h-2 w-full overflow-hidden rounded-full bg-moss/15">
                  <div
                    className="h-full rounded-full bg-moss transition-[width] duration-150"
                    style={{ width: `${Math.round(18 + breathFactor * 82)}%` }}
                  />
                </div>
              ) : (
                <p className="text-xs text-canopy/75">
                  Optional 4–2–6 gentle breathing cadence synchronized with the
                  tree canopy.
                </p>
              )}
            </Surface>
          </div>
        </aside>
      </div>
    </div>
  );
}
