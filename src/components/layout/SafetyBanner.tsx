import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface SafetyBannerProps {
  compact?: boolean;
}

/**
 * Calm, persistent notice clarifying that online care is not an emergency service
 * and listing Tele-MANAS 14416 (India, 24/7).
 */
export function SafetyBanner({ compact = false }: SafetyBannerProps) {
  return (
    <aside
      aria-label="Emergency support notice"
      className={`border-b border-moss/12 bg-sky/45 text-canopy ${
        compact ? "px-4 py-2 text-xs" : "px-4 py-3 text-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <p className="leading-relaxed">
          <strong className="font-semibold text-moss">Not an emergency service:</strong>{" "}
          {SITE_CONFIG.helpline.note}
        </p>
        <a
          href="tel:14416"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-moss px-3.5 py-1 text-xs font-semibold text-mist transition-colors hover:bg-canopy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          Tele-MANAS {SITE_CONFIG.helpline.number}
        </a>
      </div>
    </aside>
  );
}
