"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Globe,
  Layers,
  Smartphone,
  Database,
  Cpu,
  ShieldCheck,
  Workflow,
  Terminal,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  icon: React.ElementType;
  accentColor: "cyan" | "blue";
  specs: string[];
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "ai-automation",
    title: "AI Automation",
    subtitle: "Autonomous Agents & LLM Workflows",
    tag: "AI ENGINE",
    icon: Bot,
    accentColor: "cyan",
    specs: ["RAG & Vector Pipelines", "Intelligent Process Routing"],
  },
  {
    id: "web-apps",
    title: "Web Applications",
    subtitle: "Cloud-Native SaaS & Enterprise Portals",
    tag: "FRONTEND / EDGE",
    icon: Globe,
    accentColor: "blue",
    specs: ["Distributed Edge Rendering", "Real-Time Collaborative UI"],
  },
  {
    id: "crm-systems",
    title: "CRM Systems",
    subtitle: "Custom Operations & Pipeline Core",
    tag: "ENTERPRISE OPS",
    icon: Workflow,
    accentColor: "cyan",
    specs: ["Bi-Directional ERP Sync", "Automated Lifecycle Triggers"],
  },
  {
    id: "mobile-apps",
    title: "Mobile Applications",
    subtitle: "iOS & Android High-Performance Apps",
    tag: "MOBILE NATIVE",
    icon: Smartphone,
    accentColor: "blue",
    specs: ["Offline-First State Sync", "Biometric Security Layer"],
  },
  {
    id: "database-infra",
    title: "Database Infrastructure",
    subtitle: "Multi-Region Data & Cloud Clusters",
    tag: "DATA LAYER",
    icon: Database,
    accentColor: "cyan",
    specs: ["Zero-Downtime Replication", "Encrypted High-Throughput I/O"],
  },
];

