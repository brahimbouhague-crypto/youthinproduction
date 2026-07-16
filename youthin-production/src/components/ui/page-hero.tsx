import { Reveal } from "./reveal";
import { TimelineDivider } from "./timeline-divider";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative bg-ink-950 pb-16 pt-40 text-white noise-overlay lg:pb-24 lg:pt-48">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-coral" />
            <span className="font-mono text-xs uppercase tracking-widest2 text-coral">{eyebrow}</span>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tightest sm:text-7xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg text-white/60">{description}</p>
          </Reveal>
        )}
      </div>
      <div className="mt-14">
        <TimelineDivider className="text-white/20" />
      </div>
    </section>
  );
}
