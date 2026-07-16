import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TimelineDivider } from "@/components/ui/timeline-divider";

export function ServicesPreview() {
  const featured = services.slice(0, 6);
  return (
    <section className="bg-paper py-28 dark:bg-ink-950 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="A full production crew, on call."
            description="From first frame to final grade — we cover every discipline a modern brand or couple needs, in one studio."
          />
          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-5 py-3 font-mono text-xs uppercase tracking-widest2 text-ink-700 transition-colors hover:border-coral hover:text-coral dark:border-white/20 dark:text-white"
            >
              All Services
              <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="mt-6">
        <TimelineDivider />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ink-200/60 px-6 dark:divide-white/10 lg:px-10">
        {featured.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.04}>
            <Link
              href="/services"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 py-8 transition-colors hover:bg-ink-50/60 dark:hover:bg-white/[0.03] sm:py-10"
            >
              <span className="font-mono text-xs text-ink-400">{service.timecode}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-coral sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-1 hidden max-w-lg text-sm text-ink-500 dark:text-ink-300 sm:block">
                  {service.description}
                </p>
              </div>
              <ArrowUpRight
                size={22}
                className="text-ink-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-coral"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
