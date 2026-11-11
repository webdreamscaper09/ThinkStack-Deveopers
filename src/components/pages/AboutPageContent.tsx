"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Eye,
  ShieldCheck,
  Code2,
  Layers,
  Target,
  Cpu,
  MessagesSquare,
  Award,
  Star,
  Calendar,
  MessageSquareCheck,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FOUNDER_TRUST_METRICS,
  WHY_THINKSTACK_DATA,
  type FounderTrustMetric,
  type DifferentiatorItem,
} from "@/data/differentiators";
import { TECH_CATEGORIES, TECH_STACK_DATA } from "@/data/techStack";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DeveloperPortrait } from "@/components/ui/DeveloperPortrait";
import { FiverrReviewsReel } from "@/components/ui/FiverrReviewsReel";
import { CoreTeamGrid } from "@/components/ui/CoreTeamGrid";
import { cn } from "@/lib/utils";

const FOUNDER_ICON_MAP: Record<
  FounderTrustMetric["iconName"],
  React.ElementType
> = {
  calendar: Calendar,
  award: Award,
  star: Star,
  "message-square-check": MessageSquareCheck,
};

const PHILOSOPHY_ICON_MAP: Record<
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

const CORE_VALUES = [
  {
    id: "engineering-integrity",
    title: "Engineering Integrity",
    description:
      "We write clean, maintainable, type-safe code with well-structured schemas—never cutting corners that create hidden technical debt.",
  },
  {
    id: "radical-transparency",
    title: "Radical Transparency",
    description:
      "We communicate scope, architectural trade-offs, and milestone progress openly so clients always know how their software is being built.",
  },
  {
    id: "commercial-pragmatism",
    title: "Business-Driven Execution",
    description:
      "Every feature we architect serves a clear operational purpose: automating manual work, improving customer experience, or enabling growth.",
  },
  {
    id: "client-ownership",
    title: "Complete Client Ownership",
    description:
      "We empower organizations with full source code ownership and clear technical documentation rather than locking them into proprietary black boxes.",
  },
];

