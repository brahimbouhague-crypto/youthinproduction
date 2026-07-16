import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { StarRating } from "@/components/ui/star-rating";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients say about working with Youthin Production.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Reviewed by the people who hired us."
        description="Every project ends the same way — we ask for the honest version."
      />
      <TestimonialsSlider />

      <section className="bg-paper-soft py-24 dark:bg-ink-900 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal
                key={t.id}
                delay={(i % 2) * 0.08}
                className="rounded-3xl border border-ink-200/60 bg-white/60 p-8 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <StarRating rating={t.rating} />
                <p className="mt-4 text-ink-600 dark:text-ink-200">“{t.quote}”</p>
                <p className="mt-6 font-semibold">{t.name}</p>
                <p className="text-sm text-ink-500 dark:text-ink-300">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
