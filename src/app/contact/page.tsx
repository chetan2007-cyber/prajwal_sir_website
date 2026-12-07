import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { BotanicalOrnament } from "@/components/ui/BotanicalOrnament";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write with any questions before requesting an online session.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Reach Out"
        title="Send a quiet note"
        description="Have a question before requesting a session? Write below and we will reply thoughtfully."
        aside={<BotanicalOrnament variant="ripple" className="hidden h-14 w-36 lg:block" />}
      />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ContactForm />
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <Surface tone="sand" className="space-y-4 p-6 text-sm">
            <h2 className="font-serif text-xl text-moss">Direct details</h2>
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
              <div>
                <p className="font-semibold text-moss">Email</p>
                <p className="text-canopy/85">{SITE_CONFIG.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
              <div>
                <p className="font-semibold text-moss">Phone</p>
                <p className="text-canopy/85">{SITE_CONFIG.phone}</p>
              </div>
            </div>
          </Surface>

          <Surface tone="sky" className="space-y-2 p-6 text-sm">
            <h2 className="font-serif text-lg text-moss">
              Immediate Support
            </h2>
            <p className="leading-relaxed text-canopy/88">
              {SITE_CONFIG.helpline.note}
            </p>
          </Surface>
        </aside>
      </div>
    </div>
  );
}
