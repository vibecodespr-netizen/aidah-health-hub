import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2, LogOut, RefreshCw, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Notice, PageHeader } from "@/components/site/parts";
import { supabase } from "@/lib/supabase";
import { canManage, getMyProfile, signIn, signOut, type Profile } from "@/lib/admin";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      ...seo("Admin", "Private admin area.").meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

type Row = Record<string, unknown>;

const TABS = [
  { id: "enquiries", label: "Enquiries", table: "enquiries" },
  { id: "reports", label: "Scam reports", table: "scam_reports" },
  { id: "questions", label: "Questions", table: "questions" },
  { id: "contacts", label: "Contact messages", table: "contact_messages" },
  { id: "newsletter", label: "Newsletter", table: "newsletter_subscribers" },
  { id: "clinics", label: "Clinics", table: "clinics" },
  { id: "social", label: "Social links", table: "social_links" },
] as const;

function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function refresh() {
    setLoading(true);
    setProfile(await getMyProfile());
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await signIn(email.trim(), password);
    setBusy(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setPassword("");
    await refresh();
  }

  async function onLogout() {
    await signOut();
    setProfile(null);
  }

  if (loading) {
    return (
      <div className="shell flex items-center gap-3 py-24 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" aria-hidden /> Loading…
      </div>
    );
  }

  if (!supabase) {
    return (
      <>
        <PageHeader eyebrow="Admin" title="Admin dashboard" lead="This area is private." />
        <div className="shell py-12">
          <Notice tone="warn" title="Supabase not configured">
            Add your Supabase URL and publishable key in <code>src/config/backend.ts</code>, then
            run <code>docs/supabase-setup.sql</code>.
          </Notice>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <PageHeader
          eyebrow="Admin"
          title="Sign in"
          lead="Private area for Aidah and authorised team members."
        />
        <div className="shell max-w-lg py-12">
          <form
            onSubmit={onLogin}
            className="space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="space-y-2">
              <Label htmlFor="ad-email">Email</Label>
              <Input
                id="ad-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ad-pass">Password</Label>
              <Input
                id="ad-pass"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
            {error ? (
              <Notice tone="warn" title="Could not sign in">
                {error}
              </Notice>
            ) : null}
            <Button type="submit" size="lg" disabled={busy}>
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden /> Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            After creating your user in Supabase, give yourself the admin role as shown in{" "}
            <code>docs/supabase-setup.sql</code>.
          </p>
        </div>
      </>
    );
  }

  if (!canManage(profile)) {
    return (
      <>
        <PageHeader
          eyebrow="Admin"
          title="No access"
          lead="You are signed in, but this account does not have an admin role."
        />
        <div className="shell py-12 space-y-4">
          <Notice tone="warn" title="Role required">
            Ask an admin to set your role to <code>admin</code>, <code>editor</code> or{" "}
            <code>reviewer</code> in the <code>profiles</code> table.
          </Notice>
          <p className="text-sm text-muted-foreground">Signed in as {profile.email}</p>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="size-4" aria-hidden /> Sign out
          </Button>
        </div>
      </>
    );
  }

  return <Dashboard profile={profile} onLogout={onLogout} />;
}

function Dashboard({ profile, onLogout }: { profile: Profile; onLogout: () => Promise<void> }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("enquiries");
  const active = TABS.find((t) => t.id === tab)!;
  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title="Dashboard"
        lead={`Signed in as ${profile.email} (${profile.role}).`}
      >
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="size-4" aria-hidden /> Sign out
          </Button>
        </div>
      </PageHeader>
      <div className="shell py-10">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                tab === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card hover:bg-accent",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-8">
          {tab === "social" ? (
            <SocialManager />
          ) : tab === "clinics" ? (
            <ClinicsManager />
          ) : (
            <SubmissionsTable key={active.table} table={active.table} title={active.label} />
          )}
        </div>
      </div>
    </>
  );
}

