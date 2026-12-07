import Link from "next/link";
import { Phone, ShieldCheck, Sprout } from "lucide-react";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { SITE_CONFIG } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-moss/15 bg-sand/55 text-canopy">
      <BotanicalOrnament
        variant="canopy"
        className="pointer-events-none absolute -bottom-2 right-6 hidden h-32 w-52 opacity-50 lg:block"
      />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-moss/20 bg-mist text-moss">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-medium text-moss">
                {SITE_CONFIG.practitionerName}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-canopy/85">
              {SITE_CONFIG.serviceType}
            </p>
            <p className="text-xs leading-relaxed text-canopy/75">
              {SITE_CONFIG.locationNote}. Adults aged {SITE_CONFIG.minimumAge}+
              only.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-moss">
              Explore
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:underline">
                  Sessions & offerings
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:underline">
                  How online sessions work
                </Link>
              </li>
              <li>
                <Link href="/request-session" className="hover:underline">
                  Request a session
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-moss">
              Account & Care Standards
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="hover:underline">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:underline">
                  Create account
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:underline">
                  Privacy Policy (DPDP Draft)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">
                  Terms of Service
                </Link>
              </li>
            </ul>

            <div className="mt-4 rounded-2xl border border-moss/20 bg-mist-bright p-4 text-xs leading-relaxed">
              <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-moss">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Immediate Support</span>
              </div>
              <p className="text-canopy/85">{SITE_CONFIG.helpline.note}</p>
              <a
                href="tel:14416"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-moss underline underline-offset-4"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Tele-MANAS: {SITE_CONFIG.helpline.number} (or{" "}
                {SITE_CONFIG.helpline.alternateNumber})
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-moss/15 pt-6 text-xs text-canopy/75 sm:flex-row sm:items-center">
          <p>
            {SITE_CONFIG.qualifications} · {SITE_CONFIG.registrationNo}
          </p>
          <p>Unhurried online sessions — built with minimal data collection.</p>
        </div>
      </div>
    </footer>
  );
}
