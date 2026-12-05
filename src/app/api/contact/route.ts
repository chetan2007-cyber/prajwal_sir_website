import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = await checkRateLimit(`contact:${ip}`, 6, 600);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes." },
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

  const parsed = contactFormSchema.safeParse(body);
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

  return NextResponse.json({ ok: true }, { status: 201 });
}
