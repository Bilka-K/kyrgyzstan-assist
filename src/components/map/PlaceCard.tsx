import { Clock, MapPin, Navigation2, Phone } from "lucide-react";
import { motion } from "motion/react";
import { CATEGORY_META } from "@/data/places";
import type { MedicalPlace } from "@/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

interface Props {
  place: MedicalPlace;
  distanceKm: number | null;
  isSelected: boolean;
  onClick: () => void;
}

export function PlaceCard({ place, distanceKm, isSelected, onClick }: Props) {
  const meta = CATEGORY_META[place.category];
  const { t } = useI18n();
  const label = t(meta.labelKey);
  return (
    <motion.button
      layout
      onClick={onClick}
      whileHover={{ y: -2 }}
      className={cn(
        "w-full rounded-2xl border bg-background p-3 text-left transition-all",
        isSelected ? "border-emergency shadow-emergency" : "border-border hover:border-foreground/20",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex shrink-0 flex-col items-center gap-1 pt-0.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: meta.color }}
          />
          <span className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground">
            {label.slice(0, 4)}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="truncate text-sm font-semibold text-foreground">{place.name}</div>
            {distanceKm !== null && (
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                {distanceKm < 1 ? `${Math.round(distanceKm * 1000)} м` : `${distanceKm.toFixed(1)} км`}
              </span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> <span className="truncate">{place.address}</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px]">
            <span className={cn("inline-flex items-center gap-1 font-medium", place.openNow ? "text-emerald-500" : "text-muted-foreground")}>
              <Clock className="h-3 w-3" /> {place.openNow ? t("place.open") : t("place.closed")} · {place.hours}
            </span>
          </div>
          <div className="mt-2 flex gap-1.5">
            <a
              href={`tel:${place.phone}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-accent"
            >
              <Phone className="h-3 w-3" /> {t("place.call")}
            </a>
            <a
              href={`https://www.openstreetmap.org/directions?to=${place.lat}%2C${place.lng}`}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full bg-emergency/10 px-2.5 py-1 text-[11px] font-medium text-emergency hover:bg-emergency/20"
            >
              <Navigation2 className="h-3 w-3" /> {t("place.route")}
            </a>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