function SubmissionsTable({ table, title }: { table: string; title: string }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);

  async function load() {
    if (!supabase) return;
    setLoading(true);
    setMsg(null);
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    setLoading(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    setRows((data ?? []) as Row[]);
  }
  useEffect(() => {
    void load();
  }, [table]);

  async function setStatus(id: string, status: string) {
    if (!supabase) return;
    const { error } = await supabase.from(table).update({ status }).eq("id", id);
    if (error) {
      setMsg(error.message);
      return;
    }
    setRows((rs) => rs.map((r) => (r["id"] === id ? { ...r, status } : r)));
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl">{title}</h2>
        <Button variant="outline" size="sm" onClick={() => void load()}>
          <RefreshCw className="size-4" aria-hidden /> Refresh
        </Button>
      </div>
      {msg ? <p className="mt-3 text-sm text-destructive">{msg}</p> : null}
      {loading ? (
        <p className="mt-6 text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-muted-foreground">Nothing here yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/60 text-foreground">
              <tr>
                {Object.keys(rows[0] ?? {})
                  .filter((k) => !["id"].includes(k))
                  .slice(0, 8)
                  .map((k) => (
                    <th key={k} className="px-4 py-3 font-semibold whitespace-nowrap">
                      {k.replace(/_/g, " ")}
                    </th>
                  ))}
                <th className="px-4 py-3 font-semibold">action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const id = String(r["id"] ?? "");
                const keys = Object.keys(r)
                  .filter((k) => k !== "id")
                  .slice(0, 8);
                const status = String(r["status"] ?? "");
                return (
                  <tr key={id} className="border-t border-border align-top">
                    {keys.map((k) => (
                      <td key={k} className="px-4 py-3 max-w-xs whitespace-pre-wrap break-words">
                        {formatCell(r[k])}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      {status ? (
                        <select
                          value={status}
                          onChange={(e) => void setStatus(id, e.target.value)}
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-sm"
                        >
                          {statusOptions(table).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function statusOptions(table: string): string[] {
  if (table === "newsletter_subscribers") return ["active", "unsubscribed"];
  if (table === "scam_reports") return ["new", "reviewing", "closed"];
  if (table === "questions") return ["new", "reviewed", "answered", "archived"];
  return ["new", "reviewed", "archived"];
}

function formatCell(v: unknown): string {
  if (v === null || v === undefined) return "—";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (Array.isArray(v)) return v.join(", ");
  if (typeof v === "object") return JSON.stringify(v);
  const s = String(v);
  return s.length > 180 ? s.slice(0, 180) + "…" : s;
}

function SocialManager() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  async function load() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("social_links")
      .select("*")
      .order("sort_order", { ascending: true });
    setLoading(false);
    if (error) setMsg(error.message);
    else setRows((data ?? []) as Row[]);
  }
  useEffect(() => {
    void load();
  }, []);
  async function save(row: Row) {
    if (!supabase) return;
    const { error } = await supabase
      .from("social_links")
      .update({ handle: row["handle"], url: row["url"], confirmed: row["confirmed"] })
      .eq("id", row["id"]);
    setMsg(error ? error.message : "Saved.");
  }
  if (loading) return <p className="text-muted-foreground">Loading…</p>;
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl">Official social links</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Only links marked confirmed and with a real https URL appear on the public site.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void load()}>
          <RefreshCw className="size-4" aria-hidden /> Refresh
        </Button>
      </div>
      {msg ? <p className="text-sm text-muted-foreground">{msg}</p> : null}
      {rows.length === 0 ? (
        <p className="text-muted-foreground">
          No social link rows yet. Add them in Supabase Table Editor (table:{" "}
          <code>social_links</code>).
        </p>
      ) : (
        <div className="grid gap-4">
          {rows.map((r, i) => (
            <div
              key={String(r["id"])}
              className="rounded-xl border border-border bg-card p-5 space-y-3"
            >
              <p className="font-semibold">{String(r["platform"])}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1 text-sm">
                  <span className="font-medium">Handle</span>
                  <Input
                    value={String(r["handle"] ?? "")}
                    onChange={(e) =>
                      setRows((rs) =>
                        rs.map((x, j) => (j === i ? { ...x, handle: e.target.value } : x)),
                      )
                    }
                    className="h-10 rounded-lg"
                  />
                </label>
                <label className="space-y-1 text-sm">
                  <span className="font-medium">URL (https)</span>
                  <Input
                    value={String(r["url"] ?? "")}
                    onChange={(e) =>
                      setRows((rs) =>
                        rs.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)),
                      )
                    }
                    className="h-10 rounded-lg"
                  />
                </label>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={!!r["confirmed"]}
                  onChange={(e) =>
                    setRows((rs) =>
                      rs.map((x, j) => (j === i ? { ...x, confirmed: e.target.checked } : x)),
                    )
                  }
                  className="size-4 accent-[var(--primary)]"
                />{" "}
                Confirmed as official
              </label>
              <Button size="sm" onClick={() => void save(rows[i]!)}>
                Save
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function ClinicsManager() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  async function load() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("clinics")
      .select("*")
      .order("name", { ascending: true })
      .limit(200);
    setLoading(false);
    if (error) setMsg(error.message);
    else setRows((data ?? []) as Row[]);
  }
  useEffect(() => {
    void load();
  }, []);
  async function setVerification(row: Row, next: string) {
    if (!supabase) return;
    const patch: Row = {
      verification_status: next,
      last_verified_at:
        next === "verified" ? new Date().toISOString().slice(0, 10) : row["last_verified_at"],
    };
    const { error } = await supabase.from("clinics").update(patch).eq("id", row["id"]);
    if (error) {
      setMsg(error.message);
      return;
    }
    setRows((rs) => rs.map((r) => (r["id"] === row["id"] ? { ...r, ...patch } : r)));
  }
  async function togglePublished(row: Row) {
    if (!supabase) return;
    const next = row["status"] === "published" ? "draft" : "published";
    const { error } = await supabase.from("clinics").update({ status: next }).eq("id", row["id"]);
    if (error) {
      setMsg(error.message);
      return;
    }
    setRows((rs) => rs.map((r) => (r["id"] === row["id"] ? { ...r, status: next } : r)));
  }
  if (loading) return <p className="text-muted-foreground">Loading…</p>;
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl">Health directory</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Only verified, published facilities appear on the public site. Add/edit facility details
            in Supabase Table Editor.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void load()}>
          <RefreshCw className="size-4" aria-hidden /> Refresh
        </Button>
      </div>
      {msg ? <p className="text-sm text-muted-foreground">{msg}</p> : null}
      {rows.length === 0 ? (
        <p className="text-muted-foreground">No clinic listings yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                {["Name", "County", "Town", "Type", "Verification", "Status", "Actions"].map(
                  (h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={String(r["id"])} className="border-t border-border">
                  <td className="px-4 py-3 font-medium">{String(r["name"])}</td>
                  <td className="px-4 py-3">{String(r["county"])}</td>
                  <td className="px-4 py-3">{String(r["town"])}</td>
                  <td className="px-4 py-3">{String(r["facility_type"])}</td>
                  <td className="px-4 py-3">
                    <select
                      value={String(r["verification_status"] ?? "pending_verification")}
                      onChange={(e) => void setVerification(r, e.target.value)}
                      className="rounded-md border border-input bg-background px-2 py-1.5 text-sm"
                    >
                      {["pending_verification", "unverified", "verified"].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {r["last_verified_at"] ? (
                      <div className="mt-1 text-xs text-muted-foreground">
                        {String(r["last_verified_at"])}
                      </div>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">{String(r["status"])}</td>
                  <td className="px-4 py-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => void togglePublished(r)}>
                      {r["status"] === "published" ? "Unpublish" : "Publish"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
