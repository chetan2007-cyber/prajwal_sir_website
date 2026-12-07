"use client";

import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Sparkles, Sun, TreePine, Wind } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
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
    numeral: "I",
    stage: "Roots · His Grounding",
    title: "Steadiness rooted in quiet attention",
    body: `${SITE_CONFIG.practitionerName} brings a calm, nature-grounded presence shaped by years of dedicated study and reflective practice (${SITE_CONFIG.qualifications}). No rush, no clinical coldness—only steady listening.`,
    ctaHref: "/about",
    ctaLabel: "Read his story",
  },
  {
    id: "trunk",
    numeral: "II",
    stage: "Trunk · Approach",
    title: "Unhurried conversations, shaped around you",
    body: "Nothing scripted or mechanical. Each online session moves at a human rhythm—making space for honest reflection, gentle clarity, and grounded steps you can carry into everyday life.",
    ctaHref: "/how-it-works",
    ctaLabel: "How sessions unfold",
  },
  {
    id: "branches",
    numeral: "III",
    stage: "Branches · Offerings",
    title: SITE_CONFIG.serviceType,
    body: `Private online video sessions for adults (${SITE_CONFIG.audience}). Languages: ${SITE_CONFIG.languages}. Duration: ${SITE_CONFIG.sessionLength}. Contribution: ${SITE_CONFIG.sessionFees}.`,
    ctaHref: "/services",
    ctaLabel: "Explore sessions",
  },
  {
    id: "blossoms",
    numeral: "IV",
    stage: "Blossoms · Beginning",
    title: "When you feel ready, take one quiet step",
    body: "Send a short note with a time window that feels peaceful in your week. There are no long questionnaires at sign-up and no pressure beyond a first conversation.",
    ctaHref: "/request-session",
    ctaLabel: "Request a session",
  },
];

function getStageLabel(progress: number): string {
  if (progress < 0.18) return "Dawn Clearing · Sprouting Seed";
  if (progress < 0.42) return "Roots · Grounding";
  if (progress < 0.65) return "Trunk · Approach";
  if (progress < 0.84) return "Branches · Offerings";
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
        timeout: 300,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setCanvasMounted(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = storyContainerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.65,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    if (!breathingActive) return;

    let rafId = 0;
    const startTime = performance.now();
    const cycleMs = 12000;

    const tick = (now: number) => {
      const elapsed = (now - startTime) % cycleMs;
      if (elapsed < 4000) {
        const p = elapsed / 4000;
        setBreathFactor(0.5 - 0.5 * Math.cos(p * Math.PI));
        setBreathPhase("Breathe in slowly · 4s");
      } else if (elapsed < 6000) {
        setBreathFactor(1);
        setBreathPhase("Rest softly · 2s");
      } else {
        const p = (elapsed - 6000) / 6000;
        setBreathFactor(0.5 + 0.5 * Math.cos(p * Math.PI));
        setBreathPhase("Breathe out gently · 6s");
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
    <div ref={storyContainerRef} id="tree-story-container" className="relative">
      {/* Full-Bleed Sticky Dawn Clearing Stage */}
      <div className="pointer-events-none sticky top-0 z-0 h-[100svh] w-full overflow-hidden">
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

        {/* Soft Mist Scrim keeping foreground editorial text crisp (WCAG AA/AAA) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-mist/84 via-mist/72 to-mist/86 lg:bg-gradient-to-r lg:from-mist/92 lg:via-mist/48 lg:to-transparent"
        />

        {/* Subtle chapter indicator anchored calmly at top-right of stage */}
        <div className="absolute right-5 top-20 hidden items-center gap-2 rounded-full border border-moss/15 bg-mist-bright/88 px-3.5 py-1.5 text-xs font-medium text-moss shadow-sm lg:flex">
          <Sparkles className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
          <span>{stageLabel}</span>
        </div>
      </div>

      {/* Scroll-Driven Editorial Story Layer */}
      <div className="relative z-10 -mt-[100svh] mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Chapter */}
        <section className="flex min-h-[calc(100svh-8.5rem)] flex-col justify-center py-8 sm:py-12">
          <div className="max-w-xl space-y-5 max-lg:clearing-card max-lg:organic-frame max-lg:p-6">
            <Badge tone="sand">
              <Sun className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
              Online 1:1 sessions · Adults 18+
            </Badge>

            <h1 className="font-serif text-4xl font-normal tracking-tight text-moss sm:text-5xl lg:text-[3.6rem]">
              Step into a{" "}
              <em className="font-normal italic text-moss-soft">
                quieter morning
              </em>{" "}
              — and begin at your own pace.
            </h1>

            <p className="text-base leading-relaxed text-canopy/92 sm:text-lg">
              Private, unhurried online conversations with{" "}
              <span className="font-medium text-moss">
                {SITE_CONFIG.practitionerName}
              </span>
              . Grounded in stillness, warmth, and space to breathe.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ButtonLink href="/request-session" variant="primary" size="lg">
                Request a session
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary" size="lg">
                How online sessions work
              </ButtonLink>
            </div>

            {/* Interactive Breathe With The Tree Sanctuary Widget */}
            <div className="clearing-card organic-frame max-w-md space-y-3 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-moss/25 bg-gold/30 transition-transform duration-300"
                    style={{
                      transform: breathingActive
                        ? `scale(${1 + breathFactor * 0.25})`
                        : undefined,
                    }}
                  >
                    <Wind className="h-4 w-4 text-moss" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-moss">
                      Breathe with the tree
                    </p>
                    <p
                      aria-live="polite"
                      className="font-serif text-base text-canopy"
                    >
                      {breathingActive ? breathPhase : "A 12-second quiet pause"}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant={breathingActive ? "dawn" : "secondary"}
                  size="md"
                  onClick={toggleBreathing}
                  aria-pressed={breathingActive}
                >
                  {breathingActive ? "Pause" : "Begin"}
                </Button>
              </div>

              {breathingActive ? (
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-moss/15">
                  <div
                    className="h-full rounded-full bg-moss transition-[width] duration-150"
                    style={{ width: `${Math.round(16 + breathFactor * 84)}%` }}
                  />
                </div>
              ) : null}
            </div>

            <a
              href="#chapter-roots"
              className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-widest text-moss hover:underline"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              Scroll through the forest story
            </a>
          </div>
        </section>

        {/* Roots -> Trunk -> Branches -> Blossoms */}
        {STORY_CHAPTERS.map((chapter, idx) => (
          <section
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            aria-labelledby={`heading-${chapter.id}`}
            className="flex min-h-[64vh] items-center py-10 sm:py-16"
          >
            <article
              className={`${
                idx % 2 === 0 ? "clearing-card" : "clearing-card-sand"
              } organic-frame max-w-xl space-y-4 p-7 sm:p-10`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-moss">
                  <TreePine className="h-3.5 w-3.5" aria-hidden="true" />
                  {chapter.stage}
                </span>
                <span className="font-serif text-sm italic text-moss/85">
                  {chapter.numeral}
                </span>
              </div>

              <h2
                id={`heading-${chapter.id}`}
                className="font-serif text-2xl text-moss sm:text-3xl"
              >
                {chapter.title}
              </h2>

              <p className="text-base leading-relaxed text-canopy/90">
                {chapter.body}
              </p>

              <div className="pt-2">
                <ButtonLink href={chapter.ctaHref} variant="ghost">
                  {chapter.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </article>
          </section>
        ))}
      </div>
    </div>
  );
}
