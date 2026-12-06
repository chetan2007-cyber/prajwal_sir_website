import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { PageIntro } from "@/components/ui/PageIntro";
import {
  UserDashboardClient,
  type UserSessionRequest,
} from "@/components/dashboard/UserDashboardClient";
import { requireUserOrRedirect } from "@/lib/auth/guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Dashboard",
  description:
    "View your session requests, update profile preferences, or delete your account.",
};

export default async function UserDashboardPage() {
  const ctx = await requireUserOrRedirect("/dashboard");
  let requests: UserSessionRequest[] = [];

  if (ctx.configured && ctx.user) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("session_requests")
        .select(
          "id, preferred_language, preferred_window, brief_topic, status, created_at"
        )
        .eq("user_id", ctx.user.id)
        .order("created_at", { ascending: false });
      requests = (data as UserSessionRequest[] | null) ?? [];
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <PageIntro
        eyebrow="Personal Space"
        title="My Dashboard"
        description="Track your session requests, update your minimal profile, or delete your account at any time."
        aside={
          <Badge tone={ctx.configured ? "sage" : "sky"}>
            {ctx.configured ? "RLS Protected Session" : "Env Vars Pending"}
          </Badge>
        }
      />

      <UserDashboardClient
        configured={ctx.configured}
        initialProfile={{
          fullName: ctx.profile?.fullName ?? "",
          email: ctx.profile?.email ?? ctx.user?.email ?? "",
          preferredLanguage: ctx.profile?.preferredLanguage ?? "",
        }}
        requests={requests}
      />
    </div>
  );
}
