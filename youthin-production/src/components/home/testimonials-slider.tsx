"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { StarRating } from "@/components/ui/star-rating";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-paper py-28 dark:bg-ink-950 lg:py-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Client Words"
          title="What it's like to work with us."
          align="center"
          className="mx-auto"
        />

        <div className="relative mt-16 rounded-3xl border border-ink-200/60 bg-white/60 p-10 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.04] sm:p-14">
          <Quote className="text-coral/30" size={44} />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                “{active.quote}”
              </p>
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{active.name}</p>
                  <p className="text-sm text-ink-500 dark:text-ink-300">{active.role}</p>
                </div>
                <StarRating rating={active.rating} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 transition-colors hover:border-coral hover:text-coral dark:border-white/15"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-coral" : "w-1.5 bg-ink-200 dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 transition-colors hover:border-coral hover:text-coral dark:border-white/15"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
