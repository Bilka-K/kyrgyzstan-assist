import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { CATEGORY_META } from "@/data/places";
import type { MedicalPlace, PlaceCategory } from "@/types";
import { PlaceCard } from "./PlaceCard";
import { FilterBar } from "./FilterBar";
import { useGeolocation } from "@/hooks/use-geolocation";
import { usePlaces } from "@/hooks/use-places";
import { useI18n } from "@/i18n";
import { haversineKm } from "@/lib/distance";
import { Crosshair, Search, Navigation } from "lucide-react";

const KG_CENTER: [number, number] = [41.5, 74.8];

const iconCache = new Map<PlaceCategory, L.DivIcon>();
function getIcon(category: PlaceCategory) {
  const cached = iconCache.get(category);
  if (cached) return cached;
  const meta = CATEGORY_META[category];
  const icon = L.divIcon({
    className: "",
    html: `<div style="background:${meta.color}" class="h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white shadow-[0_2px_6px_rgba(0,0,0,0.35)]"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
  iconCache.set(category, icon);
  return icon;
}

let userIconCache: L.DivIcon | null = null;
function getUserIcon() {
  if (userIconCache) return userIconCache;
  userIconCache = L.divIcon({
    className: "",
    html: `<div class="relative"><div class="h-3 w-3 rounded-full bg-blue-500 ring-4 ring-blue-500/30"></div><div class="absolute inset-0 h-3 w-3 animate-ping rounded-full bg-blue-500/60"></div></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
  return userIconCache;
}

function FlyTo({ target }: { target: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo(target, 14, { duration: 1.2 });
  }, [target, map]);
  return null;
}

export function MapView() {
  const { t } = useI18n();
  const { places } = usePlaces();
  const { coords, refresh } = useGeolocation(true);
  const [active, setActive] = useState<Set<PlaceCategory>>(
    new Set(Object.keys(CATEGORY_META) as PlaceCategory[]),
  );
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MedicalPlace | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null);
  const markerRefs = useRef<Map<string, L.Marker>>(new Map());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter((p) => active.has(p.category))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q))
      .map((p) => ({
        ...p,
        distanceKm: coords ? haversineKm(coords, { lat: p.lat, lng: p.lng }) : null,
      }))
      .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
  }, [active, query, coords, places]);

  const handleSelect = (place: MedicalPlace) => {
    setSelected(place);
    setFlyTarget([place.lat, place.lng]);
    setTimeout(() => markerRefs.current.get(place.id)?.openPopup(), 800);
  };

  const findNearest = () => {
    if (!coords || filtered.length === 0) return;
    handleSelect(filtered[0]);
  };

  const goToMe = () => {
    if (coords) setFlyTarget([coords.lat, coords.lng]);
    else refresh();
  };

  return (
    <div className="grid h-[calc(100vh-8rem)] grid-cols-1 gap-4 lg:grid-cols-[380px_1fr]">
      <aside className="flex min-h-0 flex-col gap-3 rounded-3xl border border-border bg-card p-4 shadow-soft">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("map.search")}
            className="w-full rounded-2xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm outline-none ring-emergency/30 transition-all focus:border-emergency focus:ring-2"
          />
        </div>

        <FilterBar active={active} onChange={setActive} />

        <div className="flex gap-2">
          <button
            onClick={goToMe}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Crosshair className="h-3.5 w-3.5" /> {t("map.iAmHere")}
          </button>
          <button
            onClick={findNearest}
            disabled={!coords}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emergency px-3 py-2 text-xs font-semibold text-emergency-foreground shadow-emergency transition-opacity disabled:opacity-50"
          >
            <Navigation className="h-3.5 w-3.5" /> {t("map.nearest")}
          </button>
        </div>

        <div className="text-xs text-muted-foreground">{filtered.length} {t("map.found")}</div>

        <div className="-mx-1 flex-1 space-y-2 overflow-y-auto px-1 pr-2">
          {filtered.map((p) => (
            <PlaceCard
              key={p.id}
              place={p}
              distanceKm={p.distanceKm}
              isSelected={selected?.id === p.id}
              onClick={() => handleSelect(p)}
            />
          ))}
        </div>
      </aside>

      <div className="overflow-hidden rounded-3xl border border-border shadow-elevated">
        <MapContainer center={KG_CENTER} zoom={7} className="h-full w-full" zoomControl>
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyTo target={flyTarget} />
          {coords && <Marker position={[coords.lat, coords.lng]} icon={getUserIcon()} />}
          {filtered.map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={getIcon(p.category)}
              ref={(ref) => {
                if (ref) markerRefs.current.set(p.id, ref);
              }}
              eventHandlers={{ click: () => setSelected(p) }}
            >
              <Popup>
                <div className="min-w-[200px] space-y-1.5">
                  <div className="text-sm font-semibold">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.address}</div>
                  <div className="flex items-center justify-between pt-1">
                    <span className={`text-xs ${p.openNow ? "text-emerald-500" : "text-muted-foreground"}`}>
                      {p.openNow ? `● ${t("place.open")}` : `● ${t("place.closed")}`}
                    </span>
                    <a
                      href={`https://www.openstreetmap.org/directions?to=${p.lat}%2C${p.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-emergency hover:underline"
                    >
                      {t("place.route")} →
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
