"use client";

import { useState } from "react";
import Image from "next/image";
import { portfolioItems } from "@/lib/data";
import { Lightbox } from "@/components/ui/lightbox";

export function PhotoGrid() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {portfolioItems.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-ink-950/0 transition-colors duration-500 group-hover:bg-ink-950/20" />
          </button>
        ))}
      </div>

      <Lightbox
        images={portfolioItems.map((item) => ({ src: item.image, title: item.title, caption: item.category }))}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={(next) => setIndex(next)}
      />
    </div>
  );
}
