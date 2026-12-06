import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  from: vi.fn(),
  getServerAuthContext: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createServerSupabaseClient: vi.fn(async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.from,
  })),
  createAdminSupabaseClient: vi.fn(() => null),
}));

vi.mock("@/lib/auth/guards", () => ({
  getServerAuthContext: mocks.getServerAuthContext,
}));

import { GET as getSessionRequests } from "@/app/api/session-requests/route";
import { PATCH as patchAdminRequest } from "@/app/api/admin/session-requests/[id]/route";
import { PATCH as patchProfile } from "@/app/api/profile/route";
import { DELETE as deleteAccount } from "@/app/api/account/route";

describe("Authorization, Rate Limiting, and Cross-User Data Isolation", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("enforces sliding-window rate limits per key", async () => {
    const key = `test-rl-${Date.now()}`;
    const r1 = await checkRateLimit(key, 2, 60);
    const r2 = await checkRateLimit(key, 2, 60);
    const r3 = await checkRateLimit(key, 2, 60);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
    expect(r3.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("blocks unauthenticated GET /api/session-requests", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null } });
    const res = await getSessionRequests();
    expect(res.status).toBe(401);
  });

  it("scopes GET /api/session-requests strictly to authenticated user.id (user A cannot read user B)", async () => {
    const eqMock = vi.fn().mockReturnValue({
      order: vi.fn().mockResolvedValue({
        data: [{ id: "req-a", user_id: "user-a", full_name: "User A" }],
        error: null,
      }),
    });
    const selectMock = vi.fn().mockReturnValue({ eq: eqMock });
    mocks.from.mockReturnValue({ select: selectMock });
    mocks.getUser.mockResolvedValue({ data: { user: { id: "user-a" } } });

    const res = await getSessionRequests();
    expect(res.status).toBe(200);
    expect(eqMock).toHaveBeenCalledWith("user_id", "user-a");
    expect(eqMock).not.toHaveBeenCalledWith("user_id", "user-b");
  });

  it("blocks non-admin users from PATCH /api/admin/session-requests/[id] with 403", async () => {
    mocks.getServerAuthContext.mockResolvedValue({
      configured: true,
      user: { id: "user-a", email: "a@example.com" },
      profile: { id: "user-a", role: "user" },
    });

    const req = new Request("http://localhost:3000/api/admin/session-requests/11111111-1111-1111-1111-111111111111", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "scheduled", practitionerNote: "ok" }),
    });

    const res = await patchAdminRequest(req, {
      params: Promise.resolve({ id: "11111111-1111-1111-1111-111111111111" }),
    });
    expect(res.status).toBe(403);
  });

  it("blocks unauthenticated PATCH /api/profile and DELETE /api/account", async () => {
    mocks.getServerAuthContext.mockResolvedValue({
      configured: true,
      user: null,
      profile: null,
    });

    const profileRes = await patchProfile(
      new Request("http://localhost:3000/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "Hack", preferredLanguage: "En" }),
      })
    );
    expect(profileRes.status).toBe(401);

    const deleteRes = await deleteAccount();
    expect(deleteRes.status).toBe(401);
  });

  it("verifies SQL migration enforces RLS, force RLS, role escalation guard, and per-user isolation", () => {
    const sqlPath = path.resolve(
      process.cwd(),
      "supabase/migrations/001_initial_schema.sql"
    );
    const sql = fs.readFileSync(sqlPath, "utf8");

    expect(sql).toContain("alter table public.profiles enable row level security");
    expect(sql).toContain("alter table public.profiles force row level security");
    expect(sql).toContain("alter table public.session_requests enable row level security");
    expect(sql).toContain("alter table public.session_requests force row level security");
    expect(sql).toContain("alter table public.contact_messages enable row level security");
    expect(sql).toContain("user_id = auth.uid()");
    expect(sql).toContain("prevent_role_escalation");
  });
});
