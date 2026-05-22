import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { EMERGENCY_CONTACTS } from "@/data/emergency";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/contacts")({
  component: ContactsPage,
  head: () => ({
    meta: [
      { title: "Экстренные контакты — Tez Jardam" },
      { name: "description", content: "Номера скорой, пожарной, полиции и газовой службы Кыргызстана." },
    ],
  }),
});

const COLOR_MAP = {
  emergency: "bg-emergency text-emergency-foreground",
  info: "bg-info text-white",
  warning: "bg-warning text-foreground",
  success: "bg-success text-white",
} as const;

function ContactsPage() {
  const { t } = useI18n();
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{t("ct.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">{t("ct.subtitle")}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EMERGENCY_CONTACTS.map((c, i) => (
          <motion.a
            key={c.id}
            href={`tel:${c.number}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-elevated"
          >
            <div className={cn("inline-grid h-12 w-12 place-items-center rounded-2xl", COLOR_MAP[c.color])}>
              <Phone className="h-5 w-5" />
            </div>
            <div className="mt-4 text-sm font-medium text-muted-foreground">{t(`ct.${c.id}.name`)}</div>
            <div className="mt-1 text-5xl font-semibold tracking-tight text-foreground">{c.number}</div>
            <div className="mt-3 text-sm text-muted-foreground">{t(`ct.${c.id}.desc`)}</div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emergency">
              {t("ct.call")} <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