export function Hero() {
  const [activeNodeId, setActiveNodeId] = useState<string>("ai-automation");

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32"
    >
      {/* Subtle Hero Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 -z-10 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-brand-cyan/10 blur-[140px]"
      />

      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN — Copy, Eyebrow, Headline, Description, CTAs */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            {/* Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-blue/35 bg-brand-deep/80 px-4 py-1.5 backdrop-blur-md shadow-[0_0_25px_-6px_rgba(59,130,246,0.4)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-brand-cyan">
                THINK BEYOND. BUILD BEYOND.
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="font-heading text-[2rem] font-bold tracking-tight text-brand-white sm:text-5xl lg:text-[3.35rem] xl:text-6xl leading-[1.1]"
            >
              We Engineer{" "}
              <span className="text-gradient-brand">Digital Solutions</span>{" "}
              That Move Businesses Forward.
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-brand-slate"
            >
              From intelligent AI automation to powerful custom applications, we
              engineer digital experiences that help businesses operate smarter,
              innovate faster, and scale with confidence.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-2.5 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_-5px_rgba(59,130,246,0.7)] transition-all duration-300 hover:shadow-[0_0_40px_-4px_rgba(56,189,248,0.9)] hover:scale-[1.02] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-brand-white/15 bg-brand-deep/60 px-7 py-4 text-sm sm:text-base font-semibold text-brand-white backdrop-blur-md transition-all duration-300 hover:border-brand-cyan/45 hover:bg-brand-deep/90 hover:text-brand-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
              >
                <Layers className="h-4 w-4 text-brand-cyan transition-transform duration-300 group-hover:rotate-6" />
                <span>Explore Our Services</span>
              </Link>
            </motion.div>

            {/* Engineering Pillar Tags (Factual, non-statistical capability highlights) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
              className="mt-11 pt-8 border-t border-brand-white/[0.08] w-full grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-brand-slate">
                <Sparkles className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>AI-Native Architecture</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-brand-slate">
                <Cpu className="h-4 w-4 text-brand-blue shrink-0" />
                <span>Full-Stack Custom Systems</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-brand-slate">
                <ShieldCheck className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>Enterprise-Grade Security</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — Custom Software Architecture Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="relative lg:col-span-6"
          >
            <SoftwareArchitectureVisual
              activeNodeId={activeNodeId}
              onSelectNode={setActiveNodeId}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SoftwareArchitectureVisualProps {
  activeNodeId: string;
  onSelectNode: (id: string) => void;
}

function SoftwareArchitectureVisual({
  activeNodeId,
  onSelectNode,
}: SoftwareArchitectureVisualProps) {
  const aiNode = ARCHITECTURE_NODES[0];
  const webNode = ARCHITECTURE_NODES[1];
  const crmNode = ARCHITECTURE_NODES[2];
  const mobileNode = ARCHITECTURE_NODES[3];
  const dbNode = ARCHITECTURE_NODES[4];

  return (
    <div
      className="relative mx-auto w-full max-w-[620px] lg:max-w-none"
      aria-label="ThinkStack Software Architecture Illustration showcasing AI Automation, Web Applications, CRM Systems, Mobile Applications, and Database Infrastructure"
    >
      {/* Outer Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-blue/20 via-brand-cyan/10 to-brand-blue/15 opacity-75 blur-2xl"
      />

      {/* Main Architectural Canvas Frame */}
      <div className="relative overflow-hidden rounded-3xl border border-brand-blue/30 bg-gradient-to-b from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#FFFFFF]/98 p-4 sm:p-7 shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14),0_0_40px_-10px_rgba(59,130,246,0.22)] backdrop-blur-2xl">
        {/* Top Window / System Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-white/[0.08] pb-4 mb-6">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-blue/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-brand-white/25" />
            </div>
            <div className="h-3.5 w-px bg-brand-white/10 mx-1 shrink-0" />
            <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-brand-slate min-w-0">
              <Terminal className="h-3.5 w-3.5 text-brand-cyan shrink-0" />
              <span className="truncate">thinkstack://architecture-mesh</span>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-brand-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse" />
            Live Blueprint
          </div>
        </div>

        {/* Architectural Blueprint Canvas */}
        <div className="relative">
          {/* Background SVG Connection Network & Glowing Nodes (Visible on Tablet/Desktop) */}
          <svg
            viewBox="0 0 600 470"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden sm:block h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="line-cyan-blue"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
              </linearGradient>

              <linearGradient
                id="line-vertical-core"
                x1="50%"
                y1="0%"
                x2="50%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
              </linearGradient>

              <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient Radial Pulse Behind Central Core */}
            <circle cx="300" cy="235" r="125" fill="url(#hub-glow)" />

            {/* Concentric Orbital Rings Around Core */}
            <circle
              cx="300"
              cy="235"
              r="76"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="300"
              cy="235"
              r="112"
              stroke="rgba(59, 130, 246, 0.12)"
              strokeWidth="1"
            />

            {/* Connection Path 1: Top-Left (AI Automation) -> Center Core */}
            <path
              d="M 145 95 C 210 95, 235 185, 300 235"
              stroke="url(#line-cyan-blue)"
              strokeWidth="1.75"
              strokeDasharray="5 5"
            />
            {/* Connection Path 2: Top-Right (Web Applications) -> Center Core */}
            <path
              d="M 455 95 C 390 95, 365 185, 300 235"
              stroke="url(#line-cyan-blue)"
              strokeWidth="1.75"
              strokeDasharray="5 5"
            />
            {/* Connection Path 3: Mid-Left (CRM Systems) -> Center Core */}
            <path
              d="M 145 255 C 210 255, 240 235, 300 235"
              stroke="url(#line-cyan-blue)"
              strokeWidth="1.75"
            />
            {/* Connection Path 4: Mid-Right (Mobile Applications) -> Center Core */}
            <path
              d="M 455 255 C 390 255, 360 235, 300 235"
              stroke="url(#line-cyan-blue)"
              strokeWidth="1.75"
            />
            {/* Connection Path 5: Center Core -> Bottom (Database Infrastructure) */}
            <path
              d="M 300 235 L 300 395"
              stroke="url(#line-vertical-core)"
              strokeWidth="2"
            />

            {/* Glowing Junction Nodes */}
            <circle cx="222" cy="155" r="3.5" fill="#38BDF8" />
            <circle cx="378" cy="155" r="3.5" fill="#3B82F6" />
            <circle cx="225" cy="245" r="3.5" fill="#38BDF8" />
            <circle cx="375" cy="245" r="3.5" fill="#3B82F6" />
            <circle cx="300" cy="318" r="4" fill="#38BDF8" />
          </svg>

          {/* LAYER 1: Top Row — AI Automation & Web Applications */}
          <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
            <ArchitectureCard
              node={aiNode}
              isActive={activeNodeId === aiNode.id}
              onSelect={() => onSelectNode(aiNode.id)}
            />
            <ArchitectureCard
              node={webNode}
              isActive={activeNodeId === webNode.id}
              onSelect={() => onSelectNode(webNode.id)}
            />
          </div>

          {/* LAYER 2: Central ThinkStack Orchestration Hub */}
          <div className="relative z-20 my-4 sm:my-5 flex items-center justify-center">
            <div className="relative flex w-full sm:w-auto max-w-full items-center gap-3 rounded-2xl border border-brand-cyan/45 bg-gradient-to-r from-[#E8F1FE]/95 via-[#E8F1FE]/95 to-[#E8F1FE]/95 px-4 sm:px-5 py-3 shadow-[0_0_35px_-5px_rgba(56,189,248,0.4)] backdrop-blur-xl">
              {/* Pulsing Core Icon */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/50 bg-brand-blue/20 text-brand-cyan">
                <Cpu className="h-5 w-5" />
                <span className="pointer-events-none absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-cyan" />
                </span>
              </div>

              <div className="text-left min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-xs sm:text-sm font-bold tracking-tight text-brand-white">
                    ThinkStack Core Engine
                  </span>
                  <span className="rounded bg-brand-cyan/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand-cyan">
                    SYNCED
                  </span>
                </div>
                <p className="text-[11px] text-brand-slate">
                  Unified API Gateway &bull; Event Mesh &bull; Cloud Orchestration
                </p>
              </div>
            </div>
          </div>

          {/* LAYER 3: Middle Row — CRM Systems & Mobile Applications */}
          <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
            <ArchitectureCard
              node={crmNode}
              isActive={activeNodeId === crmNode.id}
              onSelect={() => onSelectNode(crmNode.id)}
            />
            <ArchitectureCard
              node={mobileNode}
              isActive={activeNodeId === mobileNode.id}
              onSelect={() => onSelectNode(mobileNode.id)}
            />
          </div>

          {/* LAYER 4: Bottom Foundation — Database Infrastructure */}
          <div className="relative z-10 mt-3.5 sm:mt-5">
            <DatabaseInfrastructureCard
              node={dbNode}
              isActive={activeNodeId === dbNode.id}
              onSelect={() => onSelectNode(dbNode.id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ArchitectureCardProps {
  node: ArchitectureNode;
  isActive: boolean;
  onSelect: () => void;
}

function ArchitectureCard({ node, isActive, onSelect }: ArchitectureCardProps) {
  const Icon = node.icon;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative flex w-full flex-col justify-between rounded-2xl p-4 text-left transition-all duration-300 backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
        isActive
          ? "border border-brand-cyan/50 bg-[#E8F1FE]/85 shadow-[0_12px_32px_-10px_rgba(56,189,248,0.28)]"
          : "border border-brand-white/[0.09] bg-[#E8F1FE]/70 hover:border-brand-blue/40 hover:bg-[#E8F1FE]/80"
      )}
    >
      {/* Top Row: Icon + Layer Tag */}
      <div className="flex items-start justify-between gap-2">
        <div
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors duration-300",
            node.accentColor === "cyan"
              ? "border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan"
              : "border-brand-blue/35 bg-brand-blue/15 text-brand-blue group-hover:text-brand-cyan"
          )}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors",
            isActive
              ? "bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30"
              : "bg-brand-white/[0.04] text-brand-slate border border-brand-white/[0.06]"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isActive ? "bg-brand-cyan" : "bg-brand-blue/70"
            )}
          />
          {node.tag}
        </span>
      </div>

      {/* Title & Subtitle */}
      <div className="mt-3">
        <h2 className="font-heading text-sm sm:text-base font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
          {node.title}
        </h2>
        <p className="mt-0.5 text-xs text-brand-slate line-clamp-1">
          {node.subtitle}
        </p>
      </div>

      {/* Technical Capabilities Micro-List */}
      <div className="mt-3 pt-2.5 border-t border-brand-white/[0.06] flex flex-col gap-1">
        {node.specs.map((spec) => (
          <div
            key={spec}
            className="flex items-center gap-1.5 text-[11px] text-brand-slate/90"
          >
            <CheckCircle2 className="h-3 w-3 text-brand-cyan shrink-0" />
            <span className="truncate">{spec}</span>
          </div>
        ))}
      </div>
    </motion.button>
  );
}

