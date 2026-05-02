import { CraftSection } from "@/components/craft-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProductShowcase } from "@/components/product-showcase";
import { ScrollStorytelling, SmoothScrollNav, ParallaxBackground } from "@/components/scroll-storytelling";
import { CinematicDivider, CinematicSectionDivider } from "@/components/cinematic-divider";

export default function Home() {
  return (
    <>
      <Header />
      <SmoothScrollNav />
      <main className="pt-28 sm:pt-24 md:pt-24">
        <Hero />
        <CinematicSectionDivider />
        <ScrollStorytelling id="craft">
          <CraftSection />
        </ScrollStorytelling>
        <CinematicDivider variant="gold" className="my-20" />
        <ScrollStorytelling id="collection">
          <ProductShowcase />
        </ScrollStorytelling>
      </main>
      <Footer />
    </>
  );
}

