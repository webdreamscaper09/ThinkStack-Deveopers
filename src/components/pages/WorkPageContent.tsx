"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Monitor,
  Smartphone,
  Workflow,
  ShoppingBag,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Layers,
  Terminal,
  X,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { PROJECTS_DATA, type ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const PROJECT_ICONS: Record<ProjectItem["iconName"], React.ElementType> = {
  car: Car,
  monitor: Monitor,
  smartphone: Smartphone,
  workflow: Workflow,
  "shopping-bag": ShoppingBag,
};

export function WorkPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS_DATA.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Close case study modal on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && activeCaseStudy) {
        setActiveCaseStudy(null);
      }
    };
    if (activeCaseStudy) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCaseStudy]);

  return (
    <div className="relative overflow-hidden">
      {/* 1. PORTFOLIO HERO */}
      <section
        aria-labelledby="work-page-heading"
        className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[150px]"
        />

        <div className="container-shell">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-deep/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-brand-cyan" />
              <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-brand-cyan">
                PORTFOLIO &amp; ENGINEERING CASE STUDIES
              </span>
            </motion.div>

            <motion.h1
              id="work-page-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-heading text-4xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Delivered Systems &amp;{" "}
              <span className="text-gradient-brand">
                Solution Architectures.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
            >
              Explore our development work across AI automation, Electron desktop software, Flutter mobile applications, custom CRMs, and responsive e-commerce platforms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-7 flex justify-center"
            >
              <a
                href="https://www.fiverr.com/webdreamscape"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:scale-[1.02] transition-all"
              >
                <span>View Full Fiverr Portfolio (fiverr.com/webdreamscape)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="mt-11 flex justify-center">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/85 p-2 backdrop-blur-xl"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
                      isSelected
                        ? "text-brand-white"
                        : "text-brand-slate hover:text-brand-white"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="work-filter-pill"
                        className="absolute inset-0 rounded-xl border border-brand-cyan/40 bg-gradient-to-r from-brand-blue/30 to-brand-cyan/20 shadow-[0_0_25px_-5px_rgba(56,189,248,0.45)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PORTFOLIO CASE STUDIES GRID */}
      <section
        aria-label="Portfolio Projects"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <motion.div layout className="space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <PortfolioCaseCard
                  key={project.id}
                  project={project}
                  onOpenDetail={() => setActiveCaseStudy(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. BOTTOM CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="container-shell">
          <div className="rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#E8F1FE]/95 p-8 sm:p-12 text-center shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14)]">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              Have a Similar System in Mind?
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-brand-white">
              Let&apos;s Architect Your Custom Software Solution
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-brand-slate">
              Share your workflow goals and required features in our interactive Project Enquiry Wizard to start your consultation.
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
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-6 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>Explore Engineering Services</span>
              </Link>
              <a
                href="https://www.fiverr.com/webdreamscape"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/35 bg-white px-6 py-3.5 text-sm font-semibold text-brand-blue hover:border-brand-cyan transition-colors"
              >
                <span>Fiverr Portfolio (@webdreamscape)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <WorkCaseStudyModal
            project={activeCaseStudy}
            onClose={() => setActiveCaseStudy(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

interface PortfolioCaseCardProps {
  project: ProjectItem;
  onOpenDetail: () => void;
}

function PortfolioCaseCard({ project, onOpenDetail }: PortfolioCaseCardProps) {
  const Icon = PROJECT_ICONS[project.iconName];
  const isCyan = project.accent === "cyan";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35 }}
      className="group relative overflow-hidden rounded-3xl border border-brand-white/10 bg-gradient-to-br from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#FFFFFF]/98 p-6 sm:p-9 backdrop-blur-xl transition-all hover:border-brand-cyan/50"
    >
      {/* Top Illuminated Accent Line */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-0.5",
          isCyan
            ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
            : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
        )}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Project Details, Modules & Tech Stack */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                    isCyan
                      ? "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan"
                      : "border-brand-blue/40 bg-brand-blue/20 text-brand-blue"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    PROJECT {project.number} • {project.category}
                  </span>
                  <span className="font-mono text-xs text-brand-slate">
                    {project.projectTypeLabel}
                  </span>
                </div>
              </div>
            </div>

            <h2 className="mt-5 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
              {project.title}
            </h2>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-brand-white/90">
              {project.description}
            </p>

            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-brand-slate">
              {project.architectureSummary}
            </p>

            {/* Key Modules */}
            <div className="mt-5">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan mb-2.5">
                Engineered Capabilities &amp; Modules
              </span>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.keyModules.map((mod) => (
                  <li
                    key={mod}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-brand-white/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack Badges & Actions */}
          <div className="pt-5 border-t border-brand-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-brand-white/10 bg-brand-navy/85 px-2.5 py-1 font-mono text-[11px] font-medium text-brand-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={onOpenDetail}
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/15 px-4 py-2 text-xs font-semibold text-brand-cyan hover:bg-brand-cyan hover:text-brand-navy transition-colors cursor-pointer"
              >
                <span>Inspect Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Conceptual Architecture Preview Schematic */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-brand-white/10 bg-[#F1F6FE]/95 p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
            />

            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-brand-white/[0.08] pb-3.5 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-blue" />
                <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                <span className="font-mono text-[10px] text-brand-slate ml-1">
                  {project.previewLabel}
                </span>
              </div>
              <Terminal className="h-3.5 w-3.5 text-brand-cyan" />
            </div>

            <div className="relative z-10 space-y-3">
              {project.schematicNodes.map((node, idx) => (
                <div
                  key={node.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-brand-white/[0.08] bg-[#E8F1FE]/90 p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 font-mono text-[11px] font-bold text-brand-cyan">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="font-heading text-xs sm:text-sm font-bold text-brand-white">
                        {node.label}
                      </div>
                      <div className="text-[11px] text-brand-slate">
                        {node.sublabel}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-brand-cyan/80">
                    LAYER 0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface WorkCaseStudyModalProps {
  project: ProjectItem;
  onClose: () => void;
}

function WorkCaseStudyModal({ project, onClose }: WorkCaseStudyModalProps) {
  const Icon = PROJECT_ICONS[project.iconName];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-brand-navy/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-brand-cyan/40 bg-[#FFFFFF] p-5 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-brand-white/10 pb-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                {project.category} • {project.projectTypeLabel}
              </span>
              <h3
                id="case-study-modal-title"
                className="mt-1 font-heading text-xl sm:text-2xl font-bold text-brand-white"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-white/10 bg-brand-navy/70 text-brand-slate hover:text-brand-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Architectural Summary
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-white/90">
              {project.description}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-slate">
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Engineered System Modules
            </h4>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.keyModules.map((mod) => (
                <li
                  key={mod}
                  className="flex items-start gap-2 rounded-xl border border-brand-white/[0.07] bg-brand-navy/60 p-3 text-xs text-brand-white/90"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Technology Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-blue/30 bg-brand-deep/80 px-3 py-1 font-mono text-xs text-brand-white"
                >
                  <Layers className="h-3 w-3 text-brand-cyan" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-brand-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-xs text-brand-slate">
            Want to build a similar architecture for your organization?
          </span>
          <Link
            href="/contact#contact"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-2.5 text-xs sm:text-sm font-semibold text-white"
          >
            <span>Start a Similar Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
