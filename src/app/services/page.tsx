import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServicesPageContent } from "@/components/pages/ServicesPageContent";

export const metadata: Metadata = {
  title: "Software Development Services — AI, Web, Mobile, CRM & APIs",
  description:
    "Explore ThinkStack Developers' eight core engineering services: AI Automation, Custom Web Applications, CRM Portals, Mobile Apps, E-commerce, Database/APIs, Quotation Systems, and Custom Software.",
  openGraph: {
    title: "Engineering Services | ThinkStack Developers",
    description:
      "End-to-end custom software development services engineered for scalability, automation, and business impact.",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ServicesPageContent />
      </main>
      <Footer />
    </div>
  );
}
