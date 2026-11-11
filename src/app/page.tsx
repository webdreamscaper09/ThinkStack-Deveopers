import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { WhyThinkStack } from "@/components/sections/WhyThinkStack";
import { Industries } from "@/components/sections/Industries";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TechStack } from "@/components/sections/TechStack";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProjectInquiry } from "@/components/sections/ProjectInquiry";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ServicesBento />
        <WhyThinkStack />
        <Industries />
        <FeaturedProjects />
        <TechStack />
        <ProcessTimeline />
        <Testimonials />
        <FaqAccordion />
        <ProjectInquiry />
      </main>
      <Footer />
    </div>
  );
}
