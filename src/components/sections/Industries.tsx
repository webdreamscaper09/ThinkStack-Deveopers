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
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { INDUSTRIES_DATA, type IndustryItem } from "@/data/industries";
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

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="section-spacing relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-brand-cyan/8 blur-[140px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="industries-heading"
          eyebrow="INDUSTRIES WE SERVE"
          title={
            <>
              Domain-Focused Solutions Across{" "}
              <span className="text-gradient-brand">Key Sectors.</span>
            </>
          }
          description="We adapt our engineering architecture to the regulatory, operational, and customer expectations of each industry we partner with."
        />

        {/* 12-Column Responsive Industry Grid (6 cards in 3-col layout + 7th featured full-width card) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <IndustryCard key={industry.id} industry={industry} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface IndustryCardProps {
  industry: IndustryItem;
  index: number;
}

function IndustryCard({ industry, index }: IndustryCardProps) {
  const Icon = INDUSTRY_ICONS[industry.iconName];
  const isCyan = industry.accent === "cyan";
  const isFeatured = Boolean(industry.featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.06,
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-7 transition-all duration-300 backdrop-blur-xl",
        isFeatured
          ? "md:col-span-2 lg:col-span-12 border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/90 via-[#E8F1FE]/95 to-[#FFFFFF]/95 hover:border-brand-cyan/60 hover:shadow-[0_20px_50px_-15px_rgba(56,189,248,0.25)]"
          : "md:col-span-1 lg:col-span-4 border-brand-white/[0.08] bg-[#FFFFFF]/80 hover:border-brand-blue/45 hover:bg-[#E8F1FE]/90 hover:shadow-[0_18px_45px_-15px_rgba(59,130,246,0.2)]"
      )}
    >
      {/* Top Edge Highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px opacity-50 transition-opacity duration-300 group-hover:opacity-100",
          isCyan
            ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
            : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
        )}
      />

      <div
        className={cn(
          "flex flex-col justify-between h-full gap-6",
          isFeatured && "lg:flex-row lg:items-center lg:gap-10"
        )}
      >
        {/* Left / Main Industry Info */}
        <div className={cn("flex flex-col", isFeatured && "lg:max-w-2xl")}>
          {/* Icon + Sector Tag */}
          <div className="flex items-center justify-between gap-3">
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105",
                isCyan
                  ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan"
                  : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan"
              )}
            >
              <Icon className="h-5 w-5" />
            </div>

            <span className="inline-flex items-center rounded-full border border-brand-white/[0.08] bg-brand-navy/65 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase text-brand-cyan">
              {industry.sectorTag}
            </span>
          </div>

          <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
            <Link
              href={industry.href}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md"
            >
              {industry.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
            {industry.description}
          </p>
        </div>

        {/* Capabilities Checklist + Action Link */}
        <div
          className={cn(
            "flex flex-col justify-between gap-4 pt-5 border-t border-brand-white/[0.07]",
            isFeatured &&
              "lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 lg:min-w-[360px]"
          )}
        >
          <ul className="space-y-2">
            {industry.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-2 text-xs sm:text-[13px] text-brand-white/85"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex items-center justify-between">
            <Link
              href={industry.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-brand-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md"
            >
              <span>Explore {industry.title.split(" ")[0]} Solutions</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
