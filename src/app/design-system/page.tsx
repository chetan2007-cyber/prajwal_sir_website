import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { Surface } from "@/components/ui/Surface";

export const metadata: Metadata = {
  title: "Design System — Dawn Clearing",
  description:
    "Palette, typography, WCAG AA contrast tokens, and editorial primitives.",
};

const SWATCHES = [
  {
    name: "Deep Moss",
    hex: "#2F4A3A",
    bgClass: "bg-moss text-mist",
    contrast: "8.64:1 on Mist · 7.16:1 on Sand",
    usage: "Primary headings, primary buttons, deep grounded accents",
  },
  {
    name: "Canopy Ink",
    hex: "#1B2D22",
    bgClass: "bg-canopy text-mist",
    contrast: "12.92:1 on Mist · 5.95:1 on Sage",
    usage: "Body text and high-contrast ink over lighter botanical fills",
  },
  {
    name: "Mist",
    hex: "#EEF3EC",
    bgClass: "bg-mist text-canopy border border-moss/20",
    contrast: "12.92:1 with Canopy Ink",
    usage: "Primary canvas — calm morning clearing",
  },
  {
    name: "Warm Sand",
    hex: "#E8DCC4",
    bgClass: "bg-sand text-canopy border border-moss/20",
    contrast: "10.70:1 with Canopy Ink",
    usage: "Soft editorial callouts, warm story panels",
  },
  {
    name: "Dawn Gold",
    hex: "#D9B56C",
    bgClass: "bg-gold text-canopy",
    contrast: "7.46:1 with Canopy Ink · 4.99:1 with Moss",
    usage: "Sunrise highlights, gentle emphasis, focus accents",
  },
  {
    name: "Sky Haze",
    hex: "#BFD8D6",
    bgClass: "bg-sky text-canopy",
    contrast: "9.69:1 with Canopy Ink",
    usage: "Safety notice band, morning horizon washes",
  },
  {
    name: "Sage Leaf",
    hex: "#8FAE8B",
    bgClass: "bg-sage text-canopy",
    contrast: "5.95:1 with Canopy Ink (never light text)",
    usage: "Botanical details, badges with Canopy Ink, subtle borders",
  },
];

export default function DesignSystemPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-3xl space-y-4">
        <Badge tone="gold">Phase 1 · Direction A — Dawn Clearing</Badge>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-moss sm:text-5xl">
          Walking into a quiet forest at sunrise.
        </h1>
        <p className="text-base leading-relaxed text-canopy/85 sm:text-lg">
          Editorial typography paired with generous morning mist surfaces,
          asymmetric proportions, subtle paper grain, and verified WCAG AA
          contrast throughout.
        </p>
      </header>

      <OrganicDivider />

      <section aria-labelledby="palette-heading" className="space-y-6">
        <h2 id="palette-heading" className="font-serif text-2xl text-moss">
          Palette & WCAG AA Contrast Tokens
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="overflow-hidden rounded-2xl border border-moss/15 bg-mist-bright"
            >
              <div className={`px-5 py-7 ${swatch.bgClass}`}>
                <p className="font-serif text-lg font-medium">{swatch.name}</p>
                <p className="mt-0.5 font-mono text-xs opacity-90">
                  {swatch.hex}
                </p>
              </div>
              <div className="space-y-1.5 px-5 py-4 text-xs text-canopy/85">
                <p className="font-semibold text-moss">{swatch.contrast}</p>
                <p>{swatch.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="type-heading" className="space-y-6">
        <h2 id="type-heading" className="font-serif text-2xl text-moss">
          Typography & Editorial Scale
        </h2>
        <Surface tone="bright" className="space-y-6 p-7 sm:p-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-moss/75">
              Display Serif · Fraunces
            </p>
            <p className="mt-2 font-serif text-3xl text-moss sm:text-4xl">
              You do not have to hurry here.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-moss/75">
              Body Sans · Plus Jakarta Sans
            </p>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-canopy/90">
              Sessions are calm, structured around your pace, and held online in
              a private space. Every surface keeps comfortable line height,
              clear contrast, and room to breathe.
            </p>
          </div>
        </Surface>
      </section>

      <section aria-labelledby="components-heading" className="space-y-6">
        <h2 id="components-heading" className="font-serif text-2xl text-moss">
          Interactive Primitives & Organic Surfaces
        </h2>
        <div className="grid gap-6 lg:grid-cols-12">
          <Surface tone="sand" className="space-y-5 p-7 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              <Badge tone="sage">Online only</Badge>
              <Badge tone="sky">Adults 18+</Badge>
              <Badge tone="gold">Dawn Clearing</Badge>
              <Badge tone="moss">WCAG AA</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Sand</Button>
              <Button variant="dawn">Dawn Gold</Button>
              <Button variant="ghost">Quiet Ghost</Button>
            </div>
            <p className="text-sm text-canopy/80">
              All buttons enforce a 44px minimum touch target, calm 300ms color
              transitions, and crisp keyboard focus rings.
            </p>
          </Surface>

          <Surface tone="moss" className="space-y-4 p-7 lg:col-span-5">
            <p className="font-serif text-xl text-mist">
              Deep Moss Anchor Block
            </p>
            <p className="text-sm leading-relaxed text-mist/90">
              Reserved for grounding calls to action and high-contrast moments
              without overwhelming the bright morning mist canvas.
            </p>
            <ButtonLink href="/" variant="dawn">
              Return to Home Preview
            </ButtonLink>
          </Surface>
        </div>
      </section>
    </div>
  );
}
