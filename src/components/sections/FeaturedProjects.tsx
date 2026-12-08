"use client";

import React, { useState, useEffect } from "react";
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
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { PROJECTS_DATA, type ProjectItem } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const PROJECT_ICONS: Record<ProjectItem["iconName"], React.ElementType> = {
  car: Car,
  monitor: Monitor,
  smartphone: Smartphone,
  workflow: Workflow,
  "shopping-bag": ShoppingBag,
};

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      aria-labelledby="featured-projects-heading"
      className="section-spacing relative overflow-hidden border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/90 via-[#FFFFFF]/95 to-[#FFFFFF]/95"
    >
      {/* Subtle Background Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/3 -z-10 h-[440px] w-[620px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-10 -z-10 h-[380px] w-[420px] rounded-full bg-brand-cyan/8 blur-[135px]"
      />

      <div className="container-shell">
        <SectionHeader
          id="featured-projects-heading"
          eyebrow="OUR WORK & ENGINEERING CAPABILITIES"
          title={
            <>
              Real-World Systems &amp;{" "}
              <span className="text-gradient-brand">
                Engineered Solutions.
              </span>
            </>
          }
          description="Explore selected software systems and engineering architectures across AI automation, desktop software, mobile applications, custom CRMs, and digital commerce."
        />

        {/* 12-Column Portfolio Grid (Featured #1 spans 12 cols, #2-#5 span 6 cols each on lg) */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Fiverr Portfolio Showcase Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#E8F1FE]/95 p-6 sm:p-8 lg:flex-row lg:items-center shadow-[0_18px_45px_-15px_rgba(30,58,138,0.14)]"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <ShieldCheck className="h-4 w-4" />
              <span>Fiverr Portfolio • @webdreamscape</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-white">
              Explore More Delivered Projects &amp; 78 Verified Client Reviews on Fiverr
            </h3>
            <p className="text-xs sm:text-sm text-brand-slate max-w-2xl">
              Browse additional full-stack web apps, automation systems, and verified client order history directly on my Fiverr profile.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-brand-white hover:border-brand-cyan hover:text-brand-blue transition-colors"
            >
              <span>All Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://www.fiverr.com/webdreamscape"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.5)] hover:scale-[1.02] transition-all"
            >
              <span>Open Fiverr Portfolio</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Interactive Architectural Case Study Drawer / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: () => void;
}

