const clients = ["Aether", "Loop Studio", "Northbound", "Maison Noor", "Rise Conference", "Solstice", "Coastal Co.", "Founders Lab"];

export function ClientMarquee() {
  return (
    <div className="overflow-hidden border-y border-ink-200/60 bg-paper-soft py-6 dark:border-white/10 dark:bg-ink-900">
      <div className="flex w-max animate-marquee gap-16">
        {[...clients, ...clients].map((name, i) => (
          <span
            key={i}
            className="font-display text-2xl font-semibold text-ink-300 dark:text-ink-600"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
