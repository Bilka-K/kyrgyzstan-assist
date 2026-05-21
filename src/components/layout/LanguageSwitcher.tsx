import { Languages } from "lucide-react";
import { useI18n, type Lang } from "@/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LABELS: Record<Lang, string> = { ru: "Русский", ky: "Кыргызча", en: "English" };
const SHORT: Record<Lang, string> = { ru: "RU", ky: "KY", en: "EN" };

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Change language"
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
      >
        <Languages className="h-4 w-4" />
        <span className="text-xs font-semibold">{SHORT[lang]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {(Object.keys(LABELS) as Lang[]).map((l) => (
          <DropdownMenuItem
            key={l}
            onClick={() => setLang(l)}
            className={l === lang ? "font-semibold" : ""}
          >
            <span className="mr-2 text-xs text-muted-foreground">{SHORT[l]}</span>
            {LABELS[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}