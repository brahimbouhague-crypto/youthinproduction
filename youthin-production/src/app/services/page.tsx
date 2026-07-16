import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Photography, videography, drone footage, and post-production services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Every discipline a modern production needs."
        description="Book one service or a full crew — every discipline is delivered to the same standard, by the same studio."
      />

      <section className="bg-paper py-24 dark:bg-ink-950 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <div className="group flex h-full flex-col rounded-3xl border border-ink-200/60 bg-white/60 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-coral/50 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-400">{service.timecode}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-200">
                      <Check size={14} className="text-coral" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-gradient p-10 text-white sm:flex-row">
            <div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">Not sure what you need?</h3>
              <p className="mt-2 text-white/85">Tell us the project — We&apos;ll put the right crew together.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-mono text-xs uppercase tracking-widest2 text-ink-950 transition-transform hover:scale-105"
            >
              Start a Project
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
