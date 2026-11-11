"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Server,
  Smartphone,
  Database,
  Cloud,
  Bot,
  Layers,
} from "lucide-react";
import {
  TECH_CATEGORIES,
  TECH_STACK_DATA,
  type TechCategoryId,
  type TechItem,
} from "@/data/techStack";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<TechCategoryId, React.ElementType> = {
  all: Layers,
  frontend: Monitor,
  backend: Server,
  mobile: Smartphone,
  database: Database,
  cloud: Cloud,
  ai: Bot,
};

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>("all");

  const filteredTech = useMemo(() => {
    if (activeCategory === "all") {
      return TECH_STACK_DATA;
    }
    return TECH_STACK_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryMeta = useMemo(
    () =>
      TECH_CATEGORIES.find((cat) => cat.id === activeCategory) ??
      TECH_CATEGORIES[0],
    [activeCategory]
  );

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="section-spacing relative overflow-hidden"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[460px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/8 blur-[150px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="tech-stack-heading"
          eyebrow="MODERN TECHNOLOGY STACK"
          title={
            <>
              Production-Proven Tools Across{" "}
              <span className="text-gradient-brand">Every Layer.</span>
            </>
          }
          description="We engineer solutions using battle-tested frontend, backend, mobile, database, cloud, and AI automation technologies chosen for reliability and long-term maintainability."
        />

        {/* Interactive Category Filter Bar */}
        <div className="mt-12 flex flex-col items-center">
          <div
            role="tablist"
            aria-label="Technology Stack Categories"
            className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/85 p-2 backdrop-blur-xl"
          >
            {TECH_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = activeCategory === category.id;
              const count =
                category.id === "all"
                  ? TECH_STACK_DATA.length
                  : TECH_STACK_DATA.filter((t) => t.category === category.id)
                      .length;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan cursor-pointer",
                    isSelected
                      ? "text-brand-white"
                      : "text-brand-slate hover:text-brand-white"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tech-stack-active-tab"
                      className="absolute inset-0 rounded-xl border border-brand-cyan/40 bg-gradient-to-r from-brand-blue/30 to-brand-cyan/20 shadow-[0_0_25px_-5px_rgba(56,189,248,0.45)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <Icon
                    className={cn(
                      "relative z-10 h-4 w-4 transition-colors",
                      isSelected ? "text-brand-cyan" : "text-brand-slate"
                    )}
                  />
                  <span className="relative z-10">{category.label}</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                      isSelected
                        ? "bg-brand-cyan/20 text-brand-cyan"
                        : "bg-brand-white/[0.06] text-brand-slate"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Context Description */}
          <p className="mt-4 text-center text-xs sm:text-sm text-brand-slate">
            {activeCategoryMeta.description}
          </p>
        </div>

        {/* Technology Cards Matrix */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => (
              <TechStackCard key={tech.id} tech={tech} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

interface TechStackCardProps {
  tech: TechItem;
}

function TechStackCard({ tech }: TechStackCardProps) {
  const isCyan = tech.accent === "cyan";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-4 transition-all duration-300 backdrop-blur-xl hover:border-brand-cyan/45 hover:bg-[#E8F1FE]/90 hover:shadow-[0_14px_35px_-12px_rgba(56,189,248,0.22)]"
    >
      {/* Custom Architectural Monogram Badge */}
      <div
        className={cn(
          "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-heading text-sm font-bold tracking-tight transition-all duration-300 group-hover:scale-105",
          isCyan
            ? "border-brand-cyan/35 bg-gradient-to-br from-brand-cyan/18 to-brand-blue/10 text-brand-cyan shadow-[0_0_18px_-5px_rgba(56,189,248,0.4)]"
            : "border-brand-blue/35 bg-gradient-to-br from-brand-blue/20 to-brand-cyan/10 text-brand-white group-hover:text-brand-cyan shadow-[0_0_18px_-5px_rgba(59,130,246,0.4)]"
        )}
      >
        <span>{tech.monogram}</span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full",
            isCyan ? "bg-brand-cyan" : "bg-brand-blue"
          )}
        />
      </div>

      {/* Technology Name, Role & Category Pill */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-base font-bold text-brand-white truncate group-hover:text-brand-cyan transition-colors">
            {tech.name}
          </h3>
          <span className="shrink-0 rounded border border-brand-white/[0.07] bg-brand-navy/70 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-brand-slate">
            {tech.categoryLabel.split(" ")[0]}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-brand-slate truncate">{tech.role}</p>
      </div>
    </motion.div>
  );
}
