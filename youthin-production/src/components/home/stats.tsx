import { stats } from "@/lib/data";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
      <div className="absolute inset-0 bg-brand-gradient-radial opacity-[0.08]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-14 px-6 lg:grid-cols-4 lg:px-10">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="border-l border-white/10 pl-6">
            <p className="font-display text-5xl font-semibold tracking-tightest lg:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest2 text-white/50">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
