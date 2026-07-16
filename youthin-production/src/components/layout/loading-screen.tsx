"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink-950"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, ease: "linear", repeat: Infinity }}
          >
            <Image src="/logo.png" alt="Youthin Production" width={64} height={64} />
          </motion.div>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-brand-gradient"
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-white/40">
            Youthin Production
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
