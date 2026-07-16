import type { Metadata } from "next";
import { Instagram, Facebook, Music2, Mail, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a session or start a project with Youthin Production.",
};

const info = [
  { icon: Mail, label: "brahimbouhague@gmail.com", href: "mailto:brahimbouhague@gmail.com" },
  { icon: Phone, label: "+212 663 139 254", href: "https://wa.me/212663139254" },
  { icon: Clock, label: "Mon – Sat, 9:00 – 19:00", href: undefined },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/braahiim_10" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/youthinproduction" },
  { icon: Music2, label: "TikTok", href: "https://tiktok.com/@youthinproduction" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        description="Fill out the brief below, or reach us directly — we typically reply within a day."
      />

      <section className="bg-paper py-20 dark:bg-ink-950 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="space-y-10">
            <Reveal delay={0.1}>
              <div className="space-y-4">
                {info.map((item) => {
                  const content = (
                    <div className="flex items-center gap-4 rounded-2xl border border-ink-200/60 p-5 dark:border-white/10">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-white">
                        <item.icon size={16} />
                      </span>
                      <span className="text-sm text-ink-600 dark:text-ink-200">{item.label}</span>
                    </div>
                  );
                  return item.href ? (
                    <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-coral hover:text-coral dark:border-white/15 dark:text-white"
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink-200/60 dark:border-white/10">
                <iframe
                  title="Studio location"
                  src="https://www.google.com/maps?q=Casablanca%2C+Morocco&output=embed"
                  className="h-full w-full grayscale-[40%]"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
