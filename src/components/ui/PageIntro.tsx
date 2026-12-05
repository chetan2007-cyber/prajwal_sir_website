import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

/**
 * Shared asymmetric editorial header used across content pages.
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  aside,
}: PageIntroProps) {
  return (
    <header className="grid items-end gap-8 pb-10 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <Badge tone="sand">{eyebrow}</Badge>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-moss sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-canopy/88 sm:text-lg">
          {description}
        </p>
      </div>
      {aside ? <div className="lg:col-span-4">{aside}</div> : null}
    </header>
  );
}
