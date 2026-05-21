import { motion } from "motion/react";
import { Ambulance } from "lucide-react";
import { useI18n } from "@/i18n";

interface Props { onClick: () => void }

export function EmergencyButton({ onClick }: Props) {
  const { t } = useI18n();
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="group relative grid h-56 w-56 place-items-center rounded-full gradient-emergency text-emergency-foreground shadow-emergency animate-pulse-ring sm:h-64 sm:w-64"
    >
      <div className="absolute inset-2 rounded-full border border-white/20" />
      <div className="absolute inset-6 rounded-full border border-white/10" />
      <div className="flex flex-col items-center gap-3">
        <Ambulance className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1.6} />
        <div className="text-center">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] opacity-80">{t("btn.callEmergency")}</div>
          <div className="mt-1 text-lg font-semibold sm:text-xl">{t("btn.ambulance")}</div>
        </div>
      </div>
    </motion.button>
  );
}
