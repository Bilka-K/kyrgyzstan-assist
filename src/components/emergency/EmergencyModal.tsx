import { AnimatePresence, motion } from "motion/react";
import { Copy, MapPin, Phone, X, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { AMBULANCE_NUMBER } from "@/data/emergency";
import { useGeolocation } from "@/hooks/use-geolocation";

interface Props { open: boolean; onClose: () => void }

export function EmergencyModal({ open, onClose }: Props) {
  const { coords, loading, error } = useGeolocation(open);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const copyLocation = async () => {
    if (!coords) return;
    await navigator.clipboard.writeText(`${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[2000] grid place-items-center bg-background/70 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-elevated"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent"
              aria-label="Закрыть"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="gradient-emergency px-6 pb-8 pt-7 text-emergency-foreground">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] opacity-80">Экстренный вызов</div>
              <div className="mt-1 text-2xl font-semibold">Скорая помощь Кыргызстана</div>
              <a
                href={`tel:${AMBULANCE_NUMBER}`}
                className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-white/15 px-5 py-4 text-xl font-semibold backdrop-blur transition-colors hover:bg-white/25"
              >
                <Phone className="h-6 w-6" /> Позвонить {AMBULANCE_NUMBER}
              </a>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-2xl border border-border bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-emergency" /> Ваше местоположение
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  {loading && (
                    <span className="inline-flex items-center gap-2"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Определяем координаты…</span>
                  )}
                  {error && <span>Не удалось определить — {error}</span>}
                  {coords && (
                    <span className="font-mono text-foreground">
                      {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                    </span>
                  )}
                </div>
                {coords && (
                  <button
                    onClick={copyLocation}
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <Copy className="h-3.5 w-3.5" /> {copied ? "Скопировано" : "Скопировать координаты"}
                  </button>
                )}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Передайте оператору ваше местоположение, опишите состояние пострадавшего и оставайтесь на линии.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
