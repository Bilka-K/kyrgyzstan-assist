import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { usePlaces } from "@/hooks/use-places";
import { CATEGORY_META, CATEGORY_ORDER } from "@/data/places";
import type { MedicalPlace, PlaceCategory } from "@/types";
import { useI18n } from "@/i18n";
import { detectCategory, geocodeAddress } from "@/lib/category-detect";
import { toast } from "sonner";
import { Loader2, LogOut, MapPin, Pencil, Plus, Search, Sparkles, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Admin — Tez Jardam" }] }),
});

type Draft = Omit<MedicalPlace, "id"> & { id?: string };

const empty: Draft = {
  name: "", category: "hospital", address: "", phone: "",
  lat: 42.8746, lng: 74.5698, city: "Бишкек", openNow: true, hours: "Круглосуточно",
};

const pinIcon = L.divIcon({
  className: "",
  html: `<div style="background:#dc2626" class="h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white shadow-[0_2px_8px_rgba(0,0,0,0.4)]"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function ClickPicker({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) });
  return null;
}

function FlyTo({ pos }: { pos: [number, number] | null }) {
  const map = useMap();
  useEffect(() => { if (pos) map.flyTo(pos, 15, { duration: 0.8 }); }, [pos, map]);
  return null;
}

function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const { t } = useI18n();

  if (loading) {
    return <div className="grid h-64 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }
  if (!user) return <AuthForm />;
  if (!isAdmin) return (
    <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6 text-center">
      <p className="text-sm text-muted-foreground">{t("admin.notAdmin")}</p>
      <p className="mt-2 text-xs text-muted-foreground">User ID: <code className="font-mono">{user.id}</code></p>
      <button
        onClick={() => supabase.auth.signOut()}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium hover:bg-accent"
      >
        <LogOut className="h-4 w-4" /> {t("admin.signOut")}
      </button>
    </div>
  );
  return <PlacesAdmin />;
}

function AuthForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success(t("admin.signIn"));
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Check your email to confirm.");
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-1 text-2xl font-semibold tracking-tight">{t("admin.title")}</h1>
      <p className="mb-6 text-sm text-muted-foreground">{t("admin.login")}</p>
      <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-5">
        <div>
          <label className="text-xs font-medium text-muted-foreground">{t("admin.email")}</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-emergency" />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground">{t("admin.password")}</label>
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-emergency" />
        </div>
        <button type="submit" disabled={busy}
          className="w-full rounded-xl bg-emergency px-4 py-2.5 text-sm font-semibold text-emergency-foreground shadow-emergency disabled:opacity-50">
          {busy ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : (mode === "signin" ? t("admin.signIn") : t("admin.signUp"))}
        </button>
        <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="w-full text-xs text-muted-foreground hover:text-foreground">
          {mode === "signin" ? `→ ${t("admin.signUp")}` : `→ ${t("admin.signIn")}`}
        </button>
      </form>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        После регистрации админ должен присвоить роль <code className="font-mono">admin</code> в таблице user_roles.
      </p>
    </div>
  );
}

function PlacesAdmin() {
  const { t } = useI18n();
  const { places, reload, loading } = usePlaces();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    const payload = {
      name: draft.name, category: draft.category, address: draft.address, phone: draft.phone,
      lat: Number(draft.lat), lng: Number(draft.lng), city: draft.city,
      open_now: draft.openNow, hours: draft.hours,
    };
    const { error } = draft.id
      ? await supabase.from("places").update(payload).eq("id", draft.id)
      : await supabase.from("places").insert(payload);
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setDraft(null);
    reload();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("places").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    reload();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{t("admin.title")}</h1>
          <p className="text-sm text-muted-foreground">{places.length} {t("map.found")}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setDraft({ ...empty })}
            className="inline-flex items-center gap-2 rounded-full bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground shadow-emergency">
            <Plus className="h-4 w-4" /> {t("admin.add")}
          </button>
          <button onClick={() => supabase.auth.signOut()}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent">
            <LogOut className="h-4 w-4" /> {t("admin.signOut")}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid h-32 place-items-center"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5 hidden md:table-cell">City</th>
                <th className="px-4 py-2.5 hidden lg:table-cell">Phone</th>
                <th className="px-4 py-2.5 w-24"></th>
              </tr>
            </thead>
            <tbody>
              {places.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-4 py-2.5 font-medium">{p.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{t(CATEGORY_META[p.category].labelKey)}</td>
                  <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">{p.city}</td>
                  <td className="px-4 py-2.5 text-muted-foreground hidden lg:table-cell">{p.phone}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex gap-1.5">
                      <button onClick={() => setDraft({ ...p })} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-accent" aria-label={t("admin.edit")}>
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => remove(p.id)} className="grid h-8 w-8 place-items-center rounded-lg text-emergency hover:bg-emergency/10" aria-label={t("admin.delete")}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {draft && (
        <div className="fixed inset-0 z-[2000] grid place-items-center bg-background/70 p-4 backdrop-blur-md" onClick={() => !busy && setDraft(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg space-y-3 rounded-2xl border border-border bg-card p-5 shadow-elevated">
            <h2 className="text-lg font-semibold">{draft.id ? t("admin.edit") : t("admin.add")}</h2>
            <Field label="Name"><input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inputCls} /></Field>
            <Field label="Category">
              <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as PlaceCategory })} className={inputCls}>
                {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{t(CATEGORY_META[c].labelKey)}</option>)}
              </select>
            </Field>
            <Field label="Address"><input value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} className={inputCls} /></Field>
            <Field label="Phone"><input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} className={inputCls} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Lat"><input type="number" step="0.0001" value={draft.lat} onChange={(e) => setDraft({ ...draft, lat: parseFloat(e.target.value) })} className={inputCls} /></Field>
              <Field label="Lng"><input type="number" step="0.0001" value={draft.lng} onChange={(e) => setDraft({ ...draft, lng: parseFloat(e.target.value) })} className={inputCls} /></Field>
            </div>
            <Field label="City"><input value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} className={inputCls} /></Field>
            <Field label="Hours"><input value={draft.hours} onChange={(e) => setDraft({ ...draft, hours: e.target.value })} className={inputCls} /></Field>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={draft.openNow} onChange={(e) => setDraft({ ...draft, openNow: e.target.checked })} />
              Open now
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setDraft(null)} disabled={busy} className="rounded-xl border border-border bg-background px-4 py-2 text-sm hover:bg-accent">{t("admin.cancel")}</button>
              <button onClick={save} disabled={busy} className="rounded-xl bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground shadow-emergency disabled:opacity-50">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : t("admin.save")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const inputCls = "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-emergency";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}