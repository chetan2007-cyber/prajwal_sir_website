import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";
import { FaqList } from "@/components/faq/FaqList";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about online sessions, privacy, eligibility, and fees.",
};

const FAQ_ITEMS = [
  {
    q: "Are sessions available in person?",
    a: "At this time, all sessions are held online only. This allows quiet, consistent scheduling without commute stress.",
  },
  {
    q: "Who can request a session?",
    a: `Sessions are currently offered to adults aged ${SITE_CONFIG.minimumAge} and above (${SITE_CONFIG.audience}).`,
  },
  {
    q: "Do I need to share my medical history when signing up?",
    a: "No. We deliberately collect only the minimum details needed to respond to your request—never sensitive medical records during sign-up.",
  },
  {
    q: "How long is each session and what are the fees?",
    a: `Session length: ${SITE_CONFIG.sessionLength}. Fees: ${SITE_CONFIG.sessionFees}. Languages offered: ${SITE_CONFIG.languages}.`,
  },
  {
    q: "What if I am experiencing an urgent crisis?",
    a: `${SITE_CONFIG.helpline.note} Tele-MANAS is free and available 24/7 at ${SITE_CONFIG.helpline.number} (or ${SITE_CONFIG.helpline.alternateNumber}).`,
  },
  {
    q: "Can I delete my account and personal data?",
    a: "Yes. Signed-in users can request or perform immediate account deletion from their dashboard at any time, in alignment with India's DPDP Act principles.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Questions & Clarity"
        title="Frequently asked questions"
        description="Plain answers on how online care works, what data is kept, and what to expect."
      />

      <FaqList items={FAQ_ITEMS} />

      <Surface tone="sand" className="mt-12 flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="font-serif text-xl text-moss">Still wondering?</h2>
          <p className="text-sm text-canopy/85">
            Send a brief note anytime before committing to a session.
          </p>
        </div>
        <ButtonLink href="/contact" variant="primary">
          Contact the practice
        </ButtonLink>
      </Surface>
    </div>
  );
}
