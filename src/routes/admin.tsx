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
        <PlaceEditor
          draft={draft}
          busy={busy}
          onClose={() => !busy && setDraft(null)}
          onChange={setDraft}
          onSave={save}
        />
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

function PlaceEditor({
  draft, busy, onChange, onSave, onClose,
}: {
  draft: Draft;
  busy: boolean;
  onChange: (d: Draft) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const [flyPos, setFlyPos] = useState<[number, number] | null>(null);
  const [autoCat, setAutoCat] = useState(!draft.id);

  const handleName = (name: string) => {
    if (autoCat) {
      const cat = detectCategory(name);
      onChange({ ...draft, name, category: cat });
    } else {
      onChange({ ...draft, name });
    }
  };

  const handlePick = (lat: number, lng: number) => {
    onChange({ ...draft, lat, lng });
  };

  const runSearch = async () => {
    if (!search.trim()) return;
    setSearching(true);
    const hit = await geocodeAddress(search);
    setSearching(false);
    if (!hit) { toast.error(t("admin.notFound")); return; }
    onChange({ ...draft, lat: hit.lat, lng: hit.lng, address: draft.address || hit.display.split(",").slice(0, 3).join(",") });
    setFlyPos([hit.lat, hit.lng]);
  };

  return (
    <div className="fixed inset-0 z-[2000] grid place-items-center bg-background/70 p-4 backdrop-blur-md" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="grid w-full max-w-4xl gap-4 rounded-2xl border border-border bg-card p-5 shadow-elevated lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">{draft.id ? t("admin.edit") : t("admin.add")}</h2>

          <Field label="Название">
            <input
              value={draft.name}
              onChange={(e) => handleName(e.target.value)}
              placeholder="Аптека Неман / Стоматология Smile…"
              className={inputCls}
            />
          </Field>

          <Field label="Категория">
            <div className="flex items-center gap-2">
              <select
                value={draft.category}
                onChange={(e) => { setAutoCat(false); onChange({ ...draft, category: e.target.value as PlaceCategory }); }}
                className={inputCls}
                style={{ borderLeft: `4px solid ${CATEGORY_META[draft.category].color}` }}
              >
                {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{t(CATEGORY_META[c].labelKey)}</option>)}
              </select>
            </div>
            {autoCat && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Sparkles className="h-3 w-3" /> {t("admin.auto")}
              </p>
            )}
          </Field>

          <Field label="Адрес">
            <input value={draft.address} onChange={(e) => onChange({ ...draft, address: e.target.value })} className={inputCls} />
          </Field>

          <Field label="Телефон">
            <input type="tel" inputMode="tel" value={draft.phone} onChange={(e) => onChange({ ...draft, phone: e.target.value })} placeholder="+996 …" className={inputCls} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Город">
              <input value={draft.city} onChange={(e) => onChange({ ...draft, city: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Часы">
              <input value={draft.hours} onChange={(e) => onChange({ ...draft, hours: e.target.value })} className={inputCls} />
            </Field>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.openNow} onChange={(e) => onChange({ ...draft, openNow: e.target.checked })} />
            Открыто сейчас
          </label>

          <div className="flex justify-end gap-2 pt-1">
            <button onClick={onClose} disabled={busy} className="rounded-xl border border-border bg-background px-4 py-2 text-sm hover:bg-accent">{t("admin.cancel")}</button>
            <button onClick={onSave} disabled={busy || !draft.name.trim()} className="rounded-xl bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground shadow-emergency disabled:opacity-50">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : t("admin.save")}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), runSearch())}
                placeholder={t("admin.search")}
                className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-emergency"
              />
            </div>
            <button onClick={runSearch} disabled={searching || !search.trim()} className="rounded-xl bg-foreground px-3 py-2 text-xs font-semibold text-background disabled:opacity-50">
              {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : "OK"}
            </button>
          </div>

          <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <MapPin className="h-3 w-3" /> {t("admin.pickOnMap")} · {draft.lat.toFixed(4)}, {draft.lng.toFixed(4)}
          </p>

          <div className="h-[340px] overflow-hidden rounded-xl border border-border">
            <MapContainer center={[draft.lat, draft.lng]} zoom={13} className="h-full w-full">
              <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <ClickPicker onPick={handlePick} />
              <FlyTo pos={flyPos} />
              <Marker position={[draft.lat, draft.lng]} icon={pinIcon} />
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}