function ProjectCard({ project, index, onInspect }: ProjectCardProps) {
  const Icon = PROJECT_ICONS[project.iconName];
  const isCyan = project.accent === "cyan";
  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.07,
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 backdrop-blur-xl",
        isFeatured
          ? "lg:col-span-12 border-brand-cyan/35 bg-gradient-to-br from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#FFFFFF]/95 hover:border-brand-cyan/60 hover:shadow-[0_22px_55px_-15px_rgba(56,189,248,0.25)]"
          : "lg:col-span-6 border-brand-white/[0.08] bg-[#FFFFFF]/85 hover:border-brand-blue/45 hover:bg-[#E8F1FE]/90 hover:shadow-[0_18px_45px_-15px_rgba(59,130,246,0.22)]"
      )}
    >
      {/* Top Illuminated Accent Line */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-55 transition-opacity duration-300 group-hover:opacity-100",
          isCyan
            ? "bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
            : "bg-gradient-to-r from-transparent via-brand-blue to-transparent"
        )}
      />

      <div
        className={cn(
          "flex flex-col h-full p-6 sm:p-8 gap-7",
          isFeatured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
        )}
      >
        {/* Conceptual System Schematic Preview Area */}
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/90 p-5",
            isFeatured ? "lg:col-span-6 lg:order-2" : "w-full"
          )}
        >
          {/* Subtle Grid Background inside Schematic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
          />

          {/* Top Bar of Conceptual Preview */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-brand-white/[0.07] pb-3.5 mb-5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-brand-blue/80" />
                <span className="h-2 w-2 rounded-full bg-brand-cyan/80" />
                <span className="h-2 w-2 rounded-full bg-brand-white/25" />
              </div>
              <span className="font-mono text-[10px] font-medium text-brand-slate">
                {project.previewLabel}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-cyan">
              {project.projectTypeLabel}
            </span>
          </div>

          {/* 3-Node System Flow Diagram */}
          <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {project.schematicNodes.map((node, nodeIdx) => (
              <div
                key={node.label}
                className="relative flex flex-col justify-between rounded-xl border border-brand-white/[0.08] bg-[#E8F1FE]/90 p-3.5 transition-colors group-hover:border-brand-blue/30"
              >
                <div className="flex items-center justify-between gap-1.5 mb-2">
                  <span className="font-mono text-[10px] font-bold text-brand-cyan">
                    0{nodeIdx + 1}
                  </span>
                  {nodeIdx < 2 && (
                    <ArrowRight
                      className="hidden sm:block h-3 w-3 text-brand-blue/70"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <span className="font-heading text-xs font-bold text-brand-white leading-snug">
                  {node.label}
                </span>
                <span className="mt-1 text-[11px] text-brand-slate leading-tight">
                  {node.sublabel}
                </span>
              </div>
            ))}
          </div>

          {/* Schematic Footer Telemetry */}
          <div className="relative z-10 mt-4 pt-3 border-t border-brand-white/[0.06] flex items-center justify-between text-[11px] text-brand-slate">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Terminal className="h-3 w-3 text-brand-cyan" />
              <span>Architecture Flow</span>
            </span>
            <span className="font-mono text-[10px] text-brand-cyan/90">
              {project.category}
            </span>
          </div>
        </div>

        {/* Project Copy, Modules, Tech Badges & Actions */}
        <div
          className={cn(
            "flex flex-col justify-between flex-1",
            isFeatured && "lg:col-span-6 lg:order-1"
          )}
        >
          <div>
            {/* Top Meta Row: Icon + Category Badge + Index */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105",
                    isCyan
                      ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan"
                      : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <span className="inline-flex items-center rounded-full border border-brand-blue/30 bg-brand-deep/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase text-brand-cyan">
                  {project.category}
                </span>
              </div>

              <span className="font-heading text-xs font-bold tracking-widest text-brand-slate/45">
                /{project.number}
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="mt-5 font-heading text-2xl sm:text-[1.65rem] font-bold tracking-tight text-brand-white group-hover:text-brand-cyan transition-colors">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-brand-slate">
              {project.description}
            </p>

            {/* Key Engineered Modules */}
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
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

          {/* Technology Badges & Action Footer */}
          <div className="mt-6 pt-5 border-t border-brand-white/[0.07] flex flex-col gap-5">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-lg border border-brand-white/[0.08] bg-brand-navy/80 px-2.5 py-1 font-mono text-[11px] font-medium text-brand-slate transition-colors group-hover:border-brand-blue/30 group-hover:text-brand-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onInspect}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-cyan transition-colors hover:text-brand-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md cursor-pointer"
              >
                <span>Explore Case Study</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-cyan/35 bg-brand-cyan/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-brand-cyan group-hover:text-brand-navy">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate hover:text-brand-white transition-colors"
              >
                <span>Request Similar Architecture</span>
                <ArrowRight className="h-3.5 w-3.5 text-brand-blue" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
}

function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const Icon = PROJECT_ICONS[project.iconName];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-brand-navy/85 backdrop-blur-md"
      />

      {/* Modal Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-brand-cyan/40 bg-[#FFFFFF] p-5 sm:p-8 shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14),0_0_40px_-10px_rgba(56,189,248,0.3)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-brand-white/10 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                  {project.category}
                </span>
                <span className="rounded-full border border-brand-white/10 bg-brand-navy/80 px-2 py-0.5 font-mono text-[10px] text-brand-slate">
                  {project.projectTypeLabel}
                </span>
              </div>
              <h3
                id="modal-project-title"
                className="mt-1 font-heading text-2xl font-bold text-brand-white"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-white/10 bg-brand-navy/70 text-brand-slate hover:border-brand-cyan/40 hover:text-brand-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-5 space-y-5">
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              System Overview
            </h4>
            <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-brand-slate">
              {project.description}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-white/85">
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Core Engineered Modules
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
              Technologies &amp; Capabilities Used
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

        {/* Footer CTA */}
        <div className="mt-7 pt-5 border-t border-brand-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-xs text-brand-slate">
            Interested in building a similar system for your business?
          </span>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:opacity-95"
          >
            <span>Discuss a Similar Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