function DatabaseInfrastructureCard({
  node,
  isActive,
  onSelect,
}: ArchitectureCardProps) {
  const Icon = node.icon;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-4 sm:px-5 sm:py-4 text-left transition-all duration-300 backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan",
        isActive
          ? "border border-brand-cyan/50 bg-[#E8F1FE]/90 shadow-[0_12px_32px_-10px_rgba(56,189,248,0.28)]"
          : "border border-brand-white/[0.09] bg-[#E8F1FE]/75 hover:border-brand-blue/40 hover:bg-[#E8F1FE]/85"
      )}
    >
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
          <Icon className="h-5 w-5" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-sm sm:text-base font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
              {node.title}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-md border border-brand-cyan/30 bg-brand-cyan/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-cyan">
              {node.tag}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-brand-slate">{node.subtitle}</p>
        </div>
      </div>

      {/* Right-Side Cluster Node Pills */}
      <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 border-t sm:border-t-0 pt-2.5 sm:pt-0 border-brand-white/[0.06]">
        {node.specs.map((spec) => (
          <div
            key={spec}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-white/[0.07] bg-brand-navy/60 px-2.5 py-1 text-[11px] text-brand-slate"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
            <span>{spec}</span>
          </div>
        ))}
      </div>
    </motion.button>
  );
}
