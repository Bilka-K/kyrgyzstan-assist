import { CATEGORY_META } from "@/data/places";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

export function FilterBar({ active, onChange }) {
  const { t } = useI18n();
  const toggle = (cat) => {
    const next = new Set(active);
    if (next.has(cat)) next.delete(cat);
    else next.add(cat);
    onChange(next);
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      {(Object.entries(CATEGORY_META)).map(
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
