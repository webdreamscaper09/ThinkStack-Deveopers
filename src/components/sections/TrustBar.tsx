"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Award,
  Star,
  MessageSquareCheck,
  ShieldCheck,
  UserCheck,
  ExternalLink,
} from "lucide-react";
import { FOUNDER_TRUST_METRICS, type FounderTrustMetric } from "@/data/differentiators";
import { DeveloperPortrait } from "@/components/ui/DeveloperPortrait";
import { FiverrReviewsReel } from "@/components/ui/FiverrReviewsReel";
import { CoreTeamGrid } from "@/components/ui/CoreTeamGrid";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<FounderTrustMetric["iconName"], React.ElementType> = {
  calendar: Calendar,
  award: Award,
  star: Star,
  "message-square-check": MessageSquareCheck,
};

export function TrustBar() {
  return (
    <section
      id="testimonials"
      aria-label="Founder Track Record and Verified Credentials"
      className="relative z-10 py-8 sm:py-12 border-y border-brand-white/[0.07] bg-gradient-to-r from-[#FFFFFF]/90 via-[#E8F1FE]/90 to-[#FFFFFF]/90 backdrop-blur-xl"
    >
      <div className="container-shell">
        {/* Source Attribution Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-brand-white/[0.07] pb-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 text-brand-cyan">
              <UserCheck className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-brand-cyan">
                  AR Rehman — Founder&apos;s Verified Track Record
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/30 bg-brand-blue/15 px-2.5 py-0.5 text-[10px] font-medium text-brand-white">
                  <ShieldCheck className="h-3 w-3 text-brand-cyan" />
                  Source: Fiverr &amp; Direct Engineering History
                </span>
              </div>
              <p className="mt-0.5 text-xs text-brand-slate">
                Proven engineering credentials and verified buyer reviews earned by our founder AR Rehman on Fiverr prior to establishing ThinkStack Developers.
              </p>
            </div>
          </div>

          <a
            href="https://www.fiverr.com/webdreamscape"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
          >
            <span>View Fiverr Portfolio</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Animated Full Stack Developer Portrait + Credibility Cards */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-4 flex justify-center py-2"
          >
            <DeveloperPortrait size="md" showFiverrCta />
          </motion.div>

          {/* Credibility Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FOUNDER_TRUST_METRICS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const isCyan = item.accent === "cyan";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: "easeOut",
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-white/[0.08] bg-[#E8F1FE]/75 p-5 transition-all duration-300 hover:border-brand-cyan/40 hover:bg-[#E8F1FE]/90 hover:shadow-[0_12px_35px_-12px_rgba(56,189,248,0.22)]"
              >
                {/* Top Subtle Accent Line */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100",
                    isCyan
                      ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
                      : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
                  )}
                />

                {/* Top Row: Icon + Source Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105",
                      isCyan
                        ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan"
                        : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-white/[0.08] bg-brand-navy/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-brand-slate">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isCyan ? "bg-brand-cyan" : "bg-brand-blue"
                      )}
                    />
                    {item.sourceBadge}
                  </span>
                </div>

                {/* Primary Value & Full Label */}
                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white">
                      {item.value}
                    </span>
                    {item.id === "rating" && (
                      <div
                        className="flex items-center gap-0.5 text-brand-cyan"
                        aria-hidden="true"
                      >
                        <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
                        <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
                        <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
                        <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
                        <Star className="h-3.5 w-3.5 fill-brand-cyan text-brand-cyan" />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-1 font-heading text-sm font-semibold text-brand-white/95">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-slate">
                    {item.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>

        {/* AR Rehman Single-Line Moving Fiverr Reviews Reel (Directly Below Founder Profile) */}
        <FiverrReviewsReel className="mt-8" />

        {/* Core Engineering Team (Below Founder) */}
        <CoreTeamGrid />
      </div>
    </section>
  );
}
