import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function PortfolioPreview() {
  const featured = portfolioItems.slice(0, 6);
  return (
    <section className="bg-paper-soft py-28 dark:bg-ink-900 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Frames worth pausing on."
            description="A cut of recent shoots across weddings, brand campaigns, editorial and aerial work."
          />
          <Reveal>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-5 py-3 font-mono text-xs uppercase tracking-widest2 text-ink-700 transition-colors hover:border-coral hover:text-coral dark:border-white/20 dark:text-white"
            >
              Full Portfolio
              <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
          {featured.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 0.05}
              className={i === 0 ? "col-span-2 row-span-2" : ""}
            >
              <Link href="/portfolio" className="group relative block overflow-hidden rounded-2xl">
                <div className={i === 0 ? "aspect-[4/5] sm:aspect-[16/11]" : "aspect-[4/5]"}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-cinematic group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950/80 via-ink-950/0 to-ink-950/0 p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="font-mono text-[10px] text-white/60">{item.timecode}</span>
                  <p className="font-display text-lg font-semibold text-white">{item.title}</p>
                  <span className="font-mono text-[10px] uppercase tracking-widest2 text-coral">
                    {item.category}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
