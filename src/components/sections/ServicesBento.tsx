"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Globe,
  Workflow,
  Smartphone,
  ShoppingBag,
  Database,
  Calculator,
  Cpu,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Layers,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem, type ServiceBentoSpan } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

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

const SPAN_CLASSES: Record<ServiceBentoSpan, string> = {
  "large-left": "md:col-span-2 lg:col-span-7",
  "medium-right": "md:col-span-1 lg:col-span-5",
  third: "md:col-span-1 lg:col-span-4",
  "medium-left": "md:col-span-1 lg:col-span-5",
  "large-right": "md:col-span-2 lg:col-span-7",
  "full-banner": "md:col-span-2 lg:col-span-12",
};

export function ServicesBento() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-spacing relative overflow-hidden"
    >
      {/* Ambient Section Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 -z-10 h-[440px] w-[440px] rounded-full bg-brand-blue/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-40 -z-10 h-[440px] w-[440px] rounded-full bg-brand-cyan/10 blur-[140px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="services-heading"
          eyebrow="CORE ENGINEERING CAPABILITIES"
          title={
            <>
              End-to-End Software{" "}
              <span className="text-gradient-brand">Engineered for Scale.</span>
            </>
          }
          description="From autonomous AI workflows to bespoke enterprise portals and quotation engines, we build production-ready software systems tailored to your exact operational model."
        />

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <ServiceBentoCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceBentoCardProps {
  service: ServiceItem;
  index: number;
}

function ServiceBentoCard({ service, index }: ServiceBentoCardProps) {
  const Icon = SERVICE_ICONS[service.iconName];
  const isCyan = service.accent === "cyan";
  const isFullBanner = service.span === "full-banner";
  const isLarge =
    service.span === "large-left" ||
    service.span === "large-right" ||
    service.span === "full-banner";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: (index % 4) * 0.06,
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 transition-all duration-300 backdrop-blur-xl",
        SPAN_CLASSES[service.span],
        isLarge
          ? "border-brand-blue/25 bg-gradient-to-br from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#FFFFFF]/95 hover:border-brand-cyan/50 hover:shadow-[0_20px_50px_-15px_rgba(56,189,248,0.22)]"
          : "border-brand-white/[0.08] bg-[#FFFFFF]/80 hover:border-brand-blue/45 hover:bg-[#E8F1FE]/90 hover:shadow-[0_18px_45px_-15px_rgba(59,130,246,0.2)]"
      )}
    >
      {/* Top Edge Glow Highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px opacity-50 transition-opacity duration-300 group-hover:opacity-100",
          isCyan
            ? "bg-gradient-to-r from-transparent via-brand-cyan/70 to-transparent"
            : "bg-gradient-to-r from-transparent via-brand-blue/70 to-transparent"
        )}
      />

      {/* Corner Radial Spotlight on Hover */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          isCyan ? "bg-brand-cyan/15" : "bg-brand-blue/15"
        )}
      />

      <div
        className={cn(
          "relative z-10 flex flex-col justify-between h-full gap-6",
          isFullBanner && "lg:flex-row lg:items-center lg:gap-10"
        )}
      >
        {/* Main Content Block */}
        <div className={cn("flex flex-col", isFullBanner && "lg:max-w-2xl")}>
          {/* Header Row: Icon + Category + Number */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-105",
                  isCyan
                    ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan shadow-[0_0_20px_-6px_rgba(56,189,248,0.4)]"
                    : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan shadow-[0_0_20px_-6px_rgba(59,130,246,0.4)]"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-white/[0.08] bg-brand-navy/60 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase text-brand-cyan">
                {service.category}
              </span>
            </div>

            <span className="font-heading text-xs font-bold tracking-widest text-brand-slate/45 group-hover:text-brand-cyan/70 transition-colors">
              /{service.number}
            </span>
          </div>

          {/* Service Title & Description */}
          <h3 className="mt-6 font-heading text-xl sm:text-2xl font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
            <Link
              href={service.href}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-slate">
            {service.description}
          </p>

          {/* Key Architectural Deliverables */}
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs sm:text-[13px] text-brand-white/85"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer / Right Block: Tech Stack Tags + Explore Service Link */}
        <div
          className={cn(
            "flex flex-col justify-between gap-5 pt-5 border-t border-brand-white/[0.07]",
            isFullBanner &&
              "lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 lg:min-w-[340px]"
          )}
        >
          {/* Decorative Architectural Sub-Visual for Full Banner Card */}
          {isFullBanner && (
            <div className="rounded-2xl border border-brand-blue/25 bg-brand-navy/70 p-4">
              <div className="flex items-center justify-between text-xs text-brand-slate mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand-cyan">
                  <Sparkles className="h-3.5 w-3.5" />
                  Bespoke System Blueprint
                </span>
                <span className="rounded bg-brand-blue/20 px-2 py-0.5 font-mono text-[10px] text-brand-white">
                  Tailored Scope
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-brand-slate">
                <Layers className="h-4 w-4 text-brand-blue shrink-0" />
                <span>Discovery &rarr; Architecture &rarr; Sprint Execution &rarr; Scale</span>
              </div>
            </div>
          )}

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-1.5">
            {service.techTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-lg border border-brand-white/[0.08] bg-brand-navy/75 px-2.5 py-1 font-mono text-[11px] font-medium text-brand-slate transition-colors group-hover:border-brand-blue/30 group-hover:text-brand-white/90"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Explore Services Action Link */}
          <div className="flex items-center justify-between pt-1">
            <Link
              href={service.href}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-cyan transition-colors hover:text-brand-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md"
            >
              <span>Explore Services</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-cyan/35 bg-brand-cyan/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-brand-cyan group-hover:text-brand-navy">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
