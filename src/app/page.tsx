import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { Industries } from "@/components/sections/Industries";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ServicesBento />
        <Industries />
        <FeaturedProjects />
        <ProcessTimeline />
        <FaqAccordion />
      </main>
      <Footer />
    </div>
  );
}
