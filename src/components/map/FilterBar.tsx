import { CATEGORY_META } from "@/data/places";
import type { PlaceCategory } from "@/types";
import { cn } from "@/lib/utils";

interface Props {
  active: Set<PlaceCategory>;
  onChange: (next: Set<PlaceCategory>) => void;
}

export function FilterBar({ active, onChange }: Props) {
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
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                isOn
                  ? "border-transparent text-white shadow-soft"
                  : "border-border bg-background text-muted-foreground hover:bg-accent",
              )}
              style={isOn ? { backgroundColor: meta.color } : undefined}
            >
              <span>{meta.emoji}</span> {meta.label}
            </button>
          );
        },
      )}
    </div>
  );
}
