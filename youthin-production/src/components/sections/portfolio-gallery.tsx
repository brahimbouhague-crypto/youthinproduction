"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioItems, PortfolioItem } from "@/lib/data";
import { Lightbox } from "@/components/ui/lightbox";
import { cn } from "@/lib/utils";

const categories: Array<PortfolioItem["category"] | "All"> = [
  "All",
  "Wedding",
  "Portrait",
  "Fashion",
  "Commercial",
  "Events",
  "Nature",
  "Studio",
  "Drone",
];

const heightClass: Record<PortfolioItem["height"], string> = {
  short: "aspect-[4/5]",
  medium: "aspect-[3/4]",
  tall: "aspect-[3/5]",
};

export function PortfolioGallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === filter)),
    [filter]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-widest2 transition-colors",
              filter === cat
                ? "border-coral bg-coral text-white"
                : "border-ink-200 text-ink-500 hover:border-coral hover:text-coral dark:border-white/15 dark:text-ink-300"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-2 gap-4 lg:columns-3 lg:gap-5">
        {filtered.map((item, i) => (
          <motion.button
            layout
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
            onClick={() => setLightboxIndex(i)}
            className={cn("group relative mb-4 block w-full overflow-hidden rounded-2xl lg:mb-5", heightClass[item.height])}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-110"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950/85 via-ink-950/0 to-ink-950/0 p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="font-mono text-[10px] text-white/60">{item.timecode}</span>
              <p className="text-left font-display text-lg font-semibold text-white">{item.title}</p>
              <span className="text-left font-mono text-[10px] uppercase tracking-widest2 text-coral">
                {item.category}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        images={filtered.map((item) => ({ src: item.image, title: item.title, caption: item.timecode }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
