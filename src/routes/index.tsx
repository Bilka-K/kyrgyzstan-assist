import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { motion } from "motion/react";
import { EmergencyButton } from "@/components/emergency/EmergencyButton";
import { EmergencyModal } from "@/components/emergency/EmergencyModal";
import { ClientOnly } from "@/components/ClientOnly";
import { MapPin, ShieldCheck, Zap } from "lucide-react";

const MapView = lazy(() =>
  import("@/components/map/MapView").then((m) => ({ default: m.MapView })),
);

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
      <section className="grid items-center gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_auto] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Скорая помощь · 103
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Помощь рядом, когда она нужна больше всего.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Вызов оператора 103, карта ближайших больниц, аптек и травмпунктов
            по всему Кыргызстану. Без регистрации.
          </p>
          <div className="grid max-w-2xl gap-x-8 gap-y-4 pt-2 sm:grid-cols-3">
            <Feature icon={<Zap className="h-4 w-4" />} title="Мгновенный вызов" text="Без регистрации" />
            <Feature icon={<MapPin className="h-4 w-4" />} title="Координаты" text="Передаются оператору" />
            <Feature icon={<ShieldCheck className="h-4 w-4" />} title="Официально" text="Контакты служб КР" />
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
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">Карта медучреждений</h2>
          <p className="mt-1 text-sm text-muted-foreground">Больницы, аптеки, травмпункты и стоматологии рядом с вами.</p>
        </div>
        <ClientOnly fallback={<div className="h-[calc(100vh-8rem)] animate-pulse rounded-3xl bg-muted" />}>
          <Suspense fallback={<div className="h-[calc(100vh-8rem)] animate-pulse rounded-3xl bg-muted" />}>
            <MapView />
          </Suspense>
        </ClientOnly>
      </section>

      <EmergencyModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="border-l border-border pl-4">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <span className="text-muted-foreground">{icon}</span>
        {title}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{text}</div>
    </div>
  );
}
