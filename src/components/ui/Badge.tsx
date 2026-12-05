import type { ReactNode } from "react";

type BadgeTone = "sage" | "sand" | "gold" | "sky" | "moss";

const BADGE_CLASSES: Record<BadgeTone, string> = {
  sage: "bg-sage/65 text-canopy border border-moss/25",
  sand: "bg-sand text-canopy border border-moss/20",
  gold: "bg-gold/75 text-canopy border border-moss/25",
  sky: "bg-sky text-canopy border border-moss/20",
  moss: "bg-moss text-mist border border-moss",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({
  tone = "sand",
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide ${BADGE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
