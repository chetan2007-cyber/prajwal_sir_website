import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PageIntro } from "@/components/ui/PageIntro";
import {
  AdminDashboardClient,
  type AdminSessionRequest,
} from "@/components/dashboard/AdminDashboardClient";
import { requireAdminOrRedirect } from "@/lib/auth/guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Practitioner review space for managing incoming session requests.",
};

export default async function AdminDashboardPage() {
  const ctx = await requireAdminOrRedirect();
  let requests: AdminSessionRequest[] = [];

  if (ctx.configured && ctx.profile?.role === "admin") {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("session_requests")
        .select(
          "id, full_name, email, preferred_language, preferred_window, brief_topic, status, practitioner_note, created_at"
        )
        .order("created_at", { ascending: false });
      requests = (data as AdminSessionRequest[] | null) ?? [];
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Practitioner Portal"
        title="Admin Dashboard"
        description="Review incoming session requests, update scheduling status, and keep calm internal notes."
        aside={
          <Badge tone="moss">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Server-verified admin role
          </Badge>
        }
      />

      <AdminDashboardClient
        configured={ctx.configured}
        initialRequests={requests}
      />
    </div>
  );
}