export function AboutPageContent() {
  const expertiseDomains = TECH_CATEGORIES.filter((cat) => cat.id !== "all");

  return (
    <div className="relative overflow-hidden">
      {/* 1. COMPANY INTRODUCTION HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[145px]"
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
                ABOUT THINKSTACK DEVELOPERS
              </span>
            </motion.div>

            <motion.h1
              id="about-hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-heading text-4xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Engineering Custom Software Beyond{" "}
              <span className="text-gradient-brand">Template Limitations.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
            >
              ThinkStack Developers is an international software development agency dedicated to building intelligent AI automation, custom web and mobile applications, CRM portals, and resilient database architectures.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE & MISSION / VISION */}
      <section
        aria-labelledby="who-we-are-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Who We Are */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
                Who We Are
              </span>

              <h2
                id="who-we-are-heading"
                className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-brand-white leading-[1.15]"
              >
                Built on Hands-On Full-Stack{" "}
                <span className="text-gradient-brand">
                  Engineering Discipline.
                </span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                Many businesses outgrow generic SaaS tools and rigid website templates, yet struggle to find an engineering partner that understands both deep system architecture and day-to-day commercial operations.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                ThinkStack Developers was established to bridge that gap. Rooted in our founder&apos;s verified track record of delivering custom software systems for international clients, we partner with startups, service operators, and growing enterprises to architect software tailored strictly around how their business runs.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-deep/70 px-6 py-3 text-xs sm:text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
                >
                  <span>View Our Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Mission & Vision Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="relative overflow-hidden rounded-3xl border border-brand-cyan/35 bg-gradient-to-br from-[#E8F1FE]/90 via-[#E8F1FE]/95 to-[#FFFFFF]/95 p-7 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                      01 • Our Mission
                    </span>
                    <h3 className="font-heading text-xl font-bold text-brand-white">
                      Purposeful Digital Engineering
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                  To engineer custom digital applications, intelligent automation workflows, and scalable data infrastructure that eliminate operational bottlenecks and help businesses operate smarter, innovate faster, and scale with confidence.
                </p>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="relative overflow-hidden rounded-3xl border border-brand-blue/30 bg-[#FFFFFF]/85 p-7 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/40 bg-brand-blue/15 text-brand-blue">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                      02 • Our Vision
                    </span>
                    <h3 className="font-heading text-xl font-bold text-brand-white">
                      Think Beyond. Build Beyond.
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                  To be the trusted international software development partner for forward-thinking organizations seeking bespoke, high-reliability engineering built for long-term adaptability rather than short-term workarounds.
                </p>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section
        aria-labelledby="core-values-heading"
        className="section-spacing relative border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/95 to-[#FFFFFF]"
      >
        <div className="container-shell">
          <SectionHeader
            id="core-values-heading"
            eyebrow="CORE VALUES"
            title={
              <>
                Principles That Guide{" "}
                <span className="text-gradient-brand">Every Line of Code.</span>
              </>
            }
            description="Our culture is defined by accountability, architectural clarity, and respect for our clients' time and investment."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <motion.article
                key={val.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 backdrop-blur-xl hover:border-brand-cyan/40 transition-colors"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 font-mono text-xs font-bold text-brand-cyan">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-white">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                    {val.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-white/[0.06] flex items-center gap-1.5 text-[11px] font-mono text-brand-cyan">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>ThinkStack Standard</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ENGINEERING PHILOSOPHY */}
      <section
        aria-labelledby="engineering-philosophy-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <SectionHeader
            id="engineering-philosophy-heading"
            eyebrow="ENGINEERING PHILOSOPHY"
            title={
              <>
                How We Architect{" "}
                <span className="text-gradient-brand">
                  Resilient Software.
                </span>
              </>
            }
            description="Six foundational engineering commitments applied across every web, mobile, desktop, and AI automation system we deliver."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_THINKSTACK_DATA.map((item, idx) => {
              const Icon = PHILOSOPHY_ICON_MAP[item.iconName];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 sm:p-7 backdrop-blur-xl hover:border-brand-blue/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-brand-slate">
                        /{item.index}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-brand-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-brand-white/[0.06] flex items-center gap-2 font-mono text-[11px] text-brand-cyan">
                    <Terminal className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.architectureSpec}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FOUNDER PROFILE & VERIFIED CREDENTIALS */}
      <section
        aria-labelledby="founder-profile-heading"
        className="section-spacing relative border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/90 via-[#FFFFFF]/95 to-[#FFFFFF]"
      >
        <div className="container-shell">
          <div className="rounded-3xl border border-brand-cyan/35 bg-gradient-to-br from-[#E8F1FE]/95 via-[#E8F1FE]/95 to-[#FFFFFF]/98 p-7 sm:p-10 lg:p-12 shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14)] backdrop-blur-2xl">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Animated Round Developer Portrait */}
              <div className="lg:col-span-4 flex justify-center">
                <DeveloperPortrait size="lg" showFiverrCta={false} />
              </div>

              {/* Middle Column: Founder Narrative */}
              <div className="lg:col-span-4 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/35 bg-brand-cyan/10 px-3.5 py-1 text-xs font-semibold text-brand-cyan">
                  <ShieldCheck className="h-4 w-4" />
                  <span>AR Rehman • Full Stack Developer &amp; Founder</span>
                </div>

                <h2
                  id="founder-profile-heading"
                  className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-brand-white"
                >
                  Direct Technical Leadership From{" "}
                  <span className="text-gradient-brand">Day One.</span>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                  ThinkStack Developers is built on our founder&apos;s 5+ years of hands-on software development experience and verified freelance track record on Fiverr (@webdreamscape).
                </p>

                <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                  Having personally architected and delivered custom web applications, Electron desktop software, Flutter mobile apps, and automated quotation systems across 81 reviewed freelance engagements with a 4.9/5 rating (78 five-star reviews), our founder ensures every client project receives senior-level architectural oversight.
                </p>

                <div className="pt-3">
                  <a
                    href="https://www.fiverr.com/webdreamscape"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:scale-[1.02] transition-all"
                  >
                    <span>Explore Fiverr Portfolio (@webdreamscape)</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Verified Founder Milestones Grid */}
              <div className="lg:col-span-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {FOUNDER_TRUST_METRICS.map((metric) => {
                  const Icon = FOUNDER_ICON_MAP[metric.iconName];
                  return (
                    <div
                      key={metric.id}
                      className="rounded-2xl border border-brand-white/10 bg-[#FFFFFF]/90 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-brand-white/[0.08] bg-brand-navy px-2.5 py-0.5 font-mono text-[10px] text-brand-slate">
                          {metric.sourceBadge}
                        </span>
                      </div>
                      <div className="mt-4 font-heading text-2xl font-bold text-brand-white">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 font-heading text-xs font-semibold text-brand-cyan">
                        {metric.label}
                      </div>
                      <p className="mt-1 text-xs text-brand-slate">
                        {metric.sublabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* AR Rehman Single-Line Moving Fiverr Reviews Reel (Below Founder Profile) */}
          <FiverrReviewsReel className="mt-8" />

          {/* Core Engineering Team (Below Founder) */}
          <CoreTeamGrid />
        </div>
      </section>

      {/* 6. TECHNICAL EXPERTISE OVERVIEW */}
      <section
        aria-labelledby="technical-expertise-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <SectionHeader
            id="technical-expertise-heading"
            eyebrow="TECHNICAL EXPERTISE"
            title={
              <>
                Full-Spectrum Capabilities Across{" "}
                <span className="text-gradient-brand">Six Domains.</span>
              </>
            }
            description="Our engineering stack spans modern web frameworks, enterprise backends, cross-platform mobile, relational & cloud databases, and intelligent automation."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {expertiseDomains.map((domain, idx) => {
              const items = TECH_STACK_DATA.filter(
                (t) => t.category === domain.id
              );
              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={cn(
                    "flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 sm:p-7 backdrop-blur-xl"
                  )}
                >
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                      Domain 0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-heading text-xl font-bold text-brand-white">
                      {domain.label}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-brand-slate">
                      {domain.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-brand-white/[0.07] flex flex-wrap gap-1.5">
                    {items.map((tech) => (
                      <span
                        key={tech.id}
                        className="rounded-lg border border-brand-white/10 bg-brand-navy/80 px-2.5 py-1 font-mono text-xs text-brand-white/90"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Final Page CTA */}
          <div className="mt-14 rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#E8F1FE]/90 p-8 sm:p-10 text-center">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              Partner With ThinkStack Developers
            </span>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-brand-white">
              Ready to Turn Your Requirements Into Production Software?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base text-brand-slate">
              Use our interactive 5-step project configurator to structure your technical brief and timeline.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-6 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>Browse All 8 Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
