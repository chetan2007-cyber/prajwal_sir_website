import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface AuthContext {
  configured: boolean;
  user: {
    id: string;
    email: string;
  } | null;
  profile: {
    id: string;
    fullName: string;
    email: string;
    preferredLanguage: string;
    role: "user" | "admin";
  } | null;
}

/**
 * Server-side auth & role inspection.
 * Always calls supabase.auth.getUser() (verified against Supabase Auth server)
 * and reads role from public.profiles on the server.
 */
export async function getServerAuthContext(): Promise<AuthContext> {
  const { configured } = getSupabaseConfig();
  if (!configured) {
    return { configured: false, user: null, profile: null };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { configured: false, user: null, profile: null };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { configured: true, user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, email, preferred_language, role")
    .eq("id", user.id)
    .single();

  return {
    configured: true,
    user: {
      id: user.id,
      email: user.email ?? "",
    },
    profile: profile
      ? {
          id: profile.id,
          fullName: profile.full_name ?? "",
          email: profile.email ?? user.email ?? "",
          preferredLanguage: profile.preferred_language ?? "",
          role: profile.role === "admin" ? "admin" : "user",
        }
      : {
          id: user.id,
          fullName: "",
          email: user.email ?? "",
          preferredLanguage: "",
          role: "user",
        },
  };
}

/**
 * Enforces an authenticated user on protected pages.
 * Redirects to /login when Supabase is configured and no valid user session exists.
 */
export async function requireUserOrRedirect(nextPath = "/dashboard") {
  const ctx = await getServerAuthContext();
  if (ctx.configured && !ctx.user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return ctx;
}

/**
 * Enforces server-verified admin role on /admin.
 */
export async function requireAdminOrRedirect() {
  const ctx = await getServerAuthContext();
  if (ctx.configured && !ctx.user) {
    redirect("/login?next=/admin");
  }
  if (ctx.configured && ctx.profile?.role !== "admin") {
    redirect("/dashboard");
  }
  return ctx;
}
