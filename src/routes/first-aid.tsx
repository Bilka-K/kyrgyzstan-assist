import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import * as Icons from "lucide-react";
import { FIRST_AID } from "@/data/emergency";
import type { FirstAidTopic } from "@/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/first-aid")({
  component: FirstAidPage,
  head: () => ({
    meta: [
      { title: "Первая помощь — Tez Jardam" },
      { name: "description", content: "Пошаговые инструкции первой помощи: сердечный приступ, кровотечение, ожоги, переломы." },
    ],
  }),
});

const SEVERITY: Record<FirstAidTopic["severity"], { key: string; classes: string }> = {
  critical: { key: "sev.critical", classes: "bg-emergency/15 text-emergency" },
  urgent: { key: "sev.urgent", classes: "bg-warning/20 text-warning" },
  moderate: { key: "sev.moderate", classes: "bg-info/15 text-info" },
};

function FirstAidPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { t } = useI18n();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{t("fa.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">{t("fa.subtitle")}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FIRST_AID.map((topic, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[topic.icon] ?? Icons.HeartPulse;
          const isOpen = openId === topic.id;
          return (
            <motion.button
              key={topic.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setOpenId(isOpen ? null : topic.id)}
              className={cn(
                "group relative flex flex-col rounded-3xl border border-border bg-card p-6 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated",
                isOpen && "ring-2 ring-emergency",
              )}
            >
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emergency/10 text-emergency">
                  <Icon className="h-6 w-6" />
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider", SEVERITY[topic.severity].classes)}>
                  {t(SEVERITY[topic.severity].key)}
                </span>
              </div>
              <div className="mt-4 text-lg font-semibold text-foreground">{t(`fa.${topic.id}.title`)}</div>
              <div className="mt-1 text-sm text-muted-foreground">{t(`fa.${topic.id}.summary`)}</div>

              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
              >
                <ol className="mt-4 space-y-2 border-t border-border pt-4">
                  {topic.steps.map((_step, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-foreground">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emergency text-xs font-semibold text-emergency-foreground">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed text-muted-foreground">{t(`fa.${topic.id}.s${idx + 1}`)}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>

              <div className="mt-4 text-xs font-medium text-emergency">
                {isOpen ? t("fa.hide") : t("fa.show")} →
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
