import { NextResponse } from "next/server";
import { getServerAuthContext } from "@/lib/auth/guards";
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
} from "@/lib/supabase/server";

export async function DELETE() {
  const ctx = await getServerAuthContext();
  if (!ctx.configured) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }
  if (!ctx.user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = await createServerSupabaseClient();
  const adminClient = createAdminSupabaseClient();

  // Delete user's own session requests first
  if (supabase) {
    await supabase
      .from("session_requests")
      .delete()
      .eq("user_id", ctx.user.id);
  }

  if (adminClient) {
    const { error } = await adminClient.auth.admin.deleteUser(ctx.user.id);
    if (error) {
      return NextResponse.json(
        { error: "Unable to complete account deletion." },
        { status: 500 }
      );
    }
  } else if (supabase) {
    // Fallback if service role key is unavailable: remove profile row & sign out
    await supabase.from("profiles").delete().eq("id", ctx.user.id);
  }

  if (supabase) {
    await supabase.auth.signOut();
  }

  return NextResponse.json({ ok: true });
}
