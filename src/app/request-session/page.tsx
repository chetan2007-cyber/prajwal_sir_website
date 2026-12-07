import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { RequestSessionForm } from "@/components/forms/RequestSessionForm";
import { getServerAuthContext } from "@/lib/auth/guards";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request a Session",
  description:
    "Request a calm 1:1 online session with minimal personal data and clear consent.",
};

export default async function RequestSessionPage() {
  const ctx = await getServerAuthContext();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Begin Gently"
        title="Request an online session"
        description="Share a preferred time and a short note. No lengthy forms, no medical records at sign-up, and no commitment before we speak."
        aside={<BotanicalOrnament variant="sprig" className="hidden h-16 w-28 lg:block" />}
      />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RequestSessionForm
            defaultName={ctx.profile?.fullName ?? ""}
            defaultEmail={ctx.profile?.email ?? ctx.user?.email ?? ""}
          />
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <Surface tone="sand" className="space-y-3 p-6 text-sm">
            <h2 className="font-serif text-xl text-moss">Session overview</h2>
            <p className="text-canopy/85">
              <strong>Format:</strong> Online video only
            </p>
            <p className="text-canopy/85">
              <strong>Duration:</strong> {SITE_CONFIG.sessionLength}
            </p>
            <p className="text-canopy/85">
              <strong>Languages:</strong> {SITE_CONFIG.languages}
            </p>
            <p className="text-canopy/85">
              <strong>Contribution:</strong> {SITE_CONFIG.sessionFees}
            </p>
          </Surface>

          <Surface tone="sky" className="space-y-3 p-6 text-sm">
            <h2 className="font-serif text-lg text-moss">
              Need immediate support?
            </h2>
            <p className="leading-relaxed text-canopy/88">
              {SITE_CONFIG.helpline.note}
            </p>
            <a
              href="tel:14416"
              className="inline-flex items-center gap-1.5 font-semibold text-moss underline underline-offset-4"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Tele-MANAS {SITE_CONFIG.helpline.number}
            </a>
          </Surface>
        </aside>
      </div>
    </div>
  );
}
