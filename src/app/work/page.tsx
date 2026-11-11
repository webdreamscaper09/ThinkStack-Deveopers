import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WorkPageContent } from "@/components/pages/WorkPageContent";

export const metadata: Metadata = {
  title: "Our Work & Portfolio — Custom Software & AI Systems",
  description:
    "Explore ThinkStack Developers' software engineering portfolio, including Vehicle Defence Keys (AI Automation & CRM), Finance Manager (Electron Desktop App), and Tailor Management App (Flutter).",
  openGraph: {
    title: "Our Work & Portfolio | ThinkStack Developers",
    description:
      "Inspect delivered software projects and architectural case studies across AI automation, web applications, desktop software, and mobile development.",
  },
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <WorkPageContent />
      </main>
      <Footer />
    </div>
  );
}
