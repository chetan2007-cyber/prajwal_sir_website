import type { ReactNode } from "react";

type SurfaceTone = "mist" | "sand" | "sky" | "moss" | "bright";

const TONE_CLASSES: Record<SurfaceTone, string> = {
  mist: "bg-mist text-canopy border border-moss/15",
  bright: "bg-mist-bright text-canopy border border-moss/12",
  sand: "bg-sand/70 text-canopy border border-moss/18",
  sky: "bg-sky/55 text-canopy border border-moss/15",
  moss: "bg-moss text-mist border border-moss",
};

interface SurfaceProps {
  tone?: SurfaceTone;
  organic?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Editorial surface container with WCAG AA-verified foreground/background pairings.
 */
export function Surface({
  tone = "bright",
  organic = true,
  className = "",
  children,
}: SurfaceProps) {
  return (
    <div
      className={`${TONE_CLASSES[tone]} ${
        organic ? "organic-frame" : "rounded-2xl"
      } ${className}`}
    >
      {children}
    </div>
  );
}
