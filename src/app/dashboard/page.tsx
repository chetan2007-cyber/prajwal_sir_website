import type { Metadata } from "next";
import { CalendarClock, Trash2, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";

export const metadata: Metadata = {
  title: "My Dashboard",
  description: "View your session requests, profile settings, and data deletion controls.",
};

export default function UserDashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Personal Space"
        title="My Dashboard"
        description="Track your session requests, update your minimal profile, or delete your account at any time."
        aside={<Badge tone="sky">Phase 4 wires live Supabase Auth + RLS</Badge>}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8" aria-labelledby="my-requests-heading">
          <div className="flex items-center justify-between gap-4">
            <h2 id="my-requests-heading" className="font-serif text-2xl text-moss">
              My Session Requests
            </h2>
            <ButtonLink href="/request-session" variant="primary">
              New request
            </ButtonLink>
          </div>

          <Surface tone="bright" className="space-y-4 p-7">
            <div className="flex items-center gap-2.5 text-moss">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
              <p className="font-serif text-lg">No requests loaded yet</p>
            </div>
            <p className="text-sm leading-relaxed text-canopy/85">
              Once connected to Supabase Auth & Row Level Security in Phase 4,
              only your own session requests and status updates will appear
              here.
            </p>
          </Surface>
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <Surface tone="sand" className="space-y-3 p-6">
            <div className="flex items-center gap-2 text-moss">
              <User className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-xl">Profile</h2>
            </div>
            <p className="text-sm text-canopy/85">
              Minimal profile fields only (name, email, preferred language).
            </p>
            <Button variant="secondary" disabled className="w-full">
              Sign in required to edit
            </Button>
          </Surface>

          <Surface tone="mist" className="space-y-3 border-red-900/20 p-6">
            <div className="flex items-center gap-2 text-red-900">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-lg">Delete account & data</h2>
            </div>
            <p className="text-xs leading-relaxed text-canopy/80">
              In alignment with India&apos;s DPDP Act, signed-in users can
              permanently remove their account and session requests here.
            </p>
            <Button variant="ghost" disabled className="w-full">
              Available when signed in
            </Button>
          </Surface>
        </aside>
      </div>
    </div>
  );
}
