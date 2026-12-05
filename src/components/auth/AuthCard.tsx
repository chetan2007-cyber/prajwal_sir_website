import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";

interface AuthCardProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
}: AuthCardProps) {
  return (
    <div className="mx-auto max-w-lg px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-7 space-y-3">
        <Badge tone="sand">{eyebrow}</Badge>
        <h1 className="font-serif text-3xl text-moss sm:text-4xl">{title}</h1>
        <p className="text-sm leading-relaxed text-canopy/85">{subtitle}</p>
      </div>
      <Surface tone="bright" className="p-7 sm:p-9">
        {children}
      </Surface>
    </div>
  );
}
