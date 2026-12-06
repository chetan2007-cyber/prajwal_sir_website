"use client";

import { CalendarClock, LogOut, Trash2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TextField } from "@/components/ui/FormField";
import { Surface } from "@/components/ui/Surface";

export interface UserSessionRequest {
  id: string;
  preferred_language: string;
  preferred_window: string;
  brief_topic: string;
  status: "pending" | "reviewed" | "scheduled" | "archived";
  created_at: string;
}

interface UserDashboardClientProps {
  configured: boolean;
  initialProfile: {
    fullName: string;
    email: string;
    preferredLanguage: string;
  };
  requests: UserSessionRequest[];
}

export function UserDashboardClient({
  configured,
  initialProfile,
  requests,
}: UserDashboardClientProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialProfile.fullName);
  const [preferredLanguage, setPreferredLanguage] = useState(
    initialProfile.preferredLanguage
  );
  const [profileStatus, setProfileStatus] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileStatus("");
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, preferredLanguage }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setProfileStatus(json.error ?? "Unable to update profile.");
        return;
      }
      setProfileStatus("Profile saved.");
      router.refresh();
    } catch {
      setProfileStatus("Network error while updating profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  async function handleDeleteAccount() {
    setDeleting(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (res.ok) {
        router.push("/");
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-canopy/80">
          {configured
            ? `Signed in as ${initialProfile.email}`
            : "Preview mode: configure Supabase env vars to activate live accounts & RLS."}
        </p>
        {configured ? (
          <Button type="button" variant="ghost" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </Button>
        ) : null}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <section
          className="space-y-4 lg:col-span-8"
          aria-labelledby="my-requests-heading"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="my-requests-heading"
              className="font-serif text-2xl text-moss"
            >
              My Session Requests
            </h2>
            <ButtonLink href="/request-session" variant="primary">
              New request
            </ButtonLink>
          </div>

          {requests.length === 0 ? (
            <Surface tone="bright" className="space-y-3 p-7">
              <div className="flex items-center gap-2.5 text-moss">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
                <p className="font-serif text-lg">No requests yet</p>
              </div>
              <p className="text-sm leading-relaxed text-canopy/85">
                {configured
                  ? "Your own session requests will appear here once submitted."
                  : "Once Supabase is configured, only your own session requests will appear here under Postgres Row Level Security."}
              </p>
            </Surface>
          ) : (
            <div className="space-y-3">
              {requests.map((req) => (
                <Surface key={req.id} tone="bright" className="space-y-2 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-serif text-lg text-moss">
                      {req.preferred_window}
                    </p>
                    <Badge tone={req.status === "scheduled" ? "gold" : "sand"}>
                      {req.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-canopy/75">
                    Language: {req.preferred_language} · Submitted{" "}
                    {new Date(req.created_at).toLocaleDateString()}
                  </p>
                  <p className="text-sm leading-relaxed text-canopy/90">
                    {req.brief_topic}
                  </p>
                </Surface>
              ))}
            </div>
          )}
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <Surface tone="sand" className="space-y-4 p-6">
            <div className="flex items-center gap-2 text-moss">
              <User className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-xl">Profile</h2>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <TextField
                id="profile-name"
                label="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={!configured}
                required
              />
              <TextField
                id="profile-lang"
                label="Preferred language"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                disabled={!configured}
                placeholder="e.g., English"
              />
              {profileStatus ? (
                <p role="status" className="text-xs font-medium text-moss">
                  {profileStatus}
                </p>
              ) : null}
              <Button
                type="submit"
                variant="secondary"
                disabled={!configured || savingProfile}
                className="w-full"
              >
                {savingProfile ? "Saving..." : "Save profile"}
              </Button>
            </form>
          </Surface>

          <Surface tone="mist" className="space-y-3 border-red-900/20 p-6">
            <div className="flex items-center gap-2 text-red-900">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-serif text-lg">Delete account & data</h2>
            </div>
            <p className="text-xs leading-relaxed text-canopy/80">
              Permanently remove your account and associated session requests in
              alignment with India&apos;s DPDP Act.
            </p>
            {!confirmDelete ? (
              <Button
                type="button"
                variant="ghost"
                disabled={!configured}
                onClick={() => setConfirmDelete(true)}
                className="w-full"
              >
                Delete my account
              </Button>
            ) : (
              <div className="space-y-2 rounded-xl border border-red-900/25 bg-red-50/70 p-3">
                <p className="text-xs font-medium text-red-900">
                  This permanently deletes your profile and requests.
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    disabled={deleting}
                    onClick={() => void handleDeleteAccount()}
                    className="flex-1 bg-red-800 hover:bg-red-900"
                  >
                    {deleting ? "Deleting..." : "Confirm delete"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </Surface>
        </aside>
      </div>
    </div>
  );
}
