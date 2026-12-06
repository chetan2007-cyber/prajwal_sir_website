import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { sessionRequestSchema } from "@/lib/validations";

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  // RLS strictly restricts non-admin users to rows where user_id = auth.uid()
  const { data, error } = await supabase
    .from("session_requests")
    .select(
      "id, full_name, email, preferred_language, preferred_window, brief_topic, status, created_at"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Unable to load session requests." },
      { status: 500 }
    );
  }

  return NextResponse.json({ requests: data ?? [] });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = await checkRateLimit(`session-req:${ip}`, 8, 600);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests right now. Please wait a few minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = sessionRequestSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { error: "Please review the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    const requestId = `req_${crypto.randomUUID().slice(0, 8)}`;
    return NextResponse.json(
      {
        ok: true,
        requestId,
        persisted: false,
      },
      { status: 201 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("session_requests")
    .insert({
      user_id: user?.id ?? null,
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      preferred_language: parsed.data.preferredLanguage,
      preferred_window: parsed.data.preferredWindow,
      brief_topic: parsed.data.briefTopic,
      is_adult_confirmed: parsed.data.isAdultConfirmed,
      consent_accepted: parsed.data.consentAccepted,
      non_emergency_acknowledged: parsed.data.nonEmergencyAcknowledged,
    })
    .select("id")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Unable to save your session request right now." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      requestId: data.id,
      persisted: true,
    },
    { status: 201 }
  );
}
