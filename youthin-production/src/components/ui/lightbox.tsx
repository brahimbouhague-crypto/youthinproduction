"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

type LightboxImage = {
  src: string;
  title?: string;
  caption?: string;
};

export function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (index === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length, onClose, onNavigate]);

  const active = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {active && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <button
            aria-label="Close"
            onClick={onClose}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
          >
            <X size={18} />
          </button>

          <button
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + images.length) % images.length);
            }}
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white sm:left-8"
          >
            <ChevronLeft size={18} />
          </button>

          <motion.div
            key={active.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-16 h-[75vh] w-full max-w-4xl"
          >
            <Image src={active.src} alt={active.title ?? "Portfolio image"} fill className="object-contain" />
          </motion.div>

          <button
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % images.length);
            }}
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white sm:right-8"
          >
            <ChevronRight size={18} />
          </button>

          {(active.title || active.caption) && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              {active.title && <p className="font-display text-lg text-white">{active.title}</p>}
              {active.caption && <p className="font-mono text-xs text-white/50">{active.caption}</p>}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
