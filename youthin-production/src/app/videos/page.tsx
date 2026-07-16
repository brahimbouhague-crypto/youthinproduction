import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { VideoGrid } from "@/components/sections/video-grid";

export const metadata: Metadata = {
  title: "Videos",
  description: "A collection of brand films, wedding films and recap edits.",
};

export default function VideosPage() {
  return (
    <>
      <PageHero
        eyebrow="Videos"
        title="Motion is where the story lands."
        description="Brand films, wedding films and live recaps — press play on any of them."
      />
      <section className="bg-paper py-20 dark:bg-ink-950 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <VideoGrid />
        </div>
      </section>
    </>
  );
}
