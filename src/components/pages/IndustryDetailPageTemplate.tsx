"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Car,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Truck,
  Briefcase,
  Rocket,
  Bot,
  Globe,
  Workflow,
  Smartphone,
  ShoppingBag,
  Database,
  Calculator,
  Cpu,
  ChevronRight,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import { type IndustryItem, INDUSTRIES_DATA } from "@/data/industries";
import { type ServiceItem } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const INDUSTRY_ICONS: Record<IndustryItem["iconName"], React.ElementType> = {
  car: Car,
  "shopping-cart": ShoppingCart,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  truck: Truck,
  briefcase: Briefcase,
  rocket: Rocket,
};

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  bot: Bot,
  globe: Globe,
  workflow: Workflow,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  database: Database,
  calculator: Calculator,
  cpu: Cpu,
};

interface IndustryDetailPageTemplateProps {
  industry: IndustryItem;
  recommendedServices: ServiceItem[];
}

export function IndustryDetailPageTemplate({
  industry,
  recommendedServices,
}: IndustryDetailPageTemplateProps) {
  const Icon = INDUSTRY_ICONS[industry.iconName];
  const isCyan = industry.accent === "cyan";

  const otherIndustries = INDUSTRIES_DATA.filter(
    (item) => item.slug !== industry.slug
  );

  return (
    <div className="relative overflow-hidden">
      {/* 1. BREADCRUMB + INDUSTRY-SPECIFIC HERO */}
      <section
        aria-labelledby="industry-hero-heading"
        className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[145px]"
        />

        <div className="container-shell">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-brand-slate"
          >
            <Link
              href="/"
              className="hover:text-brand-cyan transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-brand-slate/50" />
            <Link
              href="/#industries"
              className="hover:text-brand-cyan transition-colors"
            >
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-brand-slate/50" />
            <span aria-current="page" className="text-brand-cyan font-semibold">
              {industry.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-brand-blue/35 bg-brand-deep/80 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                <span className="font-heading text-xs font-semibold tracking-[0.18em] uppercase text-brand-cyan">
                  INDUSTRY SOLUTIONS • {industry.sectorTag}
                </span>
              </motion.div>

              <motion.h1
                id="industry-hero-heading"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="font-heading text-3xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-[3.35rem] leading-[1.1]"
              >
                Custom Software Engineering for{" "}
                <span className="text-gradient-brand">{industry.title}.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
              >
                {industry.heroSubtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/contact#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_-5px_rgba(59,130,246,0.7)] hover:scale-[1.02] transition-all"
                >
                  <span>Discuss Your {industry.title.split(" ")[0]} Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-deep/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
                >
                  <span>Explore Our Services</span>
                </Link>
              </motion.div>
            </div>

            {/* Hero Right Column: Capabilities Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:col-span-4"
            >
              <div className="rounded-3xl border border-brand-cyan/35 bg-gradient-to-b from-[#E8F1FE]/95 to-[#FFFFFF]/95 p-6 sm:p-7 shadow-[0_20px_55px_-15px_rgba(30,58,138,0.14)] backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-3 border-b border-brand-white/[0.08] pb-4">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl border",
                      isCyan
                        ? "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan"
                        : "border-brand-blue/40 bg-brand-blue/20 text-brand-blue"
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    Relevant Capabilities
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {industry.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-white/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRY OVERVIEW & CHALLENGES */}
      <section
        aria-labelledby="industry-challenges-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
                Domain Perspective
              </span>

              <h2
                id="industry-challenges-heading"
                className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white leading-[1.2]"
              >
                Overcoming Operational Friction in{" "}
                <span className="text-gradient-brand">{industry.title}.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-brand-white/90">
                {industry.description}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                {industry.extendedOverview}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-brand-white/10 bg-[#FFFFFF]/85 p-6 sm:p-8 backdrop-blur-xl">
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-5">
                  <AlertTriangle className="h-4 w-4 text-brand-cyan" />
                  <span>Common Industry Challenges</span>
                </div>

                <ul className="space-y-3.5">
                  {industry.challenges.map((challenge, idx) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3.5 rounded-2xl border border-brand-white/[0.07] bg-[#FFFFFF]/90 p-4 text-xs sm:text-sm text-brand-slate"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 font-mono text-[11px] font-bold text-brand-cyan">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed text-brand-white/90">
                        {challenge}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DIGITAL SOLUTIONS THINKSTACK CAN DEVELOP */}
      <section
        aria-labelledby="industry-solutions-heading"
        className="section-spacing relative border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/95 to-[#FFFFFF]"
      >
        <div className="container-shell">
          <SectionHeader
            id="industry-solutions-heading"
            eyebrow="CUSTOM SOFTWARE CAPABILITIES"
            title={
              <>
                Digital Solutions We Can Develop for{" "}
                <span className="text-gradient-brand">{industry.title}.</span>
              </>
            }
            description="We architect bespoke software systems tailored to your exact operational model, team roles, and customer workflows."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {industry.solutionsWeCanDevelop.map((sol, idx) => (
              <motion.article
                key={sol.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#E8F1FE]/85 p-6 sm:p-8 backdrop-blur-xl hover:border-brand-cyan/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 font-mono text-xs font-bold text-brand-cyan">
                      0{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-brand-cyan">
                      <Wrench className="h-3 w-3" />
                      Custom Buildable Solution
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-white">
                    {sol.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                    {sol.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RECOMMENDED SERVICES & 5. SUITABLE TECHNOLOGIES */}
      <section
        aria-labelledby="recommended-services-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <SectionHeader
            id="recommended-services-heading"
            eyebrow="RECOMMENDED ENGINEERING SERVICES"
            title={
              <>
                Core Services for{" "}
                <span className="text-gradient-brand">{industry.title}.</span>
              </>
            }
            description="Combine our specialized engineering capabilities to build a cohesive platform for your organization."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {recommendedServices.map((service) => {
              const ServiceIcon = SERVICE_ICONS[service.iconName];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/85 p-6 sm:p-7 transition-all hover:border-brand-cyan/45 hover:bg-[#E8F1FE]/90"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                          <ServiceIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-brand-white/[0.08] bg-brand-navy/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                          {service.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-brand-slate">
                        /{service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-brand-white/[0.06] inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan">
                    <span>Explore {service.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Suitable Technologies Bar */}
          <div className="mt-10 rounded-3xl border border-brand-blue/30 bg-[#E8F1FE]/90 p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-md">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                  <Layers className="h-4 w-4" />
                  <span>Suitable Technologies</span>
                </div>
                <h3 className="mt-1 font-heading text-xl font-bold text-brand-white">
                  Recommended Tech Stack for {industry.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                  Production-ready frameworks and databases frequently selected for this sector:
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {industry.suitableTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-brand-cyan/30 bg-brand-navy/90 px-3.5 py-2 font-mono text-xs font-semibold text-brand-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Explore Other Industries Strip */}
          <div className="mt-14 pt-10 border-t border-brand-white/[0.07]">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-slate mb-4">
              Explore Other Sectors We Serve
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {otherIndustries.map((other) => (
                <Link
                  key={other.slug}
                  href={`/industries/${other.slug}`}
                  className="rounded-full border border-brand-white/10 bg-[#FFFFFF]/80 px-4 py-2 text-xs font-medium text-brand-slate hover:border-brand-cyan/45 hover:text-brand-white transition-colors"
                >
                  {other.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Final Project Enquiry CTA */}
          <div className="mt-14 rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#E8F1FE]/95 p-8 sm:p-12 text-center shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14)]">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              Build for {industry.title}
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-brand-white">
              Ready to Discuss Your Custom Software Requirements?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-brand-slate">
              Use our interactive 5-step Project Enquiry Wizard to outline your required features, budget range, and timeline.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all"
              >
                <span>Start Your Project Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-6 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>Explore Delivered Work</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
