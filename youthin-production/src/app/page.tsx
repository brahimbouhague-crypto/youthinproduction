import { Hero } from "@/components/home/hero";
import { ClientMarquee } from "@/components/home/client-marquee";
import { ServicesPreview } from "@/components/home/services-preview";
import { Stats } from "@/components/home/stats";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { CTA } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <ServicesPreview />
      <Stats />
      <PortfolioPreview />
      <TestimonialsSlider />
      <CTA />
    </>
  );
}
