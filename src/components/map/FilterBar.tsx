import { CATEGORY_META } from "@/data/places";
import type { PlaceCategory } from "@/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

interface Props {
  active: Set<PlaceCategory>;
  onChange: (next: Set<PlaceCategory>) => void;
}

export function FilterBar({ active, onChange }: Props) {
  const { t } = useI18n();
  const toggle = (cat: PlaceCategory) => {
    const next = new Set(active);
    if (next.has(cat)) next.delete(cat);
    else next.add(cat);
    onChange(next);
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      {(Object.entries(CATEGORY_META) as [PlaceCategory, typeof CATEGORY_META[PlaceCategory]][]).map(
        ([cat, meta]) => {
          const isOn = active.has(cat);
          return (
            <button
              key={cat}
              onClick={() => toggle(cat)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                isOn
                  ? "border-foreground/80 bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: meta.color }}
              />
              {t(meta.labelKey)}
            </button>
          );
        },
      )}
    </div>
  );
}
