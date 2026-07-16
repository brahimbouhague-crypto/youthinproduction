import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-28 text-white lg:py-36">
      <div className="absolute -left-1/4 top-0 h-full w-1/2 bg-cool-gradient opacity-20 blur-[120px]" />
      <div className="absolute -right-1/4 bottom-0 h-full w-1/2 bg-warm-gradient opacity-20 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-widest2 text-coral">
            Let&apos;s Make Something
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
            Have a story worth shooting?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-white/60">
            Tell us the date, the vision, and the deadline.We&apos;ll handle the rest — from first
            call to final delivery.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Link
            href="/contact"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-mono text-xs uppercase tracking-widest2 text-ink-950 transition-transform hover:scale-105"
          >
            Book a Session
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
