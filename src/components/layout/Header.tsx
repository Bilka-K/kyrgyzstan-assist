import { Link, useLocation } from "@tanstack/react-router";
import { Ambulance, Moon, Phone, Shield, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { AMBULANCE_NUMBER } from "@/data/emergency";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { to: "/", key: "nav.map" },
  { to: "/first-aid", key: "nav.firstAid" },
  { to: "/contacts", key: "nav.contacts" },
  { to: "/air-quality", key: "nav.air" },
] as const;

export function Header() {
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-emergency text-emergency-foreground shadow-emergency">
            <Ambulance className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">Tez Jardam</span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={`tel:${AMBULANCE_NUMBER}`}
            className="hidden items-center gap-2 rounded-full bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground shadow-emergency transition-transform hover:scale-[1.03] sm:flex"
          >
            <Phone className="h-4 w-4" /> {AMBULANCE_NUMBER}
          </a>
          <LanguageSwitcher />
          <button
            onClick={toggle}
            aria-label="Сменить тему"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/admin"
            aria-label="Admin"
            className="hidden h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:grid"
          >
            <Shield className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <nav className="flex items-center justify-around border-t border-border px-2 pb-1 pt-1 md:hidden">
        {NAV.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                active ? "bg-accent text-foreground" : "text-muted-foreground",
              )}
            >
              {t(item.key)}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
