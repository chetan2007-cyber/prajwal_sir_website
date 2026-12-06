import { NextResponse } from "next/server";
import { getServerAuthContext } from "@/lib/auth/guards";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { sessionStatusUpdateSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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
  if (ctx.profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid request ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = sessionStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database client unavailable." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("session_requests")
    .update({
      status: parsed.data.status,
      practitioner_note: parsed.data.practitionerNote,
    })
    .eq("id", id)
    .select(
      "id, full_name, email, preferred_language, preferred_window, brief_topic, status, practitioner_note, created_at"
    )
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Unable to update request." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, request: data });
}
