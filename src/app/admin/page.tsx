import type { Metadata } from "next";
import { ClipboardList, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PageIntro } from "@/components/ui/PageIntro";
import { Surface } from "@/components/ui/Surface";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Practitioner review space for managing incoming session requests.",
};

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Practitioner Portal"
        title="Admin Dashboard"
        description="Review incoming session requests, update scheduling status, and keep calm internal notes."
        aside={
          <Badge tone="moss">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Server-verified admin role (Phase 4)
          </Badge>
        }
      />

      <Surface tone="bright" className="space-y-4 p-8">
        <div className="flex items-center gap-2.5 text-moss">
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-serif text-2xl">Incoming Session Requests</h2>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-canopy/85">
          Phase 4 enforces strict server-side admin verification and Postgres
          Row Level Security so only authenticated practitioner accounts with the{" "}
          <code className="rounded bg-sand px-1.5 py-0.5 text-xs">admin</code>{" "}
          role can access this route or view client requests.
        </p>
      </Surface>
    </div>
  );
}
