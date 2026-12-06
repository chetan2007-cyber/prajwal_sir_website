import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "How Online Sessions Work",
  description:
    "Four calm steps from requesting a session to meeting privately online.",
};

const STEPS = [
  {
    step: "01",
    title: "Send a brief request",
    body: "Share your name, email, preferred language, and a time window that feels gentle in your week. There are no intrusive forms or medical history uploads at sign-up.",
  },
  {
    step: "02",
    title: "Personal review & confirmation",
    body: "Your request is reviewed directly by the practitioner. You receive a clear reply with available times, fee details, and simple preparation notes.",
  },
  {
    step: "03",
    title: "A quiet video space",
    body: "Before we meet, you receive a private video link. You only need a stable connection, earphones if helpful, and a corner where you feel comfortable speaking freely.",
  },
  {
    step: "04",
    title: "Steady pacing from session to session",
    body: "At the close of your first meeting, you decide together if and how often you would like to continue—never locked into subscriptions or pressure.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Online Process"
        title="Simple, unhurried steps from your first note to meeting online."
        description="Everything is designed to keep administrative friction low and privacy clear."
      />

      <div className="space-y-6">
        {STEPS.map((item, idx) => (
          <Surface
            key={item.step}
            tone={idx % 2 === 0 ? "bright" : "sand"}
            className="grid items-baseline gap-4 p-7 sm:grid-cols-12 sm:p-9"
          >
            <p className="font-serif text-3xl text-moss/90 sm:col-span-2">
              {item.step}
            </p>
            <div className="space-y-2 sm:col-span-10">
              <h2 className="font-serif text-2xl text-moss">{item.title}</h2>
              <p className="max-w-2xl text-base leading-relaxed text-canopy/88">
                {item.body}
              </p>
            </div>
          </Surface>
        ))}
      </div>

      <OrganicDivider className="my-12" />

      <Surface tone="sky" className="grid gap-6 p-7 sm:grid-cols-12 sm:p-9">
        <div className="space-y-2 sm:col-span-8">
          <h2 className="font-serif text-2xl text-moss">
            Preparing your space
          </h2>
          <p className="text-sm leading-relaxed text-canopy/90">
            Session length: {SITE_CONFIG.sessionLength} · Languages:{" "}
            {SITE_CONFIG.languages}. Having water nearby, silencing background
            alerts, and allowing five quiet minutes before and after your call
            often helps the session settle gently.
          </p>
        </div>
        <div className="flex items-center sm:col-span-4 sm:justify-end">
          <ButtonLink href="/request-session" variant="primary" size="lg">
            Request a session
          </ButtonLink>
        </div>
      </Surface>
    </div>
  );
}
