import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sessionRequestSchema } from "@/lib/validations";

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

  // Phase 4 connects this route to Supabase Postgres + authenticated user_id
  const requestId = `req_${crypto.randomUUID().slice(0, 8)}`;

  return NextResponse.json(
    {
      ok: true,
      requestId,
      persisted: false,
      note: "Validated on server; database persistence activates once Supabase env vars are configured in Phase 4.",
    },
    { status: 201 }
  );
}
