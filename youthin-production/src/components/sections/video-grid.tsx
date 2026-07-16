"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { videoItems } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function VideoGrid() {
  const [active, setActive] = useState<string | null>(null);
  const activeVideo = videoItems.find((v) => v.id === active);

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        {videoItems.map((video, i) => (
          <Reveal key={video.id} delay={(i % 2) * 0.08}>
            <button
              onClick={() => setActive(video.id)}
              className="group relative block aspect-video w-full overflow-hidden rounded-3xl"
            >
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink-950/40 transition-colors duration-500 group-hover:bg-ink-950/55" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-ink-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play size={22} fill="currentColor" />
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div className="text-left">
                  <p className="font-display text-lg font-semibold text-white">{video.title}</p>
                  <p className="font-mono text-[11px] text-white/60">{video.client}</p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur">
                  {video.duration}
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 p-6 backdrop-blur-xl"
            onClick={() => setActive(null)}
          >
            <button
              aria-label="Close player"
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
            >
              <X size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black"
            >
              <video controls autoPlay className="h-full w-full" poster={activeVideo.thumbnail}>
                <source src="/videos/reel-placeholder.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
