import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { team } from "@/lib/data";
import { Aperture, Compass, Sparkles, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "The story, mission and values behind Youthin Production.",
};

const values = [
  {
    icon: Aperture,
    title: "Craft over speed",
    text: "We would rather reshoot a scene than ship something we don't believe in.",
  },
  {
    icon: Compass,
    title: "Direction, not just documentation",
    text: "Every project starts with a point of view — not just a checklist of shots.",
  },
  {
    icon: Target,
    title: "Built for the outcome",
    text: "A film exists to do something. We design every frame around that goal.",
  },
  {
    icon: Sparkles,
    title: "Quiet confidence",
    text: "We show up prepared, calm and unobtrusive — so the moment stays real.",
  },
];

const process = [
  { step: "Discover", text: "We learn the brand, the couple, or the brief — properly, before a single call sheet exists." },
  { step: "Storyboard", text: "Shot lists, mood boards and a shared visual language, agreed before the shoot day." },
  { step: "Capture", text: "On-site direction with a lean, senior crew — every setup earns its place in the edit." },
  { step: "Deliver", text: "Color graded, sound designed, and delivered in every format your channels need." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Youthin"
        title="A studio built by people who'd rather be behind the camera."
        description="Founded by a small group of photographers and editors who got tired of forgettable content, Youthin Production now works with brands, couples and stages across the region."
      />

      <section className="bg-paper py-24 dark:bg-ink-950 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1000"
                alt="Youthin Production crew on set"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="Our Story"
              title="Nine years, one obsession: the moment before it's staged."
            />
            <div className="mt-8 space-y-5 text-ink-500 dark:text-ink-300">
              <p>
                Youthin Production started in 2017 as two photographers shooting weddings out of
                a shared apartment. What kept Clients coming back wasn&apos;t the goal
                instinct for the moment nobody asked us to capture.
              </p>
              <p>
                Today we run full production crews across photography, video and aerial work,
                but the instinct hasn&apos;t changed. We still shoot for the frame that makes someone
                stop scrolling, or cry a little at their own wedding film.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-soft py-24 dark:bg-ink-900 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-ink-200/60 bg-white/70 p-10 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="font-mono text-xs uppercase tracking-widest2 text-coral">Mission</span>
              <p className="mt-4 font-display text-2xl font-medium leading-snug">
                Make every brand and every couple look exactly as good as they actually are.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-3xl border border-ink-200/60 bg-white/70 p-10 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="font-mono text-xs uppercase tracking-widest2 text-coral">Vision</span>
              <p className="mt-4 font-display text-2xl font-medium leading-snug">
                To be the studio the reason&apos;s  most ambitious brands and couples call first.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 dark:bg-ink-950 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="What We Value" title="Four things we don't compromise on." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="rounded-2xl border border-ink-200/60 p-7 dark:border-white/10">
                <v.icon className="text-coral" size={22} />
                <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-950 py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Creative Process" title="From brief to broadcast, in four passes." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08} className="bg-ink-950 p-8">
                <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.step}</h3>
                <p className="mt-2 text-sm text-white/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 dark:bg-ink-950 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="The Crew" title="A small team, deliberately." />
          <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.08} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 font-display text-lg font-semibold">{member.name}</p>
                <p className="text-sm text-ink-500 dark:text-ink-300">{member.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
