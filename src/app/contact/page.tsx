import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactPageContent } from "@/components/pages/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us & Start a Project — Smart Enquiry Wizard",
  description:
    "Start your custom software project with ThinkStack Developers. Configure your service, budget, and timeline using our interactive Project Enquiry Wizard or connect via our verified Fiverr profile.",
  openGraph: {
    title: "Contact & Project Enquiry | ThinkStack Developers",
    description:
      "Discuss your AI automation, web application, CRM, or mobile app project with ThinkStack Developers.",
  },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ContactPageContent />
      </main>
      <Footer />
    </div>
  );
}
