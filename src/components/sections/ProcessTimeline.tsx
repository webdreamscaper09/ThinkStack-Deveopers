"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Network,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PROCESS_STAGES, type ProcessStage } from "@/data/techStack";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const STAGE_ICONS: Record<ProcessStage["iconName"], React.ElementType> = {
  compass: Compass,
  network: Network,
  "pen-tool": PenTool,
  "code-2": Code2,
  "shield-check": ShieldCheck,
  rocket: Rocket,
};

export function ProcessTimeline() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-spacing relative overflow-hidden border-t border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/95 to-[#FFFFFF]"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-36 -z-10 h-[420px] w-[420px] rounded-full bg-brand-blue/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -left-36 -z-10 h-[420px] w-[420px] rounded-full bg-brand-cyan/8 blur-[140px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="process-heading"
          eyebrow="HOW WE ENGINEER SOFTWARE"
          title={
            <>
              From Concept to Code.{" "}
              <span className="text-gradient-brand">From Code to Impact.</span>
            </>
          }
          description="Our structured six-stage engineering methodology keeps every milestone predictable, transparent, and aligned with your operational goals."
        />

        {/* Connected Timeline Grid */}
        <div className="relative mt-16">
          {/* Desktop Horizontal Connector Track Behind Top & Bottom Rows */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-[2.25rem] left-12 right-12 h-px bg-gradient-to-r from-brand-cyan/10 via-brand-blue/45 to-brand-cyan/10"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.iconName];
              const isCyan = stage.accent === "cyan";

              return (
                <motion.article
                  key={stage.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-white/[0.08] bg-[#E8F1FE]/85 p-7 transition-all duration-300 backdrop-blur-xl hover:border-brand-cyan/45 hover:bg-[#E8F1FE]/95 hover:shadow-[0_20px_50px_-15px_rgba(56,189,248,0.22)]"
                >
                  {/* Top Illuminated Edge Line */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-55 transition-opacity duration-300 group-hover:opacity-100",
                      isCyan
                        ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
                        : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
                    )}
                  />

                  <div>
                    {/* Stage Header: Number Node + Phase Tag + Icon */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border font-heading text-base font-bold transition-all duration-300 group-hover:scale-105",
                            isCyan
                              ? "border-brand-cyan/45 bg-brand-cyan/15 text-brand-cyan shadow-[0_0_22px_-5px_rgba(56,189,248,0.45)]"
                              : "border-brand-blue/45 bg-brand-blue/20 text-brand-white group-hover:text-brand-cyan shadow-[0_0_22px_-5px_rgba(59,130,246,0.45)]"
                          )}
                        >
                          <span>{stage.number}</span>
                        </div>

                        <div>
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                            STAGE {stage.number}
                          </span>
                          <span className="font-mono text-[11px] text-brand-slate">
                            {stage.phaseTag}
                          </span>
                        </div>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-white/[0.08] bg-brand-navy/70 text-brand-slate group-hover:border-brand-cyan/35 group-hover:text-brand-cyan transition-colors">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>

                    {/* Stage Title & Description */}
                    <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
                      {stage.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                      {stage.description}
                    </p>
                  </div>

                  {/* Stage Deliverables Footer */}
                  <div className="mt-6 pt-4 border-t border-brand-white/[0.07]">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-slate/80 mb-2.5">
                      Key Outputs
                    </span>
                    <ul className="space-y-1.5">
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-brand-white/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom Lifecycle Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-blue/30 bg-gradient-to-r from-[#E8F1FE]/90 via-[#FFFFFF]/90 to-[#E8F1FE]/90 px-6 py-5 sm:flex-row sm:items-center sm:px-8 backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-brand-cyan w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse" />
              Ready for Stage 01?
            </span>
            <p className="text-sm text-brand-slate">
              Share your business requirements or workflow bottleneck and receive a structured architectural roadmap.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] transition-all hover:scale-[1.02]"
          >
            <span>Book Discovery Session</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
