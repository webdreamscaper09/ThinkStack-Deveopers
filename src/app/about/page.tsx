import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutPageContent } from "@/components/pages/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — Engineering Philosophy & Founder Track Record",
  description:
    "Learn about ThinkStack Developers, our mission, core engineering values, full-stack technical expertise, and our founder's verified development track record.",
  openGraph: {
    title: "About Us | ThinkStack Developers",
    description:
      "Think Beyond. Build Beyond. Discover our custom software engineering philosophy, mission, vision, and verified founder credentials.",
  },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <AboutPageContent />
      </main>
      <Footer />
    </div>
  );
}
