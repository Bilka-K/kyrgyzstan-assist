import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ambulance } from "lucide-react";

export function SplashIntro() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return !(window as any).__splashShown__;
  });

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => {
      setShow(false);
      (window as any).__splashShown__ = true;
    }, 2600);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.72 0.22 22) 0%, oklch(0.6 0.25 18) 60%, oklch(0.45 0.22 15) 100%)",
          }}
        >
          {/* Sparkle particles */}
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.2, 0],
                x: Math.cos((i / 18) * Math.PI * 2) * 220,
                y: Math.sin((i / 18) * Math.PI * 2) * 220,
              }}
              transition={{ duration: 1.6, delay: 0.3 + i * 0.03, ease: "easeOut" }}
              className="absolute h-2 w-2 rounded-full bg-white/90"
            />
          ))}

          <div className="relative flex items-center gap-4">
            {/* Name reveal behind logo */}
            <motion.h1
              initial={{ opacity: 0, x: -40, filter: "blur(12px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-5xl font-bold tracking-tight text-white sm:text-7xl"
              style={{ textShadow: "0 4px 30px rgba(0,0,0,0.35)" }}
            >
              Tez Jardam
            </motion.h1>

            {/* Logo: appears center, then slides right */}
            <motion.div
              initial={{ scale: 0, rotate: -180, x: 0 }}
              animate={{
                scale: [0, 1.2, 1, 1],
                rotate: [-180, 0, 0, 0],
                x: [0, 0, 0, 260],
              }}
              transition={{
                duration: 1.8,
                times: [0, 0.35, 0.55, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 grid h-28 w-28 place-items-center rounded-3xl bg-white text-[oklch(0.6_0.25_18)] shadow-2xl sm:h-32 sm:w-32"
              style={{ boxShadow: "0 25px 80px rgba(0,0,0,0.35), 0 0 60px rgba(255,255,255,0.3)" }}
            >
              <Ambulance className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1.8} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
