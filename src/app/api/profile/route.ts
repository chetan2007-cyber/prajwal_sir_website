import { NextResponse } from "next/server";
import { getServerAuthContext } from "@/lib/auth/guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { profileUpdateSchema } from "@/lib/validations";

export async function PATCH(request: Request) {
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile data." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Unavailable." }, { status: 503 });
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
      preferred_language: parsed.data.preferredLanguage,
    })
    .eq("id", ctx.user.id);

  if (error) {
    return NextResponse.json(
      { error: "Could not update profile." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
