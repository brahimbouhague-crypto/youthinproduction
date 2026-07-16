import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { PortfolioGallery } from "@/components/sections/portfolio-gallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A masonry gallery of recent photography and videography work.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Sixteen shoots, one standard."
        description="Filter by category and click through — this is a cut of what leaves the studio."
      />
      <section className="bg-paper py-20 dark:bg-ink-950 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <PortfolioGallery />
        </div>
      </section>
    </>
  );
}
