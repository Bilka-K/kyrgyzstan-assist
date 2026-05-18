import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { EmergencyButton } from "@/components/emergency/EmergencyButton";
import { EmergencyModal } from "@/components/emergency/EmergencyModal";
import { MapView } from "@/components/map/MapView";
import { ClientOnly } from "@/components/ClientOnly";
import { MapPin, ShieldCheck, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Tez Jardam — Вызов скорой помощи 103" },
      { name: "description", content: "Экстренный вызов 103, карта больниц, аптек и травмпунктов Кыргызстана." },
    ],
  }),
});

function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-10">
      <section className="relative grid items-center gap-8 rounded-3xl border border-border bg-card/50 p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emergency/30 bg-emergency/10 px-3 py-1 text-xs font-medium text-emergency">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emergency" /> Служба работает 24/7
          </span>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Скорая помощь<br />
            <span className="text-emergency">Кыргызстана</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Одна кнопка — и оператор уже знает, где вы. Карта ближайших больниц, аптек и травмпунктов в реальном времени.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-3 sm:gap-4">
            <Feature icon={<Zap className="h-4 w-4" />} title="Мгновенный вызов" text="Без регистрации, в одно касание" />
            <Feature icon={<MapPin className="h-4 w-4" />} title="Гео-точность" text="Передаём координаты оператору" />
            <Feature icon={<ShieldCheck className="h-4 w-4" />} title="Проверено" text="Контакты официальных служб КР" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid place-items-center"
        >
          <EmergencyButton onClick={() => setOpen(true)} />
        </motion.div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Карта медучреждений</h2>
            <p className="text-sm text-muted-foreground">Больницы, аптеки, травмпункты и стоматологии рядом с вами</p>
          </div>
        </div>
        <ClientOnly fallback={<div className="h-[calc(100vh-8rem)] animate-pulse rounded-3xl bg-muted" />}>
          <MapView />
        </ClientOnly>
      </section>

      <EmergencyModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/60 p-3.5">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emergency/10 text-emergency">{icon}</span>
        {title}
      </div>
      <div className="mt-1.5 text-xs text-muted-foreground">{text}</div>
    </div>
  );
}
