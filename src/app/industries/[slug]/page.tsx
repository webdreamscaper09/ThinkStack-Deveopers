import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IndustryDetailPageTemplate } from "@/components/pages/IndustryDetailPageTemplate";
import { INDUSTRIES_DATA, getIndustryBySlug } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return {
      title: "Industry Not Found",
    };
  }

  return {
    title: industry.seoTitle,
    description: industry.seoDescription,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.seoTitle} | ThinkStack Developers`,
      description: industry.seoDescription,
      url: `/industries/${industry.slug}`,
      type: "website",
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const recommendedServices = industry.recommendedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <IndustryDetailPageTemplate
          industry={industry}
          recommendedServices={recommendedServices}
        />
      </main>
      <Footer />
    </div>
  );
}
