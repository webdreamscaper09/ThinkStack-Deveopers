"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Target,
  Cpu,
  MessagesSquare,
  ShieldCheck,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { WHY_THINKSTACK_DATA, type DifferentiatorItem } from "@/data/differentiators";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const DIFFERENTIATOR_ICONS: Record<
  DifferentiatorItem["iconName"],
  React.ElementType
> = {
  "code-2": Code2,
  layers: Layers,
  target: Target,
  cpu: Cpu,
  "messages-square": MessagesSquare,
  "shield-check": ShieldCheck,
};

export function WhyThinkStack() {
  return (
    <section
      id="about"
      aria-labelledby="why-thinkstack-heading"
      className="section-spacing relative overflow-hidden border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/90 to-[#FFFFFF]/95"
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-[140px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="why-thinkstack-heading"
          eyebrow="WHY THINKSTACK DEVELOPERS"
          title={
            <>
              Technology That Works as{" "}
              <span className="text-gradient-brand">
                Hard as Your Business.
              </span>
            </>
          }
          description="We combine rigorous software engineering standards with commercial pragmatism—delivering custom digital systems that remain fast, maintainable, and adaptable as your organization evolves."
        />

        {/* Six Differentiators Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_THINKSTACK_DATA.map((item, idx) => {
            const Icon = DIFFERENTIATOR_ICONS[item.iconName];
            const isCyan = item.accent === "cyan";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-white/[0.08] bg-[#E8F1FE]/75 p-7 transition-all duration-300 backdrop-blur-xl hover:border-brand-cyan/45 hover:bg-[#E8F1FE]/90 hover:shadow-[0_20px_50px_-15px_rgba(56,189,248,0.2)]"
              >
                {/* Top Illuminated Edge Line */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-50 transition-opacity duration-300 group-hover:opacity-100",
                    isCyan
                      ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
                      : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
                  )}
                />

                <div>
                  {/* Top Row: Icon + Architectural Index Badge */}
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-105",
                        isCyan
                          ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan shadow-[0_0_20px_-6px_rgba(56,189,248,0.4)]"
                          : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan shadow-[0_0_20px_-6px_rgba(59,130,246,0.4)]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-slate/70">
                        {item.subtitle}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-brand-white/[0.08] bg-brand-navy/80 font-mono text-xs font-bold text-brand-cyan">
                        {item.index}
                      </span>
                    </div>
                  </div>

                  {/* Title & Detailed Copy */}
                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Engineering Spec Bar */}
                <div className="mt-6 pt-4 border-t border-brand-white/[0.07] flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                  <span className="font-mono text-[11px] text-brand-white/80 truncate">
                    {item.architectureSpec}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Architectural Commitment Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-blue/25 bg-[#E8F1FE]/85 px-6 py-5 sm:flex-row sm:items-center sm:px-8 backdrop-blur-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-brand-cyan w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              Engineering Standard
            </span>
            <p className="text-sm text-brand-slate">
              Every project includes clean source code ownership, documented architecture, and responsive multi-device verification.
            </p>
          </div>

          <Link
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-white hover:text-brand-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md"
          >
            <span>Start a Technical Consultation</span>
            <ArrowRight className="h-4 w-4 text-brand-cyan transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
