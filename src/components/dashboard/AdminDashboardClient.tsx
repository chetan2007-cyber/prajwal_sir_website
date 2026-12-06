"use client";

import { ClipboardList, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";

export interface AdminSessionRequest {
  id: string;
  full_name: string;
  email: string;
  preferred_language: string;
  preferred_window: string;
  brief_topic: string;
  status: "pending" | "reviewed" | "scheduled" | "archived";
  practitioner_note: string;
  created_at: string;
}

interface AdminDashboardClientProps {
  configured: boolean;
  initialRequests: AdminSessionRequest[];
}

const STATUS_OPTIONS = ["pending", "reviewed", "scheduled", "archived"] as const;

export function AdminDashboardClient({
  configured,
  initialRequests,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [requests, setRequests] = useState<AdminSessionRequest[]>(initialRequests);
  const [filter, setFilter] = useState<string>("all");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  async function handleUpdate(
    id: string,
    status: AdminSessionRequest["status"],
    practitionerNote: string
  ) {
    setSavingId(id);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/session-requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, practitionerNote }),
      });
      const json = (await res.json()) as {
        error?: string;
        request?: AdminSessionRequest;
      };
      if (!res.ok || !json.request) {
        setFeedback(json.error ?? "Unable to update request.");
        return;
      }
      setRequests((prev) =>
        prev.map((item) => (item.id === id ? json.request! : item))
      );
      setFeedback("Request updated.");
    } catch {
      setFeedback("Network error while updating request.");
    } finally {
      setSavingId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const visible =
    filter === "all"
      ? requests
      : requests.filter((item) => item.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {["all", ...STATUS_OPTIONS].map((statusKey) => (
            <button
              key={statusKey}
              type="button"
              onClick={() => setFilter(statusKey)}
              className={`min-h-10 rounded-full px-4 text-xs font-semibold capitalize transition-colors ${
                filter === statusKey
                  ? "bg-moss text-mist"
                  : "border border-moss/20 bg-mist-bright text-moss hover:bg-sand/60"
              }`}
            >
              {statusKey}
            </button>
          ))}
        </div>

        {configured ? (
          <Button type="button" variant="ghost" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </Button>
        ) : null}
      </div>

      {feedback ? (
        <p role="status" className="text-sm font-medium text-moss">
          {feedback}
        </p>
      ) : null}

      {!configured ? (
        <Surface tone="bright" className="space-y-3 p-8">
          <div className="flex items-center gap-2 text-moss">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-serif text-xl">Database not configured yet</h2>
          </div>
          <p className="text-sm leading-relaxed text-canopy/85">
            Once Supabase environment variables and the SQL migration are
            applied, server-verified practitioner admins will view and manage all
            incoming session requests here.
          </p>
        </Surface>
      ) : visible.length === 0 ? (
        <Surface tone="bright" className="p-8 text-sm text-canopy/80">
          No session requests match this filter.
        </Surface>
      ) : (
        <div className="space-y-4">
          {visible.map((req) => (
            <AdminRequestRow
              key={req.id}
              item={req}
              saving={savingId === req.id}
              onSave={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AdminRequestRow({
  item,
  saving,
  onSave,
}: {
  item: AdminSessionRequest;
  saving: boolean;
  onSave: (
    id: string,
    status: AdminSessionRequest["status"],
    note: string
  ) => Promise<void>;
}) {
  const [status, setStatus] = useState(item.status);
  const [note, setNote] = useState(item.practitioner_note);

  return (
    <Surface tone="bright" className="space-y-4 p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl text-moss">{item.full_name}</h3>
          <p className="text-xs text-canopy/75">
            {item.email} · {item.preferred_language} · {item.preferred_window} ·{" "}
            {new Date(item.created_at).toLocaleString()}
          </p>
        </div>
        <Badge tone={status === "scheduled" ? "gold" : "sand"}>{status}</Badge>
      </div>

      <p className="text-sm leading-relaxed text-canopy/90">
        {item.brief_topic}
      </p>

      <div className="grid gap-3 border-t border-moss/12 pt-4 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <label
            htmlFor={`status-${item.id}`}
            className="mb-1 block text-xs font-semibold text-moss"
          >
            Status
          </label>
          <select
            id={`status-${item.id}`}
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as AdminSessionRequest["status"])
            }
            className="w-full rounded-xl border border-moss/25 bg-mist px-3 py-2.5 text-sm text-canopy"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-7">
          <label
            htmlFor={`note-${item.id}`}
            className="mb-1 block text-xs font-semibold text-moss"
          >
            Internal practitioner note
          </label>
          <input
            id={`note-${item.id}`}
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional scheduling note..."
            className="w-full rounded-xl border border-moss/25 bg-mist px-3 py-2.5 text-sm text-canopy"
          />
        </div>

        <div className="flex items-end sm:col-span-2">
          <Button
            type="button"
            variant="primary"
            disabled={saving}
            onClick={() => void onSave(item.id, status, note)}
            className="w-full"
          >
            {saving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </Surface>
  );
}
