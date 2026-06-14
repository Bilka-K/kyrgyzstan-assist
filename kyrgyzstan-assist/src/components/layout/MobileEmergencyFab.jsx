import { Phone } from "lucide-react";
import { AMBULANCE_NUMBER } from "@/data/emergency";

export function MobileEmergencyFab() {
  return (
    <a
      href={`tel:${AMBULANCE_NUMBER}`}
      className="fixed bottom-5 right-5 z-[1500] grid h-16 w-16 place-items-center rounded-full gradient-emergency text-emergency-foreground shadow-emergency animate-pulse-ring sm:hidden"
      aria-label="Вызвать скорую"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
