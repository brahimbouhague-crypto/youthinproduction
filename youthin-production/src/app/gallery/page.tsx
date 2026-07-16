import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { PhotoGrid } from "@/components/sections/photo-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A full-bleed photo gallery of studio work.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Every frame, unfiltered."
        description="Click any image to open it full-screen and browse the full set."
      />
      <section className="bg-paper py-20 dark:bg-ink-950 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <PhotoGrid />
        </div>
      </section>
    </>
  );
}
