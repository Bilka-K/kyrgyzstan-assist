import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Wind, AlertTriangle, Activity } from "lucide-react";

export const Route = createFileRoute("/air-quality")({
  component: AirQualityPage,
  head: () => ({
    meta: [
      { title: "Качество воздуха в Бишкеке — Tez Jardam" },
      { name: "description", content: "Текущий уровень загрязнения и смога в Бишкеке и Кыргызстане." },
    ],
  }),
});

// Демонстрационные данные — в проде заменяются на API IQAir/OpenWeather.
const AQI = 168;
const PM25 = 92;
const PM10 = 134;

function level(aqi: number) {
  if (aqi <= 50) return { label: "Хорошо", color: "oklch(0.65 0.17 155)", advice: "Воздух чистый. Можно гулять без ограничений." };
  if (aqi <= 100) return { label: "Умеренно", color: "oklch(0.78 0.17 75)", advice: "Чувствительным группам стоит сократить долгие прогулки." };
  if (aqi <= 150) return { label: "Вредно для уязвимых", color: "oklch(0.7 0.2 40)", advice: "Дети, пожилые и астматики — ограничьте время на улице." };
  if (aqi <= 200) return { label: "Вредно", color: "oklch(0.62 0.235 25)", advice: "Носите маску N95, закройте окна, включите очиститель." };
  return { label: "Опасно", color: "oklch(0.45 0.2 0)", advice: "Оставайтесь дома. Минимизируйте активность." };
}

function AirQualityPage() {
  const meta = level(AQI);
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Качество воздуха</h1>
        <p className="text-sm text-muted-foreground sm:text-base">Текущий уровень смога в Бишкеке.</p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-elevated"
      >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: meta.color }} />
        <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr]">
          <div className="grid place-items-center">
            <div className="grid h-48 w-48 place-items-center rounded-full border-[10px]" style={{ borderColor: meta.color }}>
              <div className="text-center">
                <div className="text-6xl font-bold tracking-tight text-foreground">{AQI}</div>
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">AQI</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <span className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white" style={{ backgroundColor: meta.color }}>
                {meta.label}
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-foreground">Бишкек, Кыргызстан</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{meta.advice}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric icon={<Activity className="h-4 w-4" />} label="PM2.5" value={`${PM25} мкг/м³`} />
              <Metric icon={<Wind className="h-4 w-4" />} label="PM10" value={`${PM10} мкг/м³`} />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        <span>Демонстрационные показатели. В production-версии данные подгружаются с IQAir / OpenWeather API.</span>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/60 p-4">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {icon} {label}
      </div>
      <div className="mt-1 text-xl font-semibold text-foreground">{value}</div>
    </div>
  );
}
